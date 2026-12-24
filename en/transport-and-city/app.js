/* transport-and-city */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
  var __iconData2 = {
    name: "arrow-left",
    size: 24,
    node: [
      ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
      ["path", { d: "M19 12H5", key: "x3x0zl" }]
    ]
  };
  __iconData2.node;
  var ArrowLeft = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
  var __iconData3 = {
    name: "arrow-right",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
    ]
  };
  __iconData3.node;
  var ArrowRight = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.mjs
  var __iconData4 = {
    name: "arrow-up",
    size: 24,
    node: [
      ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
      ["path", { d: "M12 19V5", key: "x0mq9r" }]
    ]
  };
  __iconData4.node;
  var ArrowUp = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bus.mjs
  var __iconData6 = {
    name: "bus",
    size: 24,
    node: [
      ["path", { d: "M8 6v6", key: "18i7km" }],
      ["path", { d: "M15 6v6", key: "1sg6z9" }],
      ["path", { d: "M2 12h19.6", key: "de5uta" }],
      [
        "path",
        {
          d: "M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",
          key: "1utrpm"
        }
      ],
      ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }],
      ["path", { d: "M9 18h5", key: "lrx6i" }],
      ["circle", { cx: "16", cy: "18", r: "2", key: "1v4tcr" }]
    ]
  };
  __iconData6.node;
  var Bus = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar.mjs
  var __iconData7 = {
    name: "calendar",
    size: 24,
    node: [
      ["path", { d: "M8 2v3", key: "1ioesn" }],
      ["path", { d: "M16 2v3", key: "otl347" }],
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
      ["path", { d: "M3 9h18", key: "1pudct" }]
    ]
  };
  __iconData7.node;
  var Calendar = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/car.mjs
  var __iconData8 = {
    name: "car",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
          key: "5owen"
        }
      ],
      ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
      ["path", { d: "M9 17h6", key: "r8uit2" }],
      ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
    ]
  };
  __iconData8.node;
  var Car = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData9 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData9.node;
  var ChevronRight = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData10 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData10.node;
  var CircleCheckBig = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData11 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData11.node;
  var CircleX = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData12 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData12.node;
  var Clock = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/hand.mjs
  var __iconData13 = {
    name: "hand",
    size: 24,
    node: [
      ["path", { d: "M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2", key: "9oxfbm" }],
      ["path", { d: "M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2", key: "xd57qx" }],
      ["path", { d: "M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8", key: "1ej2ej" }],
      [
        "path",
        {
          d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
          key: "1s1gnw"
        }
      ]
    ]
  };
  __iconData13.node;
  var Hand = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData14 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData14.node;
  var LoaderCircle = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/log-in.mjs
  var __iconData15 = {
    name: "log-in",
    size: 24,
    node: [
      ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
      ["path", { d: "M15 12H3", key: "6jk70r" }],
      ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
    ]
  };
  __iconData15.node;
  var LogIn = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/log-out.mjs
  var __iconData16 = {
    name: "log-out",
    size: 24,
    node: [
      ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
      ["path", { d: "M21 12H9", key: "dn1m92" }],
      ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
    ]
  };
  __iconData16.node;
  var LogOut = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var MapPin = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData18 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData18.node;
  var Menu = createLucideIcon(__iconData18);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/navigation.mjs
  var __iconData20 = {
    name: "navigation",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z",
          key: "16rpl6"
        }
      ]
    ]
  };
  __iconData20.node;
  var Navigation = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/person-cycling.mjs
  var __iconData21 = {
    name: "person-cycling",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17",
          key: "v1bs9e"
        }
      ],
      ["circle", { cx: "16", cy: "5", r: "1", fill: "currentColor", key: "1muppj" }],
      ["circle", { cx: "18.5", cy: "17.5", r: "3.5", key: "15x4ox" }],
      ["circle", { cx: "5.5", cy: "17.5", r: "3.5", key: "1noe27" }]
    ],
    aliases: ["bike"]
  };
  __iconData21.node;
  var PersonCycling = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plane.mjs
  var __iconData22 = {
    name: "plane",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2",
          key: "iq9xt2"
        }
      ]
    ]
  };
  __iconData22.node;
  var Plane = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData23 = {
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
  __iconData23.node;
  var Play = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData24 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData24.node;
  var RefreshCw = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/route.mjs
  var __iconData25 = {
    name: "route",
    size: 24,
    node: [
      ["path", { d: "M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15", key: "1f0jh4" }],
      ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
      ["circle", { cx: "6", cy: "5", r: "3", key: "151irh" }]
    ]
  };
  __iconData25.node;
  var Route = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData26 = {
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
  __iconData26.node;
  var Send = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ticket.mjs
  var __iconData27 = {
    name: "ticket",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
          key: "qn84l0"
        }
      ],
      ["path", { d: "M13 5v2", key: "dyzc3o" }],
      ["path", { d: "M13 17v2", key: "1ont0d" }],
      ["path", { d: "M13 11v2", key: "1wjjxi" }]
    ]
  };
  __iconData27.node;
  var Ticket = createLucideIcon(__iconData27);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tram-front.mjs
  var __iconData28 = {
    name: "tram-front",
    size: 24,
    node: [
      ["rect", { width: "16", height: "16", x: "4", y: "3", rx: "2", key: "1wxw4b" }],
      ["path", { d: "M4 11h16", key: "mpoxn0" }],
      ["path", { d: "M12 3v8", key: "1h2ygw" }],
      ["path", { d: "m8 19-2 3", key: "13i0xs" }],
      ["path", { d: "m18 22-2-3", key: "1p0ohu" }],
      ["path", { d: "M8 15h.01", key: "a7atzg" }],
      ["path", { d: "M16 15h.01", key: "rnfrdf" }]
    ],
    aliases: ["train"]
  };
  __iconData28.node;
  var TramFront = createLucideIcon(__iconData28);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zoom-in.mjs
  var __iconData32 = {
    name: "zoom-in",
    size: 24,
    node: [
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
      ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
      ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
      ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
    ]
  };
  __iconData32.node;
  var ZoomIn = createLucideIcon(__iconData32);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zoom-out.mjs
  var __iconData33 = {
    name: "zoom-out",
    size: 24,
    node: [
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
      ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
      ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
    ]
  };
  __iconData33.node;
  var ZoomOut = createLucideIcon(__iconData33);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var VOCABULARY = {
    categories: [
      {
        id: "vehicles",
        title: "Means of transport",
        icon: Navigation,
        words: [
          { de: "das Auto", ru: "car", tr: "dahs OW-toh", icon: Car },
          { de: "der Bus", ru: "bus", tr: "dair BOOS", icon: Bus },
          { de: "die U-Bahn", ru: "subway", tr: "dee OO-bahn", icon: TramFront },
          { de: "die S-Bahn", ru: "commuter train", tr: "dee ESS-bahn", icon: TramFront },
          { de: "die Straßenbahn", ru: "tram", tr: "dee SHTRAH-sen-bahn", icon: TramFront },
          { de: "der Zug", ru: "train", tr: "dair TSOOK", icon: TramFront },
          { de: "das Fahrrad", ru: "bicycle", tr: "dahs FAHR-raht", icon: PersonCycling },
          { de: "das Flugzeug", ru: "airplane", tr: "dahs FLOOK-tsoyk", icon: Plane }
        ]
      },
      {
        id: "infrastructure",
        title: "Infrastructure and tickets",
        icon: Building,
        words: [
          { de: "der Bahnhof", ru: "train station", tr: "dair BAHN-hohf", icon: Building },
          { de: "der Hauptbahnhof", ru: "central station", tr: "dair HOWPT-bahn-hohf", icon: Building },
          { de: "der Flughafen", ru: "airport", tr: "dair FLOOK-hah-fen", icon: Plane },
          { de: "die Haltestelle", ru: "stop", tr: "dee HAHL-tuh-shteh-luh", icon: MapPin },
          { de: "das Ticket", ru: "ticket", tr: "dahs TI-ket", icon: Ticket },
          { de: "die Fahrkarte", ru: "ticket (for a trip)", tr: "dee FAHR-kar-tuh", icon: Ticket },
          { de: "der Fahrplan", ru: "timetable", tr: "dair FAHR-plahn", icon: Calendar },
          { de: "das Gleis", ru: "track (at the station)", tr: "dahs GLICE", icon: Route },
          { de: "der Bahnsteig", ru: "platform", tr: "dair BAHN-shtyke", icon: Route },
          { de: "die Straße", ru: "street", tr: "dee SHTRAH-suh", icon: Route },
          { de: "die Kreuzung", ru: "intersection", tr: "dee KROY-tsoong", icon: Route },
          { de: "die Ampel", ru: "traffic light", tr: "dee AHM-pel", icon: MapPin },
          { de: "der Stau", ru: "traffic jam", tr: "dair SHTOW", icon: Car }
        ]
      },
      {
        id: "people_time",
        title: "People and time",
        icon: Users,
        words: [
          { de: "der Fahrgast", ru: "passenger", tr: "dair FAHR-gahst", icon: Users },
          { de: "der Fahrer", ru: "driver", tr: "dair FAH-rah", icon: Users },
          { de: "der Fußgänger", ru: "pedestrian", tr: "dair FOOS-geng-ah", icon: Users },
          { de: "die Verspätung", ru: "delay", tr: "dee fair-SHPAY-toong", icon: Clock },
          { de: "die Richtung", ru: "direction", tr: "dee RIKH-toong", icon: ArrowRight },
          { de: "die Abfahrt", ru: "departure", tr: "dee AHP-fahrt", icon: ArrowUp },
          { de: "die Ankunft", ru: "arrival", tr: "dee AHN-koonft", icon: ArrowRight }
        ]
      },
      {
        id: "verbs",
        title: "Verbs of movement",
        icon: Activity,
        words: [
          { de: "einsteigen", ru: "to get on (a bus, a train)", tr: "EYEN-shty-gen", icon: LogIn },
          { de: "aussteigen", ru: "to get off (a bus, a train)", tr: "OWS-shty-gen", icon: LogOut },
          { de: "umsteigen", ru: "to change trains", tr: "OOM-shty-gen", icon: RefreshCw },
          { de: "abfahren", ru: "to depart", tr: "AHP-fah-ren", icon: ArrowRight },
          { de: "ankommen", ru: "to arrive", tr: "AHN-koh-men", icon: CircleCheckBig },
          { de: "halten", ru: "to stop", tr: "HAHL-ten", icon: Hand }
        ]
      },
      {
        id: "directions",
        title: "Directions",
        icon: Route,
        words: [
          { de: "links", ru: "left", tr: "LINKS", icon: ArrowLeft },
          { de: "rechts", ru: "right", tr: "REKHTS", icon: ArrowRight },
          { de: "geradeaus", ru: "straight ahead", tr: "guh-RAH-duh-ows", icon: ArrowUp },
          { de: "zurück", ru: "back", tr: "tsoo-RÜK", icon: ArrowLeft },
          { de: "nah", ru: "near", tr: "NAH", icon: ZoomIn },
          { de: "weit", ru: "far", tr: "VYTE", icon: ZoomOut }
        ]
      }
    ],
    phrases: [
      { de: "Entschuldigung, wo ist die nächste U-Bahn-Station?", ru: "Excuse me, where is the nearest subway station?", tr: "ent-SHOOL-dee-goong, voh ist dee NEKH-stuh OO-bahn-shtah-tsee-ohn?" },
      { de: "Wie komme ich zum Bahnhof?", ru: "How do I get to the train station?", tr: "vee KOH-muh ikh tsoom BAHN-hohf?" },
      { de: "Eine Fahrkarte nach Berlin, bitte.", ru: "One ticket to Berlin, please.", tr: "EYE-nuh FAHR-kar-tuh nahkh bair-LEEN, BI-tuh." },
      { de: "Wann fährt der nächste Zug?", ru: "When does the next train leave?", tr: "vahn fairt dair NEKH-stuh tsook?" },
      { de: "Auf welchem Gleis fährt der Zug ab?", ru: "Which track does the train leave from?", tr: "owf VEL-khem glice fairt dair tsook ahp?" },
      { de: "Der Zug hat 10 Minuten Verspätung.", ru: "The train is 10 minutes late.", tr: "dair tsook haht tsayn mee-NOO-ten fair-SHPAY-toong." },
      { de: "Muss ich umsteigen?", ru: "Do I have to change trains?", tr: "moos ikh OOM-shty-gen?" },
      { de: "Gehen Sie geradeaus und dann rechts.", ru: "Go straight ahead and then right.", tr: "GAY-en zee guh-RAH-duh-ows oont dahn rekhts." },
      { de: "Halten Sie hier, bitte.", ru: "Stop here, please.", tr: "HAHL-ten zee heer, BI-tuh." },
      { de: "Wo kann ich ein Ticket kaufen?", ru: "Where can I buy a ticket?", tr: "voh kahn ikh eyen TI-ket KOW-fen?" },
      { de: "Gibt es hier in der Nähe eine Bushaltestelle?", ru: "Is there a bus stop near here?", tr: "geept es heer in dair NAY-uh EYE-nuh BOOS-hahl-tuh-shteh-luh?" },
      { de: "Fährt dieser Bus zum Flughafen?", ru: "Does this bus go to the airport?", tr: "fairt DEE-zah boos tsoom FLOOK-hah-fen?" },
      { de: "Können Sie mir das auf der Karte zeigen?", ru: "Can you show me that on the map?", tr: "KÖ-nen zee meer dahs owf dair KAR-tuh TSY-gen?" },
      { de: "Ich habe mich verlaufen.", ru: "I'm lost.", tr: "ikh HAH-buh mikh fair-LOW-fen." },
      { de: "Wie viel kostet eine einfache Fahrt?", ru: "How much is a one-way ticket?", tr: "vee feel KOS-tet EYE-nuh EYEN-fah-khuh fahrt?" }
    ]
  };
  var SPRACHMIX_STORY = [
    [
      { text: "Yesterday I decided to go downtown. I left the house and walked to " },
      { de: "die Bushaltestelle", ru: "the bus stop" },
      { text: ", which is right " },
      { de: "um die Ecke", ru: "around the corner" },
      { text: ". Luckily, " },
      { de: "der Bus", ru: "bus" },
      { text: " came on time. The doors opened, time to " },
      { de: "einsteigen", ru: "get on" },
      { text: ", and I bought " },
      { de: "das Ticket", ru: "ticket" },
      { text: " from the driver right away." }
    ],
    [
      { text: "We drove down " },
      { de: "die Straße", ru: "the street" },
      { text: ". Traffic was heavy, and soon we were stuck in a huge " },
      { de: "der Stau", ru: "traffic jam" },
      { text: ". " },
      { de: "Der Fahrer", ru: "The driver" },
      { text: " was getting nervous, and the passengers kept checking their watches. We crawled " },
      { de: "geradeaus", ru: "straight ahead" },
      { text: ", until we finally reached the main " },
      { de: "die Kreuzung", ru: "intersection" },
      { text: "." }
    ],
    [
      { text: "There " },
      { de: "die Ampel", ru: "traffic light" },
      { text: " was red. I realized I was definitely going to be late, and that meant " },
      { de: "die Verspätung", ru: "delay" },
      { text: ". So at the next stop I decided to " },
      { de: "aussteigen", ru: "get off" },
      { text: " and head down into " },
      { de: "die U-Bahn", ru: "subway" },
      { text: " because it's the fastest way to get around the city without traffic jams." }
    ],
    [
      { text: "Down in the subway I quickly found the right platform: " },
      { de: "der Bahnsteig", ru: "the platform" },
      { text: " number two. " },
      { de: "Der Zug", ru: "The train" },
      { text: " was about to " },
      { de: "ankommen", ru: "arrive" },
      { text: " (actually, it already had). Fifteen minutes later I was there. All I had to do was turn " },
      { de: "rechts", ru: "right" },
      { text: ", and I was standing at my destination." }
    ]
  ];
  var DIALOGS = [
    {
      title: "1. Basis: Buying a ticket",
      difficulty: "Easy",
      lines: [
        { speaker: "Passagier", de: "Guten Tag. Eine Fahrkarte nach München, bitte.", ru: "Hello. One ticket to Munich, please." },
        { speaker: "Verkäufer", de: "Einfache Fahrt oder hin und zurück?", ru: "One way or round trip?" },
        { speaker: "Passagier", de: "Nur einfache Fahrt.", ru: "Just one way." },
        { speaker: "Verkäufer", de: "Das macht 45 Euro. Bar oder mit Karte?", ru: "That's 45 euros. Cash or card?" },
        { speaker: "Passagier", de: "Mit Karte, bitte.", ru: "By card, please." }
      ]
    },
    {
      title: "2. Standard: Asking the way",
      difficulty: "Medium",
      lines: [
        { speaker: "Tourist", de: "Entschuldigung, können Sie mir helfen? Ich suche den Bahnhof.", ru: "Excuse me, can you help me? I'm looking for the train station." },
        { speaker: "Passant", de: "Ja, natürlich. Der Bahnhof ist nicht weit von hier.", ru: "Yes, of course. The station isn't far from here." },
        { speaker: "Tourist", de: "Soll ich den Bus nehmen?", ru: "Should I take the bus?" },
        { speaker: "Passant", de: "Nein, Sie können zu Fuß gehen. Gehen Sie hier geradeaus und an der nächsten Ampel links.", ru: "No, you can walk. Go straight ahead here and turn left at the next traffic light." },
        { speaker: "Passant", de: "Dann sehen Sie den Bahnhof schon auf der rechten Seite.", ru: "Then you'll already see the station on the right." },
        { speaker: "Tourist", de: "Vielen Dank für Ihre Hilfe!", ru: "Thank you so much for your help!" }
      ]
    },
    {
      title: "3. Problemlösung: The train is late",
      difficulty: "Hard",
      lines: [
        { speaker: "Fahrgast", de: "Entschuldigung, auf der Anzeigetafel steht, dass der Zug nach Hamburg 40 Minuten Verspätung hat.", ru: "Excuse me, the board says the train to Hamburg is 40 minutes late." },
        { speaker: "Mitarbeiter", de: "Ja, das stimmt leider. Es gab eine technische Störung auf der Strecke.", ru: "Yes, unfortunately that's right. There was a technical problem on the line." },
        { speaker: "Fahrgast", de: "Ich muss aber dringend zu einem Termin! Gibt es einen anderen Zug?", ru: "But I urgently need to get to an appointment! Is there another train?" },
        { speaker: "Mitarbeiter", de: "Lassen Sie mich nachschauen... Sie können den ICE in 15 Minuten von Gleis 5 nehmen.", ru: "Let me check... You can take the ICE from track 5 in 15 minutes." },
        { speaker: "Fahrgast", de: "Muss ich dafür ein neues Ticket kaufen?", ru: "Do I have to buy a new ticket for that?" },
        { speaker: "Mitarbeiter", de: "Nein, Ihr Ticket ist auch für diesen Zug gültig. Steigen Sie einfach in Frankfurt um.", ru: "No, your ticket is valid for this train too. Just change in Frankfurt." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      question: "Which preposition goes with means of transport (as in going BY bus)?",
      options: ["in dem", "auf dem", "mit dem", "zu dem"],
      correctAnswer: 2,
      explanation: "With transport, German always uses the preposition 'mit' (with) + Dativ (dative case). So you literally go 'with the bus': 'Ich fahre mit dem Bus / mit der U-Bahn'."
    },
    {
      question: "Pick the opposite of the verb 'einsteigen' (to get on):",
      options: ["aussteigen", "umsteigen", "absteigen", "aufsteigen"],
      correctAnswer: 0,
      explanation: "The prefix 'ein-' means movement in, and its opposite 'aus-' means movement out. 'Einsteigen' (get on), 'aussteigen' (get off). 'Umsteigen' means to change trains."
    },
    {
      question: "How do you say 'Go straight ahead'?",
      options: ["Gehen Sie gerade", "Gehen Sie rechts", "Gehen Sie links", "Gehen Sie geradeaus"],
      correctAnswer: 3,
      explanation: "'Geradeaus' means 'straight ahead' (a direction). 'Gerade' on its own means 'straight' (a line) or 'just now'."
    },
    {
      question: "What does 'Fahrkarte hin und zurück' mean?",
      options: ["A one-way ticket", "A round-trip ticket", "A child's ticket", "A monthly pass"],
      correctAnswer: 1,
      explanation: "'Hin' means 'there' (away from the speaker), and 'zurück' means 'back'. It's the standard phrase for buying a round-trip ticket."
    },
    {
      question: "Where are you if you're standing at a 'Gleis'?",
      options: ["At a bus stop", "At the airport", "At a train station (by the tracks)", "At an intersection"],
      correctAnswer: 2,
      explanation: "'Das Gleis' means 'railway track'. 'Der Bahnsteig' is the platform next to it. You'll meet both words wherever trains stop."
    },
    {
      question: "Which word is the odd one out: U-Bahn, S-Bahn, Straßenbahn, Flugzeug?",
      options: ["U-Bahn", "S-Bahn", "Straßenbahn", "Flugzeug"],
      correctAnswer: 3,
      explanation: "Every word except 'Flugzeug' (airplane) is city transport on rails, above or below ground, and has the word 'Bahn' (track, railway) in it."
    }
  ];
  var base64ToArrayBuffer = (base64) => {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };
  var pcmToWav = (pcmData, sampleRate) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcmData.length * (bitsPerSample / 8);
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset2, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset2 + i, string.charCodeAt(i));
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
    let offset = 44;
    for (let i = 0; i < pcmData.length; i++) {
      view.setInt16(offset, pcmData[i], true);
      offset += 2;
    }
    return new Blob([buffer], { type: "audio/wav" });
  };
  var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithBackoff = async (url, options, retries = 3, delay = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status === 429 && retries > 0) {
          console.warn(`Rate limited. Retrying in ${delay}ms...`);
          await sleep(delay);
          return fetchWithBackoff(url, options, retries - 1, delay * 2);
        }
        throw new Error(`API Error: ${response.status}`);
      }
      return response;
    } catch (error) {
      if (retries > 0) {
        await sleep(delay);
        return fetchWithBackoff(url, options, retries - 1, delay * 2);
      }
      throw error;
    }
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, import_react4.useState)(false);
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [audioLoadingText, setAudioLoadingText] = (0, import_react4.useState)(null);
    const [chatMessages, setChatMessages] = (0, import_react4.useState)([{
      role: "model",
      text: "Hallo! Ich bin dein Deutschlehrer. Lass uns über Verkehr und die Stadt sprechen! Wie kommst du normalerweise zur Arbeit? (Hi! I'm your German teacher. Let's talk about transport and the city! How do you usually get to work?)"
    }]);
    const [chatInput, setChatInput] = (0, import_react4.useState)("");
    const [isChatLoading, setIsChatLoading] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      if (activeTab === "chat" && chatEndRef.current) {
        chatEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, [chatMessages, activeTab]);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        try {
          const payload = {
            instances: { prompt: "A Pixar surrealism style 3D render of a futuristic but cozy European city street with flying cute trams, glowing bus stops, and happy people walking, soft volumetric lighting, highly detailed, beautiful colors" },
            parameters: { sampleCount: 1 }
          };
          const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
          const response = await fetchWithBackoff(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const result = await response.json();
          if (result.predictions && result.predictions[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`);
          }
        } catch (error) {
          console.error("Failed to generate hero image:", error);
        }
      };
      generateHero();
    }, []);
    const playTTS = async (text) => {
      if (audioLoadingText === text) return;
      setAudioLoadingText(text);
      try {
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
          },
          model: "gemini-2.5-flash-preview-tts"
        };
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
        const response = await fetchWithBackoff(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await response.json();
        const part = result?.candidates?.[0]?.content?.parts?.[0];
        if (part?.inlineData?.data) {
          const mimeType = part.inlineData.mimeType;
          const sampleRateMatch = mimeType.match(/rate=(\d+)/);
          const sampleRate = sampleRateMatch ? parseInt(sampleRateMatch[1], 10) : 24e3;
          const pcmDataBuffer = base64ToArrayBuffer(part.inlineData.data);
          const pcm16 = new Int16Array(pcmDataBuffer);
          const wavBlob = pcmToWav(pcm16, sampleRate);
          const audioUrl = URL.createObjectURL(wavBlob);
          const audio = new Audio(audioUrl);
          audio.play();
        }
      } catch (error) {
        console.error("TTS Error:", error);
      } finally {
        setAudioLoadingText(null);
      }
    };
    const handleChatSubmit = async (e) => {
      e.preventDefault();
      if (!chatInput.trim()) return;
      const newUserMsg = { role: "user", text: chatInput };
      setChatMessages((prev) => [...prev, newUserMsg]);
      setChatInput("");
      setIsChatLoading(true);
      try {
        const historyContents = chatMessages.map((m) => ({
          role: m.role === "model" ? "model" : "user",
          parts: [{ text: m.text }]
        }));
        historyContents.push({ role: "user", parts: [{ text: chatInput }] });
        const payload = {
          contents: historyContents,
          systemInstruction: {
            parts: [{ text: "You are a language expert and German tutor. Topic: 'Transport and the city'. Keep up a conversation with the student, ask questions and gently correct mistakes. Use modern spoken German. If a phrase is difficult, add a translation or a note in ENGLISH in parentheses. Be friendly and encouraging." }]
          }
        };
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`;
        const response = await fetchWithBackoff(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await response.json();
        const replyText = result.candidates?.[0]?.content?.parts?.[0]?.text;
        if (replyText) {
          setChatMessages((prev) => [...prev, { role: "model", text: replyText }]);
        }
      } catch (error) {
        console.error("Chat Error:", error);
        setChatMessages((prev) => [...prev, { role: "model", text: "Sorry, there was a connection error. Please try again." }]);
      } finally {
        setIsChatLoading(false);
      }
    };
    const TABS = [
      { id: "vocabulary", icon: Car, label: "Vocabulary" },
      { id: "sprachmix", icon: MapPin, label: "Story" },
      { id: "dialogs", icon: MessageCircle, label: "Dialogues" },
      { id: "quiz", icon: CircleCheckBig, label: "Quiz" },
      { id: "chat", icon: Send, label: "Chat practice" }
    ];
    const getCardStyle = (word) => {
      if (word.startsWith("der ")) return { bg: "bg-sky-50/80", border: "border-sky-200", text: "text-sky-900", iconBg: "bg-sky-100", iconText: "text-sky-600" };
      if (word.startsWith("die ")) return { bg: "bg-rose-50/80", border: "border-rose-200", text: "text-rose-900", iconBg: "bg-rose-100", iconText: "text-rose-600" };
      if (word.startsWith("das ")) return { bg: "bg-emerald-50/80", border: "border-emerald-200", text: "text-emerald-900", iconBg: "bg-emerald-100", iconText: "text-emerald-600" };
      return { bg: "bg-amber-50/80", border: "border-amber-200", text: "text-amber-900", iconBg: "bg-amber-100", iconText: "text-amber-600" };
    };
    const renderVocabulary = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in duration-500", children: [
      VOCABULARY.categories.map((category, catIdx) => {
        const CategoryIcon = category.icon;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-slate-200 text-slate-700 p-2.5 rounded-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, { size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800 font-sans", children: category.title })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5", children: category.words.map((item, idx) => {
            const style = getCardStyle(item.de);
            const WordIcon = item.icon || Car;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `${style.bg} ${style.border} p-5 rounded-[32px] border-2 shadow-sm flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative group`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pr-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `font-bold text-xl mb-1 ${style.text}`, children: item.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm font-medium text-slate-600", children: item.ru })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${style.iconBg} ${style.iconText} flex-shrink-0`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordIcon, { size: 22 }) })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mt-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs font-mono text-slate-600 bg-white/60 px-2.5 py-1 rounded-lg tracking-wider border border-white", children: [
                  "[",
                  item.tr,
                  "]"
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => playTTS(item.de),
                    disabled: audioLoadingText === item.de,
                    className: "bg-white text-slate-700 p-2.5 rounded-full hover:scale-105 transition-transform disabled:opacity-50 shadow-sm border border-slate-100",
                    "aria-label": "Listen",
                    children: audioLoadingText === item.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
                  }
                )
              ] })
            ] }, idx);
          }) })
        ] }, catIdx);
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-6 font-sans mt-12", children: "Useful phrases" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: VOCABULARY.phrases.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-5 lg:p-6 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-lg md:text-xl text-slate-800 mb-1", children: item.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-600 mb-2", children: item.ru }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-sm font-mono text-slate-400", children: [
              "[",
              item.tr,
              "]"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => playTTS(item.de),
              disabled: audioLoadingText === item.de,
              className: "flex-shrink-0 bg-indigo-600 text-white p-4 rounded-full shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all self-end md:self-auto disabled:opacity-50",
              children: audioLoadingText === item.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 24, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 24, className: "ml-1" })
            }
          )
        ] }, idx)) })
      ] })
    ] });
    const renderSprachmix = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-3xl mx-auto animate-in fade-in duration-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 md:p-12 rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.05)] border border-slate-50", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2 font-sans", children: "A trip downtown" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-8", children: "Read the text. Tap the German words to hear how they sound." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg md:text-xl leading-relaxed text-slate-700", children: SPRACHMIX_STORY.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "break-words", children: paragraph.map((part, partIdx) => {
        if (part.text) {
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.text }, partIdx);
        }
        if (part.de) {
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => playTTS(part.de),
              className: "inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-medium hover:bg-indigo-100 transition-colors border border-indigo-100 mx-1 align-middle whitespace-nowrap",
              title: part.ru,
              children: [
                part.de,
                audioLoadingText === part.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 14, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 })
              ]
            },
            partIdx
          );
        }
        return null;
      }) }, pIdx)) })
    ] }) });
    const renderDialogs = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12 max-w-4xl mx-auto animate-in fade-in duration-500", children: DIALOGS.map((dialog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 px-8 py-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800", children: dialog.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide ${dialog.difficulty === "Easy" ? "bg-emerald-100 text-emerald-700" : dialog.difficulty === "Medium" ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"}`, children: dialog.difficulty })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-8 space-y-6", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col sm:flex-row gap-4 group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full sm:w-32 flex-shrink-0 pt-2 text-sm font-bold text-slate-400 uppercase tracking-wider", children: line.speaker }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-slate-50 p-5 rounded-3xl rounded-tl-sm group-hover:bg-indigo-50/50 transition-colors", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg font-medium text-slate-800 mb-2", children: line.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-500 text-sm", children: line.ru })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => playTTS(line.de),
            disabled: audioLoadingText === line.de,
            className: "self-start sm:self-center p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all disabled:opacity-50 flex-shrink-0",
            children: audioLoadingText === line.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 24, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 24 })
          }
        )
      ] }, lIdx)) })
    ] }, dIdx)) });
    const QuizComponent = () => {
      const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
      const [selectedOpt, setSelectedOpt] = (0, import_react4.useState)(null);
      const [showExp, setShowExp] = (0, import_react4.useState)(false);
      const [score, setScore] = (0, import_react4.useState)(0);
      const handleSelect = (idx) => {
        if (showExp) return;
        setSelectedOpt(idx);
        setShowExp(true);
        if (idx === QUIZ_QUESTIONS[currentQ].correctAnswer) {
          setScore((prev) => prev + 1);
        }
      };
      const nextQ = () => {
        setSelectedOpt(null);
        setShowExp(false);
        setCurrentQ((prev) => prev + 1);
      };
      const reset = () => {
        setCurrentQ(0);
        setSelectedOpt(null);
        setShowExp(false);
        setScore(0);
      };
      if (currentQ >= QUIZ_QUESTIONS.length) {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-xl mx-auto bg-white p-12 rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] text-center animate-in zoom-in-95 duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 48 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-slate-800 mb-4", children: "Quiz complete!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl text-slate-600 mb-8", children: [
            "Your score: ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { className: "text-indigo-600", children: score }),
            " of ",
            QUIZ_QUESTIONS.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: reset, className: "bg-slate-800 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-700 transition-colors w-full sm:w-auto", children: "Try again" })
        ] });
      }
      const q = QUIZ_QUESTIONS[currentQ];
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto bg-white p-6 md:p-10 rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.05)] border border-slate-100 animate-in fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8 text-sm font-semibold text-slate-400 uppercase tracking-widest", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            "Question ",
            currentQ + 1,
            " / ",
            QUIZ_QUESTIONS.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            "Score: ",
            score
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 mb-8 leading-snug", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => {
          let btnClass = "w-full text-left p-5 rounded-3xl border-2 transition-all text-lg font-medium ";
          if (!showExp) {
            btnClass += "border-slate-100 hover:border-indigo-200 hover:bg-indigo-50 text-slate-700";
          } else {
            if (idx === q.correctAnswer) {
              btnClass += "border-emerald-500 bg-emerald-50 text-emerald-800";
            } else if (idx === selectedOpt) {
              btnClass += "border-rose-500 bg-rose-50 text-rose-800";
            } else {
              btnClass += "border-slate-100 opacity-50 text-slate-500";
            }
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleSelect(idx),
              disabled: showExp,
              className: btnClass,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                showExp && idx === q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "text-emerald-500", size: 24 }),
                showExp && idx === selectedOpt && idx !== q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-rose-500", size: 24 })
              ] })
            },
            idx
          );
        }) }),
        showExp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 p-6 bg-indigo-50/50 rounded-3xl border border-indigo-100 animate-in slide-in-from-top-4 duration-300", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-indigo-900 mb-2", children: "Explanation:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-indigo-800 leading-relaxed", children: q.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: nextQ,
              className: "mt-6 flex items-center justify-center gap-2 w-full bg-indigo-600 text-white p-4 rounded-full font-bold hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg",
              children: [
                "Next question ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
              ]
            }
          )
        ] })
      ] });
    };
    const renderChat = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto h-[600px] bg-white rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 flex flex-col overflow-hidden animate-in fade-in duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-800 p-6 text-white text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-xl font-bold flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 24 }),
          " Your chat partner"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 text-sm mt-1", children: "Chat about transport in German" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 p-6 overflow-y-auto space-y-6 bg-slate-50", children: [
        chatMessages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `max-w-[80%] p-4 rounded-3xl ${msg.role === "user" ? "bg-indigo-600 text-white rounded-tr-sm" : "bg-white border border-slate-100 shadow-sm text-slate-800 rounded-tl-sm"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "whitespace-pre-wrap leading-relaxed", children: msg.text }) }) }, idx)),
        isChatLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-100 shadow-sm p-4 rounded-3xl rounded-tl-sm flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin text-indigo-600", size: 20 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-500 text-sm", children: "Typing..." })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", { onSubmit: handleChatSubmit, className: "p-4 bg-white border-t border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "text",
            value: chatInput,
            onChange: (e) => setChatInput(e.target.value),
            placeholder: "Schreibe eine Nachricht...",
            className: "flex-1 bg-slate-100 border-none p-4 rounded-full focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 placeholder-slate-400",
            disabled: isChatLoading
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "submit",
            disabled: isChatLoading || !chatInput.trim(),
            className: "bg-indigo-600 text-white p-4 rounded-full hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:hover:bg-indigo-600 flex-shrink-0",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 24 })
          }
        )
      ] }) })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans selection:bg-indigo-200 selection:text-indigo-900 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between h-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-indigo-600 p-2 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TramFront, { className: "text-white", size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-bold text-xl tracking-tight text-slate-800", children: [
              "Stellas",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-indigo-600", children: " Deutsch" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex items-center space-x-1", children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `px-4 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${activeTab === tab.id ? "bg-slate-800 text-white shadow-md" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 16 }),
                tab.label
              ]
            },
            tab.id
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center md:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen),
              className: "text-slate-500 hover:bg-slate-100 p-2 rounded-full",
              children: isMobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 24 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 24 })
            }
          ) })
        ] }) }),
        isMobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden border-t border-slate-100 bg-white absolute w-full shadow-lg pb-4 px-4 rounded-b-3xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-col space-y-2 mt-4", children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => {
              setActiveTab(tab.id);
              setIsMobileMenuOpen(false);
            },
            className: `px-5 py-4 rounded-2xl text-left font-semibold transition-all flex items-center gap-3 ${activeTab === tab.id ? "bg-slate-800 text-white" : "text-slate-600 hover:bg-slate-50"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 20 }),
              tab.label
            ]
          },
          tab.id
        )) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 md:mt-12 mb-16", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative rounded-[40px] overflow-hidden shadow-2xl bg-slate-900 aspect-[21/9] sm:aspect-[3/1] flex items-center justify-center", children: [
        heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "City Transport Concept", className: "absolute inset-0 w-full h-full object-cover opacity-60" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-900 to-slate-900", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "text-white/20 animate-spin", size: 64 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center px-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-tight drop-shadow-lg", children: "Transport and the city" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg sm:text-xl text-white/90 max-w-2xl mx-auto font-medium drop-shadow-md", children: "Learn German interactively. From your first words to confident conversations at the station." })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
        activeTab === "vocabulary" && renderVocabulary(),
        activeTab === "sprachmix" && renderSprachmix(),
        activeTab === "dialogs" && renderDialogs(),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizComponent, {}),
        activeTab === "chat" && renderChat()
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
