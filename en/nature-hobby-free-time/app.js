/* nature-hobby-free-time */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bird.mjs
  var __iconData2 = {
    name: "bird",
    size: 24,
    node: [
      ["path", { d: "M16 7h.01", key: "1kdx03" }],
      ["path", { d: "M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20", key: "oj1oa8" }],
      ["path", { d: "m20 7 2 .5-2 .5", key: "12nv4d" }],
      ["path", { d: "M10 18v3", key: "1yea0a" }],
      ["path", { d: "M14 17.75V21", key: "1pymcb" }],
      ["path", { d: "M7 18a6 6 0 0 0 3.84-10.61", key: "1npnn0" }]
    ]
  };
  __iconData2.node;
  var Bird = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar.mjs
  var __iconData4 = {
    name: "calendar",
    size: 24,
    node: [
      ["path", { d: "M8 2v3", key: "1ioesn" }],
      ["path", { d: "M16 2v3", key: "otl347" }],
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
      ["path", { d: "M3 9h18", key: "1pudct" }]
    ]
  };
  __iconData4.node;
  var Calendar = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/camera.mjs
  var __iconData5 = {
    name: "camera",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
          key: "18u6gg"
        }
      ],
      ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
    ]
  };
  __iconData5.node;
  var Camera = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData6 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData6.node;
  var CircleCheck = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData7 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData7.node;
  var CircleX = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData8 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData8.node;
  var Clock = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/cloud-rain.mjs
  var __iconData9 = {
    name: "cloud-rain",
    size: 24,
    node: [
      ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
      ["path", { d: "M16 14v6", key: "1j4efv" }],
      ["path", { d: "M8 14v6", key: "17c4r9" }],
      ["path", { d: "M12 16v6", key: "c8a4gj" }]
    ]
  };
  __iconData9.node;
  var CloudRain = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/cloud.mjs
  var __iconData10 = {
    name: "cloud",
    size: 24,
    node: [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9", key: "1dankx" }]]
  };
  __iconData10.node;
  var Cloud = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Coffee = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/dog.mjs
  var __iconData12 = {
    name: "dog",
    size: 24,
    node: [
      ["path", { d: "M11.25 16.25h1.5L12 17z", key: "w7jh35" }],
      ["path", { d: "M16 14v.5", key: "1lajdz" }],
      [
        "path",
        {
          d: "M4.42 11.247A13.2 13.2 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309",
          key: "1yfy7i"
        }
      ],
      ["path", { d: "M8 14v.5", key: "1nzgdb" }],
      [
        "path",
        {
          d: "M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.5 7.5 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5",
          key: "mh9mdg"
        }
      ]
    ]
  };
  __iconData12.node;
  var Dog = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eighth-notes.mjs
  var __iconData13 = {
    name: "eighth-notes",
    size: 24,
    node: [
      ["path", { d: "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19", key: "uy6ho8" }],
      ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }],
      ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }]
    ],
    aliases: ["music"]
  };
  __iconData13.node;
  var EighthNotes = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/film.mjs
  var __iconData14 = {
    name: "film",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ["path", { d: "M7 3v18", key: "bbkbws" }],
      ["path", { d: "M3 7.5h4", key: "zfgn84" }],
      ["path", { d: "M3 12h18", key: "1i2n21" }],
      ["path", { d: "M3 16.5h4", key: "1230mu" }],
      ["path", { d: "M17 3v18", key: "in4fa5" }],
      ["path", { d: "M17 7.5h4", key: "myr1c1" }],
      ["path", { d: "M17 16.5h4", key: "go4c1d" }]
    ]
  };
  __iconData14.node;
  var Film = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/fish.mjs
  var __iconData15 = {
    name: "fish",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6",
          key: "nrfgdt"
        }
      ],
      ["path", { d: "M18 12v.5", key: "18hhni" }],
      ["path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86", key: "16dt7o" }],
      [
        "path",
        {
          d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33",
          key: "l9di03"
        }
      ],
      [
        "path",
        { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4", key: "1kjonw" }
      ],
      [
        "path",
        { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98", key: "1zlm23" }
      ]
    ]
  };
  __iconData15.node;
  var Fish = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/footprints.mjs
  var __iconData16 = {
    name: "footprints",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0",
          key: "1vh1yy"
        }
      ],
      [
        "path",
        {
          d: "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0",
          key: "daeax6"
        }
      ],
      ["path", { d: "M16 17h4", key: "1dejxt" }],
      ["path", { d: "M4 13h4", key: "1bwh8b" }]
    ]
  };
  __iconData16.node;
  var Footprints = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/gamepad-2.mjs
  var __iconData17 = {
    name: "gamepad-2",
    size: 24,
    node: [
      ["line", { x1: "6", x2: "10", y1: "11", y2: "11", key: "1gktln" }],
      ["line", { x1: "8", x2: "8", y1: "9", y2: "13", key: "qnk9ow" }],
      ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12", key: "krot7o" }],
      ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10", key: "1lcuu1" }],
      [
        "path",
        {
          d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5",
          key: "lku51s"
        }
      ]
    ]
  };
  __iconData17.node;
  var Gamepad2 = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/image.mjs
  var __iconData18 = {
    name: "image",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
      ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
      ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
    ]
  };
  __iconData18.node;
  var Image = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/leaf.mjs
  var __iconData19 = {
    name: "leaf",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20",
          key: "fqyjic"
        }
      ],
      ["path", { d: "M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13", key: "ccekbv" }]
    ]
  };
  __iconData19.node;
  var Leaf = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData20 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData20.node;
  var LoaderCircle = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map.mjs
  var __iconData21 = {
    name: "map",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
          key: "169xi5"
        }
      ],
      ["path", { d: "M15 5.764v15", key: "1pn4in" }],
      ["path", { d: "M9 3.236v15", key: "1uimfh" }]
    ]
  };
  __iconData21.node;
  var Map = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData22 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData22.node;
  var Menu = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData23 = {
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
  __iconData23.node;
  var MessageCircle = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mountain.mjs
  var __iconData24 = {
    name: "mountain",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z",
          key: "3a79ad"
        }
      ]
    ]
  };
  __iconData24.node;
  var Mountain = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/person-cycling.mjs
  var __iconData25 = {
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
  __iconData25.node;
  var PersonCycling = createLucideIcon(__iconData25);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/snowflake.mjs
  var __iconData27 = {
    name: "snowflake",
    size: 24,
    node: [
      ["path", { d: "m10 20-1.25-2.5L6 18", key: "18frcb" }],
      ["path", { d: "M10 4 8.75 6.5 6 6", key: "7mghy3" }],
      ["path", { d: "m14 20 1.25-2.5L18 18", key: "1chtki" }],
      ["path", { d: "m14 4 1.25 2.5L18 6", key: "1b4wsy" }],
      ["path", { d: "m17 21-3-6h-4", key: "15hhxa" }],
      ["path", { d: "m17 3-3 6 1.5 3", key: "11697g" }],
      ["path", { d: "M2 12h6.5L10 9", key: "kv9z4n" }],
      ["path", { d: "m20 10-1.5 2 1.5 2", key: "1swlpi" }],
      ["path", { d: "M22 12h-6.5L14 15", key: "1mxi28" }],
      ["path", { d: "m4 10 1.5 2L4 14", key: "k9enpj" }],
      ["path", { d: "m7 21 3-6-1.5-3", key: "j8hb9u" }],
      ["path", { d: "m7 3 3 6h4", key: "1otusx" }]
    ]
  };
  __iconData27.node;
  var Snowflake = createLucideIcon(__iconData27);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs
  var __iconData28 = {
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
  __iconData28.node;
  var Sun = createLucideIcon(__iconData28);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tent.mjs
  var __iconData29 = {
    name: "tent",
    size: 24,
    node: [
      ["path", { d: "M3.5 21 14 3", key: "1szst5" }],
      ["path", { d: "M20.5 21 10 3", key: "1310c3" }],
      ["path", { d: "M15.5 21 12 15l-3.5 6", key: "1ddtfw" }],
      ["path", { d: "M2 21h20", key: "1nyx9w" }]
    ]
  };
  __iconData29.node;
  var Tent = createLucideIcon(__iconData29);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tree-pine.mjs
  var __iconData30 = {
    name: "tree-pine",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z",
          key: "1r03ky"
        }
      ],
      ["path", { d: "M12 22v-3", key: "kmzjlo" }]
    ]
  };
  __iconData30.node;
  var TreePine = createLucideIcon(__iconData30);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tree-palm.mjs
  var __iconData31 = {
    name: "tree-palm",
    size: 24,
    node: [
      ["path", { d: "M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4", key: "foxbe7" }],
      [
        "path",
        { d: "M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3", key: "18arnh" }
      ],
      [
        "path",
        {
          d: "M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35",
          key: "ywahnh"
        }
      ],
      ["path", { d: "M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14", key: "ft0feo" }]
    ],
    aliases: ["palmtree"]
  };
  __iconData31.node;
  var TreePalm = createLucideIcon(__iconData31);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trees.mjs
  var __iconData32 = {
    name: "trees",
    size: 24,
    node: [
      ["path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0", key: "wtc0yj" }],
      ["path", { d: "M7 16v6", key: "1a82de" }],
      ["path", { d: "M13 19v3", key: "13sx9i" }],
      [
        "path",
        {
          d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",
          key: "1sj9kv"
        }
      ]
    ]
  };
  __iconData32.node;
  var Trees = createLucideIcon(__iconData32);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/utensils.mjs
  var __iconData33 = {
    name: "utensils",
    size: 24,
    node: [
      ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
      ["path", { d: "M7 2v20", key: "1473qp" }],
      ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7", key: "1kxujs" }]
    ],
    aliases: ["fork-knife"]
  };
  __iconData33.node;
  var Utensils = createLucideIcon(__iconData33);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData34 = {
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
  __iconData34.node;
  var Volume2 = createLucideIcon(__iconData34);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/waves-horizontal.mjs
  var __iconData35 = {
    name: "waves-horizontal",
    size: 24,
    node: [
      ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
      ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
      ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
    ],
    aliases: ["waves"]
  };
  __iconData35.node;
  var WavesHorizontal = createLucideIcon(__iconData35);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wind.mjs
  var __iconData36 = {
    name: "wind",
    size: 24,
    node: [
      ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
      ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
      ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
    ]
  };
  __iconData36.node;
  var Wind = createLucideIcon(__iconData36);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData37 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData37.node;
  var X = createLucideIcon(__iconData37);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var TABS = {
    VOCAB: "Vocabulary",
    STORY: "Story",
    DIALOGS: "Dialogues",
    QUIZ: "Quiz",
    CHAT: "Chat"
  };
  var VOCABULARY = {
    groups: [
      {
        title: "Landscape and nature",
        icon: Map,
        words: [
          { de: "die Natur", ru: "nature", tr: "dee nah-TOOR", icon: Leaf, article: "die" },
          { de: "der Wald", ru: "forest", tr: "dair VAHLT", icon: Trees, article: "der" },
          { de: "der Berg", ru: "mountain", tr: "dair BAIRK", icon: Mountain, article: "der" },
          { de: "der See", ru: "lake", tr: "dair ZAY", icon: WavesHorizontal, article: "der" },
          { de: "der Fluss", ru: "river", tr: "dair FLOOS", icon: WavesHorizontal, article: "der" },
          { de: "das Meer", ru: "sea", tr: "dahs MAIR", icon: WavesHorizontal, article: "das" },
          { de: "der Strand", ru: "beach", tr: "dair SHTRAHNT", icon: TreePalm, article: "der" },
          { de: "die Landschaft", ru: "landscape", tr: "dee LAHNT-shahft", icon: Map, article: "die" },
          { de: "der Baum", ru: "tree", tr: "dair BOWM", icon: TreePine, article: "der" },
          { de: "die Blume", ru: "flower", tr: "dee BLOO-muh", icon: Leaf, article: "die" },
          { de: "das Tier", ru: "animal", tr: "dahs TEER", icon: Dog, article: "das" },
          { de: "der Vogel", ru: "bird", tr: "dair FOH-ghel", icon: Bird, article: "der" }
        ]
      },
      {
        title: "Weather",
        icon: Cloud,
        words: [
          { de: "das Wetter", ru: "weather", tr: "dahs VET-ah", icon: Cloud, article: "das" },
          { de: "die Sonne", ru: "sun", tr: "dee ZON-nuh", icon: Sun, article: "die" },
          { de: "der Regen", ru: "rain", tr: "dair RAY-ghen", icon: CloudRain, article: "der" },
          { de: "der Schnee", ru: "snow", tr: "dair SHNAY", icon: Snowflake, article: "der" },
          { de: "der Wind", ru: "wind", tr: "dair VINT", icon: Wind, article: "der" },
          { de: "die Wolke", ru: "cloud", tr: "dee VOL-kuh", icon: Cloud, article: "die" }
        ]
      },
      {
        title: "Activities (verbs)",
        icon: Activity,
        words: [
          { de: "wandern", ru: "to hike", tr: "VAHN-dahn", icon: Footprints, article: "verb" },
          { de: "spazieren", ru: "to go for a walk", tr: "shpah-TSEE-ren", icon: Footprints, article: "verb" },
          { de: "schwimmen", ru: "to swim", tr: "SHVI-men", icon: WavesHorizontal, article: "verb" },
          { de: "tauchen", ru: "to dive", tr: "TOW-khen", icon: WavesHorizontal, article: "verb" },
          { de: "Rad fahren", ru: "to ride a bike", tr: "RAHT fah-ren", icon: PersonCycling, article: "verb" },
          { de: "klettern", ru: "to go climbing", tr: "KLET-ahn", icon: Mountain, article: "verb" },
          { de: "angeln", ru: "to fish", tr: "AHNG-eln", icon: Fish, article: "verb" },
          { de: "zelten", ru: "to camp in a tent", tr: "TSEL-ten", icon: Tent, article: "verb" },
          { de: "fotografieren", ru: "to take photos", tr: "foh-toh-grah-FEE-ren", icon: Camera, article: "verb" },
          { de: "lesen", ru: "to read", tr: "LAY-zen", icon: BookOpen, article: "verb" },
          { de: "malen", ru: "to paint", tr: "MAH-len", icon: Activity, article: "verb" },
          { de: "singen", ru: "to sing", tr: "ZING-en", icon: EighthNotes, article: "verb" },
          { de: "tanzen", ru: "to dance", tr: "TAHN-tsen", icon: Activity, article: "verb" },
          { de: "kochen", ru: "to cook", tr: "KO-khen", icon: Utensils, article: "verb" },
          { de: "backen", ru: "to bake", tr: "BAH-ken", icon: Coffee, article: "verb" },
          { de: "Musik hören", ru: "to listen to music", tr: "moo-ZEEK hö-ren", icon: EighthNotes, article: "verb" },
          { de: "Filme sehen", ru: "to watch movies", tr: "FIL-muh zay-en", icon: Film, article: "verb" }
        ]
      },
      {
        title: "Free time",
        icon: Clock,
        words: [
          { de: "die Brettspiele", ru: "board games", tr: "dee BRET-shpee-luh", icon: Gamepad2, article: "pl" },
          { de: "die Freizeit", ru: "free time", tr: "dee FRY-tsyte", icon: Clock, article: "die" },
          { de: "das Hobby", ru: "hobby", tr: "dahs HO-bee", icon: Activity, article: "das" },
          { de: "das Wochenende", ru: "weekend", tr: "dahs VO-khen-en-duh", icon: Calendar, article: "das" },
          { de: "der Urlaub", ru: "vacation", tr: "dair OOR-lowp", icon: TreePalm, article: "der" }
        ]
      }
    ],
    phrases: [
      { de: "Was sind deine Hobbys?", ru: "What are your hobbies?", tr: "vahs zint DY-nuh HO-bees" },
      { de: "Meine Hobbys sind Lesen und Schwimmen.", ru: "My hobbies are reading and swimming.", tr: "MY-nuh HO-bees zint LAY-zen oont SHVI-men" },
      { de: "Ich habe viel Freizeit.", ru: "I have a lot of free time.", tr: "ikh HAH-buh feel FRY-tsyte" },
      { de: "Ich gehe gerne in die Natur.", ru: "I like being out in nature.", tr: "ikh GAY-uh GAIR-nuh in dee nah-TOOR" },
      { de: "Gehen wir am Wochenende wandern?", ru: "Shall we go hiking this weekend?", tr: "GAY-en veer ahm VO-khen-en-duh VAHN-dahn" },
      { de: "Ich fahre jeden Tag Rad.", ru: "I ride my bike every day.", tr: "ikh FAH-ruh YAY-den tahk RAHT" },
      { de: "Wir zelten oft im Wald.", ru: "We often camp in the forest.", tr: "veer TSEL-ten oft im VAHLT" },
      { de: "Das Wetter ist heute wunderschön.", ru: "The weather is beautiful today.", tr: "dahs VET-ah ist HOY-tuh VOON-dah-shön" },
      { de: "Es regnet, wir bleiben zu Hause.", ru: "It's raining, we're staying home.", tr: "es RAYG-net, veer BLY-ben tsoo HOW-zuh" },
      { de: "Ich spiele gerne Gitarre.", ru: "I like playing the guitar.", tr: "ikh SHPEE-luh GAIR-nuh ghee-TAH-ruh" },
      { de: "Triffst du dich gerne mit Freunden?", ru: "Do you like meeting up with friends?", tr: "TRIFST doo dikh GAIR-nuh mit FROYN-den" },
      { de: "Was machst du in deiner Freizeit?", ru: "What do you do in your free time?", tr: "vahs MAHKHST doo in DY-nah FRY-tsyte" },
      { de: "Ich interessiere mich für Fotografie.", ru: "I'm interested in photography.", tr: "ikh in-tuh-reh-SEE-ruh mikh für foh-toh-grah-FEE" },
      { de: "Die Aussicht vom Berg ist toll.", ru: "The view from the mountain is amazing.", tr: "dee OWS-zikht fom BAIRK ist TOL" },
      { de: "Ich möchte am Meer entspannen.", ru: "I'd like to relax by the sea.", tr: "ikh MÖKH-tuh ahm MAIR ent-SHPAH-nen" }
    ]
  };
  var SPRACHMIX_STORY = [
    [
      { type: "ru", text: "Every " },
      { type: "de", de: "das Wochenende", ru: "weekend" },
      { type: "ru", text: " we try to get out into " },
      { type: "de", de: "die Natur", ru: "nature" },
      { type: "ru", text: ". We pack our backpacks, grab " },
      { type: "de", de: "das Zelt", ru: "the tent" },
      { type: "ru", text: " and drive far out into " },
      { type: "de", de: "der Wald", ru: "forest" },
      { type: "ru", text: ", away from the noise of the city." }
    ],
    [
      { type: "ru", text: "Out there we love to " },
      { type: "de", de: "wandern", ru: "hike" },
      { type: "ru", text: " along the narrow trails. When we climb " },
      { type: "de", de: "der Berg", ru: "the mountain" },
      { type: "ru", text: ", this is what opens up in front of us: " },
      { type: "de", de: "die Landschaft", ru: "the landscape" },
      { type: "ru", text: ". In the evening, if " },
      { type: "de", de: "das Wetter", ru: "weather" },
      { type: "ru", text: " is good, we light a campfire." }
    ],
    [
      { type: "ru", text: "Each of us has our own " },
      { type: "de", de: "das Hobby", ru: "hobby" },
      { type: "ru", text: ". My friend loves to " },
      { type: "de", de: "fotografieren", ru: "to take photos" },
      { type: "ru", text: " wild " },
      { type: "de", de: "die Tiere", ru: "animals" },
      { type: "ru", text: " and " },
      { type: "de", de: "die Vögel", ru: "birds" },
      { type: "ru", text: ". And I'd rather just " },
      { type: "de", de: "lesen", ru: "to read" },
      { type: "ru", text: " a book by the river." }
    ],
    [
      { type: "ru", text: "In " },
      { type: "de", de: "die Freizeit", ru: "free time" },
      { type: "ru", text: " it's really important to switch off. If all we get outside is " },
      { type: "de", de: "der Regen", ru: "rain" },
      { type: "ru", text: ", we stay home to " },
      { type: "de", de: "kochen", ru: "cook" },
      { type: "ru", text: " and play " },
      { type: "de", de: "die Brettspiele", ru: "board games" },
      { type: "ru", text: " with the whole family." }
    ]
  ];
  var DIALOGS = [
    {
      level: "Basic (short)",
      context: "An invitation to go for a walk",
      lines: [
        { speaker: "Anna", de: "Hallo, Max! Gehen wir heute spazieren?", ru: "Hi Max! Shall we go for a walk today?" },
        { speaker: "Max", de: "Hallo, Anna! Ja, gerne. Das Wetter ist heute sehr schön.", ru: "Hi Anna! Yes, I'd love to. The weather is really nice today." },
        { speaker: "Anna", de: "Super! Treffen wir uns im Park?", ru: "Great! Shall we meet in the park?" },
        { speaker: "Max", de: "Abgemacht! Bis später.", ru: "Deal! See you later." }
      ]
    },
    {
      level: "Standard (medium)",
      context: "Talking about weekend plans",
      lines: [
        { speaker: "Lukas", de: "Was machst du am Wochenende, Julia?", ru: "What are you doing this weekend, Julia?" },
        { speaker: "Julia", de: "Ich habe viel Freizeit. Ich möchte in die Berge fahren und wandern.", ru: "I have a lot of free time. I'd like to go to the mountains and hike." },
        { speaker: "Lukas", de: "Das klingt toll! Ich fahre lieber ans Meer. Ich liebe es, am Strand zu liegen und zu lesen.", ru: "That sounds great! I'd rather go to the sea. I love lying on the beach and reading." },
        { speaker: "Julia", de: "Schwimmst du auch gerne?", ru: "Do you like swimming too?" },
        { speaker: "Lukas", de: "Ja, natürlich. Aber nur, wenn das Wasser warm ist!", ru: "Yes, of course. But only when the water is warm!" }
      ]
    },
    {
      level: "Advanced (solving a problem)",
      context: "Lost in the forest",
      lines: [
        { speaker: "Tom", de: "Oh nein, ich glaube, wir haben uns verlaufen. Wo sind wir?", ru: "Oh no, I think we're lost. Where are we?" },
        { speaker: "Sara", de: "Keine Panik. Hast du die Karte auf deinem Handy?", ru: "Don't panic. Do you have the map on your phone?" },
        { speaker: "Tom", de: "Mein Akku ist fast leer. Und hier im Wald haben wir kein Internet.", ru: "My battery is almost dead. And there's no internet here in the forest." },
        { speaker: "Sara", de: "Wir müssen den Fluss finden. Wenn wir dem Fluss folgen, kommen wir zum Dorf.", ru: "We have to find the river. If we follow the river, we'll get to the village." },
        { speaker: "Tom", de: "Gute Idee. Ich höre Wasser in dieser Richtung. Lass uns dorthin gehen.", ru: "Good idea. I can hear water in that direction. Let's go that way." },
        { speaker: "Sara", de: "Okay, aber wir müssen uns beeilen. Bald wird es dunkel und vielleicht kommt Regen.", ru: "Okay, but we have to hurry. It'll be dark soon, and it might rain." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      question: "Which verb means 'to hike' (usually in the mountains or a forest)?",
      options: ["spazieren", "laufen", "wandern", "klettern"],
      correct: 2,
      explanation: "The verb 'wandern' is for long walks out in nature. 'Spazieren' is just an easy stroll (in a park, for example)."
    },
    {
      question: "How do you say 'I like riding my bike'?",
      options: ["Ich fahre gerne Rad.", "Ich spiele Fahrrad.", "Ich gehe Fahrrad.", "Ich mache Rad."],
      correct: 0,
      explanation: "German uses the fixed expression 'Rad fahren' (literally 'to ride wheel'). The verb 'fahren' takes second position, and 'Rad' goes to the end."
    },
    {
      question: "What does 'das Zelt' mean?",
      options: ["Tree", "Lake", "Tent", "Backpack"],
      correct: 2,
      explanation: "'Das Zelt' is a tent. It gives us the verb 'zelten': to camp, to sleep in a tent."
    },
    {
      question: "Pick the right article for the word 'Wetter' (weather):",
      options: ["der", "die", "das", "den"],
      correct: 2,
      explanation: "'Wetter' is neuter in German: 'das Wetter'. For example: 'Das Wetter ist schön'."
    },
    {
      question: "Which hobby involves board games?",
      options: ["Filme sehen", "Brettspiele spielen", "Musik hören", "kochen"],
      correct: 1,
      explanation: "'Das Brett' is a board, 'das Spiel' is a game. 'Die Brettspiele' are board games."
    },
    {
      question: "How do you translate 'Ich interessiere mich für...'?",
      options: ["I do...", "I'm interested in...", "I don't like...", "I often do..."],
      correct: 1,
      explanation: "The construction 'sich interessieren für + Akkusativ' means 'to be interested in something'. The verb is reflexive."
    }
  ];
  var fetchWithRetry = async (url, options, maxRetries = 3) => {
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        if (i === maxRetries - 1) throw error;
        await new Promise((resolve) => setTimeout(resolve, Math.pow(2, i) * 1e3));
      }
    }
  };
  var base64ToArrayBuffer = (base64) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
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
    for (let i = 0; i < pcmData.length; i++, offset += 2) {
      view.setInt16(offset, pcmData[i], true);
    }
    return new Blob([buffer], { type: "audio/wav" });
  };
  var generateTTS = async (text) => {
    if (!API_KEY) {
      console.warn("No API key for TTS.");
      return null;
    }
    const payload = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } }
          // Kore voice
        }
      },
      model: "gemini-2.5-flash-preview-tts"
    };
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
    try {
      const result = await fetchWithRetry(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const part = result?.candidates?.[0]?.content?.parts?.[0];
      const audioData = part?.inlineData?.data;
      const mimeType = part?.inlineData?.mimeType;
      if (audioData && mimeType && mimeType.startsWith("audio/")) {
        const sampleRateMatch = mimeType.match(/rate=(\d+)/);
        const sampleRate = sampleRateMatch ? parseInt(sampleRateMatch[1], 10) : 24e3;
        const pcmDataBuffer = base64ToArrayBuffer(audioData);
        const pcm16 = new Int16Array(pcmDataBuffer);
        const wavBlob = pcmToWav(pcm16, sampleRate);
        return URL.createObjectURL(wavBlob);
      }
    } catch (err) {
      console.error("TTS Error:", err);
    }
    return null;
  };
  var generateHeroImage = async () => {
    if (!API_KEY) return null;
    const prompt = "Pixar Surrealism style. A beautiful, inviting landscape showing elements of nature and hobbies. A majestic mountain, a serene lake, a bicycle, a camping tent, a person reading a book on a floating cloud. Highly detailed, vibrant colors, soft magical lighting, 3d render masterpiece.";
    const payload = {
      instances: { prompt },
      parameters: { "sampleCount": 1 }
    };
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
    try {
      const result = await fetchWithRetry(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (result.predictions && result.predictions[0]?.bytesBase64Encoded) {
        return `data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`;
      }
    } catch (err) {
      console.error("Image Gen Error:", err);
    }
    return null;
  };
  var generateChatResponse = async (history) => {
    if (!API_KEY) return "Please add an API_KEY to use the chat.";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-preview:generateContent?key=${API_KEY}`;
    const formattedContents = history.map((msg) => ({
      role: msg.role === "ai" ? "model" : "user",
      parts: [{ text: msg.text }]
    }));
    const payload = {
      contents: formattedContents,
      systemInstruction: {
        parts: [{ text: "You are a friendly German tutor. Your goal is to help the student practice the topic 'Nature, hobbies and free time' (Natur, Hobbys, Freizeit). Answer mainly in German (B1-B2), with short notes in English if needed. Keep the conversation going and ask questions on the topic. Be brief and positive." }]
      }
    };
    try {
      const result = await fetchWithRetry(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      return result.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't answer that.";
    } catch (err) {
      console.error("Chat Error:", err);
      return "Connection error.";
    }
  };
  var PlayButton = ({ text, className = "" }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const handlePlay = async () => {
      if (isPlaying) return;
      setIsPlaying(true);
      try {
        const audioUrl = await generateTTS(text);
        if (audioUrl) {
          const audio = new Audio(audioUrl);
          audioRef.current = audio;
          audio.onended = () => setIsPlaying(false);
          await audio.play();
        } else {
          setIsPlaying(false);
        }
      } catch (e) {
        console.error(e);
        setIsPlaying(false);
      }
    };
    (0, import_react4.useEffect)(() => {
      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
        }
      };
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handlePlay,
        disabled: isPlaying,
        className: `flex items-center justify-center transition-all ${isPlaying ? "text-emerald-500 scale-110" : "text-gray-400 hover:text-emerald-600"} ${className}`,
        title: "Listen to the pronunciation",
        children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
      }
    );
  };
  var Hero = () => {
    const [imgSrc, setImgSrc] = (0, import_react4.useState)(null);
    const [loading, setLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchImg = async () => {
        const url = await generateHeroImage();
        if (url) setImgSrc(url);
        setLoading(false);
      };
      fetchImg();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full max-w-5xl mx-auto h-[30vh] md:h-[40vh] rounded-[32px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] mb-12 animate-fade-in bg-emerald-100 flex items-center justify-center", children: [
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-emerald-600", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-10 h-10 animate-spin mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium", children: "Loading…" })
      ] }) : imgSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imgSrc, alt: "Natur und Hobbys", className: "w-full h-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-emerald-600/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-16 h-16 mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The image couldn't be loaded" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-5xl font-bold text-white mb-2", children: "Natur & Freizeit" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-50 text-lg md:text-xl font-medium", children: "Nature, hobbies and free time" })
      ] }) })
    ] });
  };
  var VocabularySection = () => {
    const getArticleStyles = (article) => {
      switch (article) {
        case "der":
          return "bg-blue-50/90 border-blue-200 shadow-blue-100 hover:shadow-blue-200 text-blue-900";
        case "die":
          return "bg-rose-50/90 border-rose-200 shadow-rose-100 hover:shadow-rose-200 text-rose-900";
        case "das":
          return "bg-emerald-50/90 border-emerald-200 shadow-emerald-100 hover:shadow-emerald-200 text-emerald-900";
        case "pl":
          return "bg-purple-50/90 border-purple-200 shadow-purple-100 hover:shadow-purple-200 text-purple-900";
        case "verb":
          return "bg-amber-50/90 border-amber-200 shadow-amber-100 hover:shadow-amber-200 text-amber-900";
        default:
          return "bg-white/90 border-gray-200 shadow-gray-100 hover:shadow-gray-200 text-gray-900";
      }
    };
    const getIconColor = (article) => {
      switch (article) {
        case "der":
          return "text-blue-500 bg-blue-100";
        case "die":
          return "text-rose-500 bg-rose-100";
        case "das":
          return "text-emerald-500 bg-emerald-100";
        case "pl":
          return "text-purple-500 bg-purple-100";
        case "verb":
          return "text-amber-500 bg-amber-100";
        default:
          return "text-gray-500 bg-gray-100";
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in space-y-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white flex flex-wrap gap-4 md:gap-8 items-center justify-center text-sm font-medium text-gray-700 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 rounded-full bg-blue-400" }),
          " der (masculine)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 rounded-full bg-rose-400" }),
          " die (feminine)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 rounded-full bg-emerald-400" }),
          " das (neuter)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 rounded-full bg-purple-400" }),
          " pl (plural)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 rounded-full bg-amber-400" }),
          " verbs"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-10", children: VOCABULARY.groups.map((group, gIdx) => {
        const GroupIcon = group.icon;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 flex items-center gap-3 border-b-2 border-emerald-100 pb-2 inline-flex pr-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-emerald-100 text-emerald-600 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupIcon, { className: "w-6 h-6" }) }),
            group.title
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: group.words.map((item, idx) => {
            const ItemIcon = item.icon;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl border transition-all hover:-translate-y-1 flex justify-between items-center group ${getArticleStyles(item.article)}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2.5 rounded-full ${getIconColor(item.article)}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIcon, { className: "w-5 h-5" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-bold", children: item.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-80", children: item.ru }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs font-mono mt-0.5 opacity-60", children: item.tr })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: item.de, className: "bg-white/50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" })
            ] }, idx);
          }) })
        ] }, gIdx);
      }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-8 border-t border-gray-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-purple-100 text-purple-600 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-6 h-6" }) }),
          "Useful phrases"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-col gap-3", children: VOCABULARY.phrases.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-md p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-white/50 flex justify-between items-center group hover:bg-white transition-colors", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-semibold text-gray-800", children: item.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-md text-gray-600", children: item.ru }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-emerald-600/80 font-mono mt-1", children: item.tr })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: item.de, className: "bg-emerald-100 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" })
        ] }, idx)) })
      ] })
    ] });
  };
  var SprachmixSection = () => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in max-w-4xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-emerald-500 w-8 h-8" }),
        " Sprachmix story"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mb-8 font-medium", children: "Read the text in English. Tap the German words to hear how they sound." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-gray-700", children: SPRACHMIX_STORY.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph.map((chunk, cIdx) => {
        if (chunk.type === "ru") {
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chunk.text }, cIdx);
        } else {
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-flex items-center mx-1 align-middle", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => {
                const tempAudio = new Audio();
                generateTTS(chunk.de).then((url) => {
                  if (url) {
                    tempAudio.src = url;
                    tempAudio.play();
                  }
                });
              },
              className: "group relative inline-flex items-center gap-1 bg-emerald-100/80 hover:bg-emerald-200 text-emerald-800 font-bold px-3 py-1 rounded-xl transition-colors",
              title: chunk.ru,
              children: [
                chunk.de,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 opacity-50 group-hover:opacity-100" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap", children: chunk.ru })
              ]
            }
          ) }, cIdx);
        }
      }) }, pIdx)) })
    ] }) });
  };
  var DialogsSection = () => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in max-w-4xl mx-auto space-y-8", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-md rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-emerald-50 px-8 py-5 border-b border-emerald-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-emerald-900", children: dialog.level }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-700 font-medium", children: dialog.context })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-8 space-y-4", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-4 ${line.speaker === dialog.lines[0].speaker ? "flex-row" : "flex-row-reverse"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-full bg-emerald-200 flex items-center justify-center font-bold text-emerald-800 flex-shrink-0 text-lg shadow-sm", children: line.speaker[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] p-4 rounded-2xl relative group ${line.speaker === dialog.lines[0].speaker ? "bg-gray-100 rounded-tl-sm" : "bg-emerald-500 text-white rounded-tr-sm"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg mb-1 pr-8", children: line.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${line.speaker === dialog.lines[0].speaker ? "text-gray-500" : "text-emerald-100"}`, children: line.ru }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: line.de, className: line.speaker === dialog.lines[0].speaker ? "text-gray-500 hover:text-emerald-600" : "text-emerald-200 hover:text-white" }) })
        ] })
      ] }, lIdx)) })
    ] }, idx)) });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const handleSelect = (idx) => {
      if (showResult) return;
      setSelected(idx);
      setShowResult(true);
      if (idx === QUIZ_QUESTIONS[currentQ].correct) {
        setScore((s) => s + 1);
      }
    };
    const nextQuestion = () => {
      setSelected(null);
      setShowResult(false);
      setCurrentQ((q2) => q2 + 1);
    };
    const resetQuiz = () => {
      setCurrentQ(0);
      setScore(0);
      setSelected(null);
      setShowResult(false);
    };
    if (currentQ >= QUIZ_QUESTIONS.length) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-2xl mx-auto bg-white/80 backdrop-blur-xl p-12 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.1)] text-center border border-white", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "w-20 h-20 text-emerald-500 mx-auto mb-6" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-800 mb-4", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-gray-600 mb-8", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-emerald-600", children: score }),
          " of ",
          QUIZ_QUESTIONS.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: resetQuiz,
            className: "bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full transition-transform hover:scale-105 shadow-lg shadow-emerald-200",
            children: "Try again"
          }
        )
      ] });
    }
    const q = QUIZ_QUESTIONS[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in max-w-3xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-emerald-100 text-emerald-800 font-bold px-4 py-1.5 rounded-full text-sm", children: [
          "Question ",
          currentQ + 1,
          " of ",
          QUIZ_QUESTIONS.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-gray-400 font-medium text-sm", children: [
          "Score: ",
          score
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl md:text-3xl font-bold text-gray-800 mb-8 leading-tight", children: q.question }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 mb-8", children: q.options.map((opt, idx) => {
        let btnClass = "w-full text-left p-5 rounded-2xl font-medium text-lg transition-all border-2 ";
        if (!showResult) {
          btnClass += "bg-gray-50 border-transparent hover:border-emerald-200 hover:bg-emerald-50";
        } else if (idx === q.correct) {
          btnClass += "bg-emerald-100 border-emerald-500 text-emerald-900";
        } else if (idx === selected) {
          btnClass += "bg-red-50 border-red-400 text-red-900";
        } else {
          btnClass += "bg-gray-50 border-transparent opacity-50";
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleSelect(idx),
            disabled: showResult,
            className: btnClass,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
              showResult && idx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-emerald-500" }),
              showResult && idx === selected && idx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500" })
            ] })
          },
          idx
        );
      }) }),
      showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in bg-blue-50/80 border border-blue-100 p-6 rounded-2xl mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-blue-900 mb-2 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" }),
          " Explanation:"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-800 leading-relaxed", children: q.explanation })
      ] }),
      showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-right", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: nextQuestion,
          className: "bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-full transition-transform hover:-translate-y-1 shadow-lg",
          children: "Next question"
        }
      ) })
    ] }) });
  };
  var ChatSection = () => {
    const [messages, setMessages] = (0, import_react4.useState)([
      { role: "ai", text: "Hallo! Lass uns über Hobbys und Freizeit sprechen. Was machst du gerne am Wochenende?" }
    ]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(() => {
      scrollToBottom();
    }, [messages]);
    const handleSend = async () => {
      if (!input.trim() || isLoading) return;
      const newMessages = [...messages, { role: "user", text: input }];
      setMessages(newMessages);
      setInput("");
      setIsLoading(true);
      const response = await generateChatResponse(newMessages);
      setMessages((prev) => [...prev, { role: "ai", text: response }]);
      setIsLoading(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-3xl mx-auto h-[600px] flex flex-col bg-white/80 backdrop-blur-xl rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.1)] border border-white overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-emerald-500 p-6 text-white text-center shadow-md z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}),
          " Gespräch: Hobbys"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-100 font-medium mt-1", children: "The replies are written in advance: say your part out loud or type it" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50", children: [
        messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `max-w-[80%] p-4 rounded-3xl ${msg.role === "user" ? "bg-gray-900 text-white rounded-br-sm" : "bg-white shadow-sm border border-gray-100 rounded-bl-sm text-gray-800"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg leading-relaxed", children: msg.text }) }) }, idx)),
        isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white shadow-sm border border-gray-100 rounded-3xl rounded-bl-sm p-4 flex gap-2 items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white border-t border-gray-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 bg-gray-100 rounded-full p-2 pr-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "text",
            value: input,
            onChange: (e) => setInput(e.target.value),
            onKeyPress: (e) => e.key === "Enter" && handleSend(),
            placeholder: "Schreibe eine Nachricht...",
            className: "flex-1 bg-transparent border-none outline-none px-4 py-2 text-gray-800 placeholder-gray-500"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: handleSend,
            disabled: isLoading || !input.trim(),
            className: "bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-300 text-white p-3 rounded-full transition-colors",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5" })
          }
        )
      ] }) })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)(TABS.VOCAB);
    const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] text-gray-900 font-sans selection:bg-emerald-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
      ` } }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center h-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-emerald-500 text-white p-2 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreePine, { className: "w-6 h-6" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-bold text-xl tracking-tight text-gray-900", children: [
              "Stellas",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-emerald-500", children: " Deutsch" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex space-x-2 bg-gray-100/50 p-1.5 rounded-full", children: Object.values(TABS).map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab(tab),
              className: `px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${activeTab === tab ? "bg-white text-emerald-600 shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"}`,
              children: tab
            },
            tab
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden flex items-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setMobileMenuOpen(!mobileMenuOpen), className: "text-gray-600 hover:text-gray-900 p-2", children: mobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-7 h-7" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "w-7 h-7" }) }) })
        ] }) }),
        mobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden bg-white/95 backdrop-blur-xl absolute w-full border-b border-gray-100 shadow-lg px-4 py-4 space-y-2", children: Object.values(TABS).map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setActiveTab(tab);
              setMobileMenuOpen(false);
            },
            className: `block w-full text-left px-6 py-4 rounded-2xl font-bold text-lg ${activeTab === tab ? "bg-emerald-50 text-emerald-600" : "text-gray-600 hover:bg-gray-50"}`,
            children: tab
          },
          tab
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24", children: [
        activeTab === TABS.VOCAB && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {})
        ] }),
        activeTab === TABS.STORY && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixSection, {}),
        activeTab === TABS.DIALOGS && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
        activeTab === TABS.QUIZ && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === TABS.CHAT && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
