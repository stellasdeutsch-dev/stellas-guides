/* data-protection */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData2 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData2.node;
  var Briefcase = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData3 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData3.node;
  var Check = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-user-round.mjs
  var __iconData4 = {
    name: "circle-user-round",
    size: 24,
    node: [
      ["path", { d: "M17.925 20.056a6 6 0 0 0-11.851.001", key: "z69sun" }],
      ["circle", { cx: "12", cy: "11", r: "4", key: "1gt34v" }],
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
    ],
    aliases: ["user-circle-2"]
  };
  __iconData4.node;
  var CircleUserRound = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/database.mjs
  var __iconData5 = {
    name: "database",
    size: 24,
    node: [
      ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
      ["path", { d: "M3 5v14a9 3 0 0 0 18 0V5", key: "aqi0yr" }],
      ["path", { d: "M3 12a9 3 0 0 0 18 0", key: "115u2b" }]
    ]
  };
  __iconData5.node;
  var Database = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye-off.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var EyeOff = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-check.mjs
  var __iconData8 = {
    name: "file-check",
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
      ["path", { d: "m9 15 2 2 4-4", key: "1grp1n" }]
    ]
  };
  __iconData8.node;
  var FileCheck = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var FileText = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/fingerprint-pattern.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var FingerprintPattern = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData11 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData11.node;
  var Globe = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var Key = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs
  var __iconData13 = {
    name: "lock",
    size: 24,
    node: [
      ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
      ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
    ]
  };
  __iconData13.node;
  var Lock = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var MessageCircle = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pause.mjs
  var __iconData15 = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  __iconData15.node;
  var Pause = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var Send = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Shield = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var Sparkles = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-check-big.mjs
  var __iconData19 = {
    name: "square-check-big",
    size: 24,
    node: [
      [
        "path",
        { d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344", key: "2acyp4" }
      ],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-square"]
  };
  __iconData19.node;
  var SquareCheckBig = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData21 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData21.node;
  var User = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var Volume2 = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData23 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData23.node;
  var X = createLucideIcon(__iconData23);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var runWithRetry = async (fn, maxRetries = 5) => {
    let retries = 0;
    while (retries < maxRetries) {
      try {
        return await fn();
      } catch (error) {
        retries++;
        if (retries >= maxRetries) throw error;
        const delay = Math.pow(2, retries) * 1e3;
        await new Promise((res) => setTimeout(res, delay));
      }
    }
  };
  var pcmToWav = (pcmBase64, sampleRate = 24e3) => {
    const binaryString = atob(pcmBase64);
    const pcmData = new Int16Array(binaryString.length / 2);
    for (let i = 0; i < pcmData.length; i++) {
      pcmData[i] = binaryString.charCodeAt(i * 2) & 255 | (binaryString.charCodeAt(i * 2 + 1) & 255) << 8;
    }
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.length * 2;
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
    return new Blob([view], { type: "audio/wav" });
  };
  var generateAudio = async (text, voice = "Fenrir") => {
    if (!API_KEY) return null;
    const response = await runWithRetry(() => fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
          },
          model: "gemini-2.5-flash-preview-tts"
        })
      }
    ));
    const data = await response.json();
    const base64 = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64) throw new Error("Audio generation failed");
    const blob = pcmToWav(base64);
    return URL.createObjectURL(blob);
  };
  var VOCABULARY = [
    // Words
    { word: "der Datenschutz", tr: "[ˈdaːtn̩ˌʃʊt͡s]", translation: "защита данных", icon: Lock, type: "word", examples: [{ de: "Der Datenschutz hat in der Europäischen Union höchste Priorität.", ru: "Защита данных имеет высший приоритет в Европейском Союзе." }] },
    { word: "die Privatsphäre", tr: "[pʁiˈvaːtˌsfɛːʁə]", translation: "конфиденциальность, личная сфера", icon: EyeOff, type: "word", examples: [{ de: "Jeder Mensch hat ein Recht auf Achtung seiner Privatsphäre.", ru: "Каждый человек имеет право на уважение его личной жизни." }] },
    { word: "die Verschlüsselung", tr: "[fɛɐ̯ˈʃlʏsəlʊŋ]", translation: "шифрование", icon: Key, type: "word", examples: [{ de: "Ende-zu-Ende-Verschlüsselung sorgt dafür, dass nur Absender und Empfänger die Nachricht lesen können.", ru: "Сквозное шифрование гарантирует, что сообщение смогут прочитать только отправитель и получатель." }] },
    { word: "das Datenleck", tr: "[ˈdaːtn̩ˌlɛk]", translation: "утечка данных", icon: TriangleExclamationPoint, type: "word", examples: [{ de: "Nach dem massiven Datenleck mussten Tausende Nutzer ihre Passwörter ändern.", ru: "После масштабной утечки данных тысячам пользователей пришлось изменить свои пароли." }] },
    { word: "die Einwilligung", tr: "[ˈaɪnˌvɪlɪɡʊŋ]", translation: "согласие (юр.)", icon: FileCheck, type: "word", examples: [{ de: "Ohne die ausdrückliche Einwilligung des Nutzers dürfen keine Daten verarbeitet werden.", ru: "Без явного согласия пользователя обработка данных не допускается." }] },
    { word: "das Profiling", tr: "[ˈpʁoːfaɪlɪŋ]", translation: "составление профиля", icon: FingerprintPattern, type: "word", examples: [{ de: "Algorithmisches Profiling wird oft für zielgerichtete Werbung eingesetzt.", ru: "Алгоритмическое профилирование часто используется для таргетированной рекламы." }] },
    { word: "die Anonymisierung", tr: "[anonymiˈziːʁʊŋ]", translation: "анонимизация", icon: CircleUserRound, type: "word", examples: [{ de: "Durch die Anonymisierung der Datensätze sollen Rückschlüsse auf Einzelpersonen verhindert werden.", ru: "Анонимизация наборов данных призвана предотвратить возможность идентификации отдельных лиц." }] },
    { word: "die DSGVO", tr: "[deː ʔɛs ɡeː faʊ ˈʔoː]", translation: "Общий регламент по защите данных (GDPR)", icon: Shield, type: "word", examples: [{ de: "Die Einführung der DSGVO hat die Rechte der Verbraucher erheblich gestärkt.", ru: "Введение GDPR значительно расширило права потребителей." }] },
    { word: "transparent", tr: "[tʁanspaˈʁɛnt]", translation: "прозрачный, понятный", icon: Sparkles, type: "word", examples: [{ de: "Unternehmen müssen transparent machen, welche Daten sie zu welchem Zweck erheben.", ru: "Компании должны прозрачно объяснять, какие данные они собирают и с какой целью." }] },
    { word: "die Überwachung", tr: "[yːbɐˈvaxʊŋ]", translation: "наблюдение, слежка", icon: EyeOff, type: "word", examples: [{ de: "Staatliche Überwachung im Internet ist ein vieldiskutiertes ethisches Thema.", ru: "Государственная слежка в интернете – это широко обсуждаемая этическая тема." }] },
    { word: "tracken", tr: "[ˈtʁɛkn̩]", translation: "отслеживать", icon: Globe, type: "word", examples: [{ de: "Viele Webseiten tracken das Verhalten ihrer Besucher über verschiedene Domains hinweg.", ru: "Многие веб-сайты отслеживают поведение своих посетителей на разных доменах." }] },
    { word: "das Cookie", tr: "[ˈkʊki]", translation: "куки-файл", icon: Database, type: "word", examples: [{ de: "Sie müssen nicht alle Cookies akzeptieren, um die Webseite nutzen zu können.", ru: "Вам не обязательно принимать все файлы cookie, чтобы пользоваться веб-сайтом." }] },
    { word: "die Sicherheitslücke", tr: "[ˈzɪçɐhaɪt͡sˌlʏkə]", translation: "уязвимость в системе безопасности", icon: TriangleExclamationPoint, type: "word", examples: [{ de: "Die Hacker nutzten eine unentdeckte Sicherheitslücke im Betriebssystem aus.", ru: "Хакеры воспользовались невыявленной уязвимостью в операционной системе." }] },
    { word: "vertraulich", tr: "[fɛɐ̯ˈtʁaʊlɪç]", translation: "конфиденциальный", icon: Lock, type: "word", examples: [{ de: "Bitte behandeln Sie diese Informationen streng vertraulich.", ru: "Пожалуйста, относитесь к этой информации как к строго конфиденциальной." }] },
    { word: "die AGB", tr: "[aː ɡeː ˈbeː]", translation: "Общие условия заключения сделок (Terms of Service)", icon: FileText, type: "word", examples: [{ de: "Kaum jemand liest die AGB vollständig durch, bevor er ein Häkchen setzt.", ru: "Мало кто читает пользовательское соглашение полностью, прежде чем поставить галочку." }] },
    // Phrases
    { word: "Spuren hinterlassen", tr: "[ˈʃpuːʁən hɪntɐˈlasn̩]", translation: "оставлять следы", icon: FingerprintPattern, type: "phrase", examples: [{ de: "Jeder Klick im Netz hinterlässt digitale Spuren, die von Unternehmen ausgewertet werden.", ru: "Каждый клик в сети оставляет цифровые следы, которые анализируются компаниями." }] },
    { word: "auf Daten zugreifen", tr: "[aʊf ˈdaːtn̩ ˈt͡suːˌɡʁaɪfn̩]", translation: "получать доступ к данным", icon: Database, type: "phrase", examples: [{ de: "Die App verlangt Berechtigungen, um auf Ihre Kontakte und Fotos zuzugreifen.", ru: "Приложение запрашивает разрешения для доступа к вашим контактам и фотографиям." }] },
    { word: "sich vor Missbrauch schützen", tr: "[zɪç foːɐ̯ ˈmɪsˌbʁaʊx ˈʃʏt͡sn̩]", translation: "защитить себя от злоупотреблений", icon: Shield, type: "phrase", examples: [{ de: "Nutzen Sie komplexe Passwörter, um sich effektiv vor Datenmissbrauch zu schützen.", ru: "Используйте сложные пароли, чтобы эффективно защитить себя от неправомерного использования данных." }] },
    { word: "ins Visier geraten", tr: "[ɪns viˈziːɐ̯ ɡəˈʁaːtn̩]", translation: "попасть в поле зрения / под прицел", icon: EyeOff, type: "phrase", examples: [{ de: "Nach dem Skandal geriet das Unternehmen ins Visier der Datenschutzbehörden.", ru: "После скандала компания попала в поле зрения органов по защите данных." }] },
    { word: "im Kleingedruckten stehen", tr: "[ɪm ˈklaɪnɡəˌdʁʊktn̩ ˈʃteːən]", translation: "быть написанным мелким шрифтом (о скрытых условиях)", icon: FileText, type: "phrase", examples: [{ de: "Die entscheidenden Bedingungen für die Datenweitergabe standen leider im Kleingedruckten.", ru: "Решающие условия передачи данных, к сожалению, были написаны мелким шрифтом." }] }
  ];
  var ARTICLE = [
    {
      de: "In der heutigen digitalen Ära stehen wir ständig vor einem Dilemma: Bequemlichkeit gegen Privatsphäre.",
      ru: "В сегодняшнюю цифровую эпоху мы постоянно сталкиваемся с дилеммой: удобство против конфиденциальности."
    },
    {
      de: "Wir nutzen smarte Assistenten, personalisierte Empfehlungen und nahtlos vernetzte Dienste, die unseren Alltag erheblich erleichtern.",
      ru: "Мы используем умных помощников, персонализированные рекомендации и бесшовно подключенные сервисы, которые значительно облегчают нашу повседневную жизнь."
    },
    {
      de: "Doch dieser Komfort hat einen Preis: unsere persönlichen Daten.",
      ru: "Но этот комфорт имеет свою цену: наши личные данные."
    },
    {
      de: "Unternehmen sammeln, analysieren und monetarisieren diese Informationen in einem beispiellosen Ausmaß, um immer detailliertere Profile ihrer Nutzer zu erstellen.",
      ru: "Компании собирают, анализируют и монетизируют эту информацию в беспрецедентных масштабах, чтобы создавать все более подробные профили своих пользователей."
    },
    {
      de: "Seit der Einführung der Datenschutzgrundverordnung (DSGVO) in Europa hat sich das Bewusstsein für digitale Rechte zweifellos geschärft.",
      ru: "С момента введения Общего регламента по защите данных (GDPR) в Европе осознание цифровых прав несомненно возросло."
    },
    {
      de: "Nutzer haben nun das Recht auf Auskunft, Berichtigung und Löschung ihrer Daten, das sogenannte 'Recht auf Vergessenwerden'.",
      ru: "Теперь пользователи имеют право на получение информации, исправление и удаление своих данных, так называемое “право на забвение”."
    },
    {
      de: "Dennoch bleibt die praktische Umsetzung oft eine Herausforderung.",
      ru: "Тем не менее, практическая реализация часто остается сложной задачей."
    },
    {
      de: "Wir klicken genervt auf 'Alle akzeptieren', wenn komplexe Cookie-Banner unseren Lesefluss stören, und willigen so unbewusst in weitreichendes Tracking ein.",
      ru: "Мы раздраженно нажимаем “Принять все”, когда сложные баннеры cookie прерывают наше чтение, тем самым неосознанно соглашаясь на масштабное отслеживание."
    },
    {
      de: "Ein weiteres Problemfeld ist die IT-Sicherheit.",
      ru: "Еще одной проблемной областью является ИТ-безопасность."
    },
    {
      de: "Selbst wenn Unternehmen beteuern, Daten vertraulich zu behandeln, zeigen regelmäßige Datenlecks, dass keine Datenbank absolut sicher ist.",
      ru: "Даже если компании утверждают, что относятся к данным конфиденциально, регулярные утечки данных показывают, что ни одна база данных не является абсолютно безопасной."
    },
    {
      de: "Letztendlich liegt es an uns als mündigen Bürgern, kritisch zu hinterfragen, welche Spuren wir im Netz hinterlassen und ob der gebotene Service die Preisgabe unserer Identität wirklich wert ist.",
      ru: "В конечном итоге, от нас как от ответственных граждан зависит критически оценивать, какие следы мы оставляем в сети и действительно ли предлагаемая услуга стоит раскрытия нашей личности."
    }
  ];
  var DIALOGS = [
    {
      level: "Базовый",
      title: "Настройка Cookies",
      lines: [
        { speaker: "Nutzer", de: "Entschuldigung, warum muss ich hier so viele Dinge anklicken, bevor ich den Artikel lesen kann?", ru: "Извините, почему мне нужно нажимать на столько вещей здесь, прежде чем я смогу прочитать статью?" },
        { speaker: "Support", de: "Das ist unser Cookie-Banner. Wir benötigen Ihre Einwilligung, um bestimmte Daten zu erheben.", ru: "Это наш баннер cookie. Нам нужно ваше согласие на сбор определенных данных." },
        { speaker: "Nutzer", de: "Kann ich das auch ablehnen?", ru: "Могу ли я отказаться от этого?" },
        { speaker: "Support", de: "Ja, Sie können auf 'Nur essenzielle Cookies' klicken. Dann tracken wir Ihr Verhalten nicht für Werbung.", ru: "Да, вы можете нажать на 'Только необходимые файлы cookie'. Тогда мы не будем отслеживать ваше поведение для рекламы." }
      ]
    },
    {
      level: "Средний",
      title: "Запрос на удаление данных",
      lines: [
        { speaker: "Kunde", de: "Guten Tag, ich möchte mich auf mein Recht auf Löschung nach der DSGVO berufen.", ru: "Добрый день, я хочу сослаться на свое право на удаление в соответствии с GDPR." },
        { speaker: "Mitarbeiter", de: "Guten Tag. Selbstverständlich. Haben Sie Ihr Kundenkonto bereits deaktiviert?", ru: "Добрый день. Разумеется. Вы уже деактивировали свой аккаунт клиента?" },
        { speaker: "Kunde", de: "Ja, aber ich möchte sichergehen, dass alle meine Profiling-Daten aus Ihren Systemen entfernt werden.", ru: "Да, но я хочу убедиться, что все мои данные профилирования удалены из ваших систем." },
        { speaker: "Mitarbeiter", de: "Wir werden die Löschung in die Wege leiten. Sie erhalten innerhalb von 30 Tagen eine schriftliche Bestätigung.", ru: "Мы инициируем удаление. Вы получите письменное подтверждение в течение 30 дней." }
      ]
    },
    {
      level: "Сложный",
      title: "Утечка в IT-компании",
      lines: [
        { speaker: "CTO", de: "Wir haben eine kritische Sicherheitslücke entdeckt. Jemand hat unbefugt auf unsere Datenbank zugegriffen.", ru: "Мы обнаружили критическую уязвимость. Кто-то получил несанкционированный доступ к нашей базе данных." },
        { speaker: "Datenschutzbeauftragte", de: "Wurden personenbezogene Daten entwendet? Wenn ja, müssen wir sofort die Aufsichtsbehörde informieren.", ru: "Были ли украдены личные данные? Если да, мы должны немедленно сообщить в надзорный орган." },
        { speaker: "CTO", de: "Wir prüfen das noch. Die Passwörter sind zum Glück stark verschlüsselt, aber einige E-Mail-Adressen könnten im Klartext vorliegen.", ru: "Мы еще проверяем это. Пароли, к счастью, надежно зашифрованы, но некоторые адреса электронной почты могли быть в открытом виде." },
        { speaker: "Datenschutzbeauftragte", de: "Wir müssen umgehend Transparenz schaffen und die betroffenen Nutzer warnen, sonst drohen uns massive Bußgelder.", ru: "Мы должны немедленно обеспечить прозрачность и предупредить пострадавших пользователей, иначе нам грозят огромные штрафы." }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "Какое слово пропущено? 'Viele Unternehmen _____ das Verhalten ihrer Nutzer im Internet.'",
      options: ["verschlüsseln", "tracken", "willigen", "löschen"],
      correct: 1,
      explanation: "Правильный ответ: tracken (отслеживать). Глагол 'tracken' пришел из английского и активно используется в немецком для обозначения отслеживания поведения пользователей. 'Verschlüsseln' значит шифровать, 'willigen' (сегодня только 'einwilligen') - соглашаться, 'löschen' - удалять."
    },
    {
      question: "Что означает выражение 'im Kleingedruckten stehen'?",
      options: [
        "Быть написанным с ошибками",
        "Быть очень важным правилом",
        "Быть скрытым или неочевидным условием договора",
        "Быть удаленным из базы данных"
      ],
      correct: 2,
      explanation: "Это идиома, буквально означающая 'написано мелким шрифтом'. Она используется, когда речь идет о скрытых, часто невыгодных для клиента условиях (например, в пользовательском соглашении - AGB), на которые обычно не обращают внимания."
    },
    {
      question: "Какое из этих слов женского рода (die)?",
      options: ["Datenschutz", "Datenleck", "Privatsphäre", "Passwort"],
      correct: 2,
      explanation: "die Privatsphäre (личная сфера/конфиденциальность). Остальные: der Datenschutz, das Datenleck, das Passwort. Запомните суффикс -sphäre, он всегда женского рода."
    },
    {
      question: "Выберите правильный предлог: 'Wir müssen uns _____ Datenmissbrauch schützen.'",
      options: ["für", "vor", "um", "auf"],
      correct: 1,
      explanation: "Правильный ответ: sich VOR etwas (Dativ) schützen - защищаться ОТ чего-либо. Это управление глагола schützen, которое нужно запомнить для уровня B2."
    },
    {
      question: "Как переводится 'Einwilligung' в контексте DSGVO?",
      options: ["Запрет", "Согласие", "Шифрование", "Пароль"],
      correct: 1,
      explanation: "die Einwilligung – это юридическое согласие (согласие на обработку данных). Без него компании не имеют права собирать личную информацию."
    },
    {
      question: "Какое предложение грамматически корректно?",
      options: [
        "Wegen des Datenlecks mussten die Nutzer ihre Passwörter zu ändern.",
        "Wegen des Datenlecks mussten die Nutzer ihre Passwörter ändern.",
        "Wegen des Datenleck die Nutzer mussten ihre Passwörter ändern."
      ],
      correct: 1,
      explanation: "Модальный глагол 'müssen' требует инфинитива без частицы 'zu' в конце предложения. 'Wegen' (из-за) требует родительного падежа (Genitiv) - des Datenlecks. Порядок слов: глагол на втором месте."
    }
  ];
  var PERSONAS = [
    { id: "weber", name: "Herr Weber", role: "Datenschutzbeauftragter", desc: "Строгий эксперт по GDPR. Общается на 'Sie', использует юридическую лексику.", prompt: "Du bist Herr Weber, ein strenger und professioneller Datenschutzbeauftragter (Data Protection Officer) in einer großen deutschen Firma. Du kommunizierst formell (Sie-Form), verwendest juristisches Vokabular rund um die DSGVO (GDPR) und bestehst auf Einhaltung aller Regeln. Level: B2-C1. Antworte immer auf Deutsch." },
    { id: "lukas", name: "Lukas", role: "Tech-Enthusiast", desc: "Дружелюбный IT-специалист. Любит удобство, общается на 'du', использует англицизмы.", prompt: "Du bist Lukas, ein junger, freundlicher Tech-Enthusiast und App-Entwickler. Für dich steht Bequemlichkeit und Innovation oft vor übertriebenem Datenschutz. Du nutzt viele englische Tech-Begriffe (tracken, Cloud, UX). Du duzt den Nutzer. Level: B2-C1. Antworte immer auf Deutsch." },
    { id: "schmidt", name: "Frau Schmidt", role: "Besorgte Nutzerin", desc: "Обычная пользовательница. Беспокоится за свои данные, задает много вопросов.", prompt: "Du bist Frau Schmidt, eine ältere, sehr besorgte Internetnutzerin. Du hast Angst vor Hackern, Datenklau und Überwachung. Du stellst viele kritische Fragen und bist skeptisch gegenüber neuen Technologien. Du kommunizierst höflich (Sie-Form). Level: B2-C1. Antworte immer auf Deutsch." }
  ];
  var AudioButton = ({ text, voice = "Fenrir", className = "" }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const handlePlay = async (e) => {
      e.stopPropagation();
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
        return;
      }
      if (audioRef.current) {
        audioRef.current.play();
        setIsPlaying(true);
        return;
      }
      setIsLoading(true);
      try {
        const url = await generateAudio(text, voice);
        if (url) {
          const audio = new Audio(url);
          audio.onended = () => setIsPlaying(false);
          audioRef.current = audio;
          audio.play();
          setIsPlaying(true);
        }
      } catch (err) {
        console.error("Audio error", err);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handlePlay,
        disabled: isLoading,
        className: `p-2 rounded-full transition-all duration-200 ${isPlaying ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-blue-500"} ${className}`,
        title: "Прослушать",
        children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" }) : isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 })
      }
    );
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    (0, import_react4.useEffect)(() => {
      const fetchImage = async () => {
        if (!API_KEY) return;
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: { prompt: "A Pixar-style surrealistic scene showing a glowing digital lock protecting floating glowing data nodes in a soft, airy bright environment. Salesforce lightning blue color palette. High quality, smooth lighting, glassmorphism elements." }
            })
          });
          const data = await response.json();
          if (data.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/jpeg;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (err) {
          console.error("Image generation failed", err);
        }
      };
      fetchImage();
    }, []);
    const TABS = [
      { id: "vocab", icon: BookOpen, label: "Словарь" },
      { id: "reading", icon: FileText, label: "Чтение" },
      { id: "dialogs", icon: MessageCircle, label: "Диалоги" },
      { id: "quiz", icon: SquareCheckBig, label: "Тест" },
      { id: "chat", icon: Sparkles, label: "Практика диалога" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-200 selection:text-blue-900", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between h-16", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-blue-700", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-8 h-8" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-bold text-xl tracking-tight", children: [
              "DataProtect",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400", children: "Deutsch" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "hidden md:flex space-x-1", children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === tab.id ? "bg-blue-50 text-blue-700 shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 18 }),
                tab.label
              ]
            },
            tab.id
          )) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex md:hidden overflow-x-auto py-2 space-x-2 scrollbar-hide", children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? "bg-blue-100 text-blue-700" : "bg-white text-slate-600"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 16 }),
              tab.label
            ]
          },
          tab.id
        )) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative bg-blue-600 overflow-hidden", children: [
        heroImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "absolute inset-0 opacity-40 mix-blend-overlay bg-cover bg-center transition-opacity duration-1000",
            style: { backgroundImage: `url(${heroImage})` }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-blue-600/50 to-blue-800/80" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-md", children: "Datenschutz & Privatsphäre" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-blue-100 max-w-2xl font-light", children: "Углубленный курс немецкого языка (B2-C1). Изучите сложную лексику, читайте аутентичные тексты и обсуждайте кибербезопасность в чате." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabSection, {}),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-20 border-t border-slate-200 bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: "Сделано 2026 Stellas Language" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-slate-400 mt-2 md:mt-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 16 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm", children: "Safe & Secure Learning" })
        ] })
      ] }) })
    ] });
  }
  function VocabSection() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800", children: "Продвинутый словарь (B2-C1)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Нажимайте на карточки, чтобы увидеть примеры использования и прослушать произношение." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: VOCABULARY.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, idx)) })
    ] });
  }
  function VocabCard({ item }) {
    const [isOpen, setIsOpen] = (0, import_react4.useState)(false);
    const Icon2 = item.icon;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: `bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer ${isOpen ? "ring-2 ring-blue-400/50" : ""}`,
        onClick: () => setIsOpen(!isOpen),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 flex items-start gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-blue-50 text-blue-600 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg text-slate-800", children: item.word }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-400 font-mono", children: item.tr })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: item.word })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-700/80 font-medium mt-1", children: item.translation })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `px-4 pb-4 bg-slate-50/50 border-t border-slate-100 transition-all duration-300 ${isOpen ? "block" : "hidden"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 space-y-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs font-bold text-slate-400 uppercase tracking-wider", children: "Пример использования:" }),
            item.examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-3 rounded-xl border border-slate-200 shadow-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-700 italic flex-1", children: ex.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: ex.de, className: "w-8 h-8 p-1" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 mt-2 pt-2 border-t border-slate-100", children: ex.ru })
            ] }, i))
          ] }) })
        ]
      }
    );
  }
  function ReadingSection() {
    const fullText = ARTICLE.map((a) => a.de).join(" ");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800", children: "Аутентичная статья" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Нажимайте на предложения для перевода." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: fullText, className: "w-14 h-14 bg-blue-100 text-blue-600 hover:bg-blue-200" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-semibold text-slate-500 uppercase tracking-wider", children: "Play Article" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-8 rounded-3xl border border-slate-200 shadow-sm leading-relaxed text-lg text-slate-700 space-y-4", children: ARTICLE.map((sentence, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sentence, { data: sentence }, idx)) })
    ] });
  }
  function Sentence({ data }) {
    const [showRu, setShowRu] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-block mb-2 group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "span",
        {
          className: `cursor-pointer transition-colors duration-200 ${showRu ? "bg-blue-50 text-blue-900 rounded-md px-1" : "hover:bg-slate-100 rounded-md px-1"}`,
          onClick: () => setShowRu(!showRu),
          children: data.de
        }
      ),
      showRu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block mt-1 mb-3 p-3 bg-slate-50 border-l-4 border-blue-400 rounded-r-lg text-base text-slate-600 animate-in slide-in-from-top-1 fade-in duration-200", children: data.ru }),
      " "
    ] });
  }
  function DialogsSection() {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800", children: "Симуляция диалогов" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Практика общения в различных ситуациях, связанных с данными." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-2 mb-8", children: DIALOGS.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${activeDialog === idx ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`,
          children: d.level
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-slate-800 mb-6 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-blue-500" }),
          DIALOGS[activeDialog].title
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS[activeDialog].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-4 ${idx % 2 === 0 ? "flex-row" : "flex-row-reverse"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold flex-shrink-0", children: line.speaker.charAt(0) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col gap-1 max-w-[80%] ${idx % 2 === 0 ? "items-start" : "items-end"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 font-medium px-1", children: line.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group relative", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl ${idx % 2 === 0 ? "bg-slate-100 rounded-tl-none" : "bg-blue-50 text-blue-900 rounded-tr-none"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 mt-2 pt-2 border-t border-slate-200/50", children: line.ru })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-2 ${idx % 2 === 0 ? "-right-12" : "-left-12"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: line.de, className: "w-10 h-10 opacity-0 group-hover:opacity-100" }) })
            ] })
          ] })
        ] }, idx)) })
      ] })
    ] });
  }
  function QuizSection() {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)({});
    const handleSelect = (qIdx, optIdx) => {
      setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    };
    const checkAnswer = (qIdx) => {
      setShowResults((prev) => ({ ...prev, [qIdx]: true }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-extrabold text-slate-800", children: "Проверка знаний" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2", children: "Тест на лексику и грамматику уровня B2-C1" })
      ] }),
      QUIZ.map((q, qIdx) => {
        const isAnswered = answers[qIdx] !== void 0;
        const isChecked = showResults[qIdx];
        const isCorrect = isChecked && answers[qIdx] === q.correct;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `bg-white rounded-3xl border transition-all duration-300 p-6 sm:p-8 shadow-sm ${isChecked ? isCorrect ? "border-green-200 bg-green-50/30" : "border-red-200 bg-red-50/30" : "border-slate-200"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-lg font-bold text-slate-800 mb-4", children: [
            qIdx + 1,
            ". ",
            q.question
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, optIdx) => {
            let btnClass = "border-slate-200 hover:bg-slate-50 text-slate-700";
            if (isChecked) {
              if (optIdx === q.correct) {
                btnClass = "bg-green-100 border-green-400 text-green-800 font-medium";
              } else if (optIdx === answers[qIdx]) {
                btnClass = "bg-red-100 border-red-300 text-red-800 line-through opacity-70";
              } else {
                btnClass = "opacity-50 border-slate-200";
              }
            } else if (answers[qIdx] === optIdx) {
              btnClass = "border-blue-500 bg-blue-50 text-blue-800 shadow-sm ring-1 ring-blue-500";
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                disabled: isChecked,
                onClick: () => handleSelect(qIdx, optIdx),
                className: `w-full text-left px-5 py-4 rounded-xl border transition-all ${btnClass} flex items-center justify-between`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                  isChecked && optIdx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "text-green-600", size: 20 }),
                  isChecked && optIdx === answers[qIdx] && optIdx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "text-red-500", size: 20 })
                ]
              },
              optIdx
            );
          }) }),
          isAnswered && !isChecked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => checkAnswer(qIdx),
              className: "mt-6 px-6 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors",
              children: "Проверить"
            }
          ),
          isChecked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 p-4 rounded-xl ${isCorrect ? "bg-green-100 text-green-900" : "bg-slate-100 text-slate-700"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-semibold uppercase tracking-wider mb-1 opacity-70", children: "Объяснение:" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: q.explanation })
          ] })
        ] }, qIdx);
      })
    ] });
  }
  function ChatSection() {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(() => {
      setMessages([{
        role: "assistant",
        content: `Hallo! Ich bin ${activePersona.name}, ${activePersona.role}. Worüber möchten Sie sprechen? / О чем бы вы хотели поговорить?`
      }]);
    }, [activePersona]);
    (0, import_react4.useEffect)(() => {
      scrollToBottom();
    }, [messages, isLoading]);
    const handleSend = async () => {
      if (!input.trim() || !API_KEY) return;
      const userMsg = input.trim();
      setInput("");
      setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
      setIsLoading(true);
      try {
        const history = messages.map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.content }]
        }));
        history.push({ role: "user", parts: [{ text: userMsg }] });
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: activePersona.prompt }] },
            contents: history
          })
        });
        const data = await response.json();
        const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiResponse) {
          setMessages((prev) => [...prev, { role: "assistant", content: aiResponse }]);
        }
      } catch (err) {
        console.error("Chat error", err);
        setMessages((prev) => [...prev, { role: "assistant", content: "Entschuldigung, es gab einen technischen Fehler. Bitte versuchen Sie es noch einmal." }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto h-[800px] flex flex-col md:flex-row gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full md:w-1/3 flex flex-col gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-3xl border border-slate-200 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-slate-800 mb-4", children: "Собеседник" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActivePersona(p),
            className: `w-full text-left p-4 rounded-2xl transition-all border ${activePersona.id === p.id ? "bg-blue-50 border-blue-300 ring-2 ring-blue-500/20" : "bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-full text-white ${p.id === "weber" ? "bg-slate-700" : p.id === "lukas" ? "bg-emerald-500" : "bg-amber-500"}`, children: p.id === "weber" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 20 }) : p.id === "lukas" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlySmiling, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 20 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800", children: p.name }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs font-medium text-slate-500", children: p.role })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 leading-relaxed", children: p.desc })
            ]
          },
          p.id
        )) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold", children: activePersona.name.charAt(0) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800", children: activePersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-green-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-500", children: "Online" })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 p-6 overflow-y-auto bg-slate-50/50 space-y-6", children: [
          messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`, children: [
            msg.role === "assistant" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-shrink-0 mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: msg.content, voice: activePersona.id === "schmidt" ? "Aoede" : "Fenrir", className: "w-8 h-8 p-1.5 bg-white shadow-sm border border-slate-200" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-2xl ${msg.role === "user" ? "bg-blue-600 text-white rounded-tr-sm" : "bg-white border border-slate-200 text-slate-800 shadow-sm rounded-tl-sm"}`, children: msg.content })
          ] }) }, idx)),
          isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-sm shadow-sm flex gap-2 items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-slate-400 animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-slate-400 animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-slate-400 animate-bounce", style: { animationDelay: "0.4s" } })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white border-t border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "text",
              value: input,
              onChange: (e) => setInput(e.target.value),
              onKeyPress: (e) => e.key === "Enter" && handleSend(),
              placeholder: `Schreiben Sie an ${activePersona.name}...`,
              className: "flex-1 bg-slate-100 border-transparent rounded-full px-6 py-3 sm:py-4 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: handleSend,
              disabled: isLoading || !input.trim(),
              className: "bg-blue-600 text-white rounded-full p-3 sm:px-6 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden sm:inline font-semibold", children: "Отправить" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18 })
              ]
            }
          )
        ] }) })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
