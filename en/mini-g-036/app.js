/* mini-g-036 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData.node;
  var ChevronRight = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData2 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData2.node;
  var Info = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData3 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData3.node;
  var RefreshCw = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trophy.mjs
  var __iconData4 = {
    name: "trophy",
    size: 24,
    node: [
      ["path", { d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", key: "pwuv1l" }],
      ["path", { d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", key: "1y54w1" }],
      ["path", { d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3", key: "e30mpu" }],
      ["path", { d: "M4 22h16", key: "57wxv0" }],
      ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }],
      ["path", { d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3", key: "i0yafy" }]
    ]
  };
  __iconData4.node;
  var Trophy = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var Volume2 = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Zap = createLucideIcon(__iconData6);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var GRAMMAR_DATA = {
    nominativ: {
      title: "Nominativ",
      color: "bg-[#FFDE00]",
      // Желтый
      description: "Nominative case (Who? What?)",
      genders: {
        male: {
          title: "Masculine (Der)",
          items: [
            { de: "der schöne Baum", ru: "the beautiful tree" },
            { de: "ein schöner Baum", ru: "a beautiful tree" },
            { de: "mein schöner Baum", ru: "my beautiful tree" },
            { de: "schöner Baum", ru: "beautiful tree (no article)" }
          ]
        },
        neutral: {
          title: "Neuter (Das)",
          items: [
            { de: "das große Fenster", ru: "the big window" },
            { de: "ein großes Fenster", ru: "a big window" },
            { de: "sein großes Fenster", ru: "his big window" },
            { de: "großes Fenster", ru: "big window (no article)" }
          ]
        },
        female: {
          title: "Feminine (Die)",
          items: [
            { de: "die helle Lampe", ru: "the bright lamp" },
            { de: "eine helle Lampe", ru: "a bright lamp" },
            { de: "deine helle Lampe", ru: "your bright lamp" },
            { de: "helle Lampe", ru: "bright lamp (no article)" }
          ]
        },
        plural: {
          title: "Plural (Die)",
          items: [
            { de: "die bunten Blumen", ru: "the colorful flowers" },
            { de: "unsere bunten Blumen", ru: "our colorful flowers" },
            { de: "bunte Blumen", ru: "colorful flowers (no article)" }
          ]
        }
      }
    },
    genitiv: {
      title: "Genitiv",
      color: "bg-[#FF9F1C]",
      // Оранжевый
      description: "Genitive case (Whose? Of what?)",
      genders: {
        male: {
          title: "Masculine (Des)",
          items: [
            { de: "des alten Mannes", ru: "of the old man" },
            { de: "eines alten Mannes", ru: "of an old man" },
            { de: "meines alten Mannes", ru: "of my old man" },
            { de: "alten Mannes", ru: "of old man (no article)" }
          ]
        },
        neutral: {
          title: "Neuter (Des)",
          items: [
            { de: "des neuen Autos", ru: "of the new car" },
            { de: "eines neuen Autos", ru: "of a new car" },
            { de: "seines neuen Autos", ru: "of his new car" },
            { de: "neuen Autos", ru: "of new car (no article)" }
          ]
        },
        female: {
          title: "Feminine (Der)",
          items: [
            { de: "der schönen Blume", ru: "of the beautiful flower" },
            { de: "einer schönen Blume", ru: "of a beautiful flower" },
            { de: "deiner schönen Blume", ru: "of your beautiful flower" },
            { de: "schöner Blume", ru: "of beautiful flower (no article)" }
          ]
        },
        plural: {
          title: "Plural (Der)",
          items: [
            { de: "der hohen Berge", ru: "of the high mountains" },
            { de: "unserer hohen Berge", ru: "of our high mountains" },
            { de: "hoher Berge", ru: "of high mountains (no article)" }
          ]
        }
      }
    },
    dativ: {
      title: "Dativ",
      color: "bg-[#2EC4B6]",
      // Тиффани/Циан
      description: "Dative case (To whom? Where?)",
      genders: {
        male: {
          title: "Masculine (Dem)",
          items: [
            { de: "dem kleinen Jungen", ru: "to the little boy" },
            { de: "einem kleinen Jungen", ru: "to a little boy" },
            { de: "meinem kleinen Jungen", ru: "to my little boy" },
            { de: "kleinem Jungen", ru: "to little boy (no article)" }
          ]
        },
        neutral: {
          title: "Neuter (Dem)",
          items: [
            { de: "dem roten Buch", ru: "to the red book" },
            { de: "einem roten Buch", ru: "to a red book" },
            { de: "seinem roten Buch", ru: "to his red book" },
            { de: "rotem Buch", ru: "to red book (no article)" }
          ]
        },
        female: {
          title: "Feminine (Der)",
          items: [
            { de: "der schnellen Katze", ru: "to the fast cat" },
            { de: "einer schnellen Katze", ru: "to a fast cat" },
            { de: "deiner schnellen Katze", ru: "to your fast cat" },
            { de: "schneller Katze", ru: "to fast cat (no article)" }
          ]
        },
        plural: {
          title: "Plural (Den ...n)",
          items: [
            { de: "den kleinen Kindern", ru: "to the little children" },
            { de: "unseren kleinen Kindern", ru: "to our little children" },
            { de: "kleinen Kindern", ru: "to little children (no article)" }
          ]
        }
      }
    },
    akkusativ: {
      title: "Akkusativ",
      color: "bg-[#FF006E]",
      // Розовый
      description: "Accusative case (Whom? What? Where to?)",
      genders: {
        male: {
          title: "Masculine (Den)",
          items: [
            { de: "den schnellen Hund", ru: "the fast dog" },
            { de: "einen schnellen Hund", ru: "a fast dog" },
            { de: "meinen schnellen Hund", ru: "my fast dog" },
            { de: "schnellen Hund", ru: "fast dog (no article)" }
          ]
        },
        neutral: {
          title: "Neuter (Das)",
          items: [
            { de: "das grüne Kleid", ru: "the green dress" },
            { de: "ein grünes Kleid", ru: "a green dress" },
            { de: "sein grünes Kleid", ru: "his green dress" },
            { de: "grünes Kleid", ru: "green dress (no article)" }
          ]
        },
        female: {
          title: "Feminine (Die)",
          items: [
            { de: "die große Tasche", ru: "the big bag" },
            { de: "eine große Tasche", ru: "a big bag" },
            { de: "deine große Tasche", ru: "your big bag" },
            { de: "große Tasche", ru: "big bag (no article)" }
          ]
        },
        plural: {
          title: "Plural (Die)",
          items: [
            { de: "die weißen Schuhe", ru: "the white shoes" },
            { de: "unsere weißen Schuhe", ru: "our white shoes" },
            { de: "weiße Schuhe", ru: "white shoes (no article)" }
          ]
        }
      }
    }
  };
  var BrutalButton = ({ children, onClick, active, color = "bg-white", extraClasses = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      onClick,
      className: `
      relative font-mono font-bold uppercase tracking-wider px-6 py-3
      border-4 border-black transition-all duration-100 ease-in-out
      ${active ? `${color} translate-x-[4px] translate-y-[4px] shadow-none` : `bg-white hover:bg-gray-100 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[8px] active:translate-y-[8px] active:shadow-none`}
      ${extraClasses}
    `,
      children
    }
  );
  var BrutalCard = ({ title, items, color }) => {
    const speak = (text) => {
      if ("speechSynthesis" in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "de-DE";
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `
      border-4 border-black p-4 h-full flex flex-col
      bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
      transition-transform hover:-translate-y-1
    `, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `border-b-4 border-black pb-2 mb-4 ${color} -mx-4 -mt-4 p-4`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-black text-xl font-mono uppercase truncate", children: title }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-grow space-y-3", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          onClick: () => speak(item.de),
          className: "group cursor-pointer hover:bg-gray-50 p-1 rounded-sm transition-colors relative",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-lg font-mono text-black leading-tight group-hover:text-blue-600 transition-colors", children: item.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ml-2 shrink-0 text-black" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-mono text-gray-500 mt-1 italic border-l-2 border-gray-300 pl-2", children: item.ru })
          ]
        },
        idx
      )) })
    ] });
  };
  var Quiz = () => {
    const [currentQuestion, setCurrentQuestion] = (0, import_react4.useState)(null);
    const [feedback, setFeedback] = (0, import_react4.useState)(null);
    const [score, setScore] = (0, import_react4.useState)(0);
    const generateQuestion = (0, import_react4.useCallback)(() => {
      const cases = Object.keys(GRAMMAR_DATA);
      const randomCaseKey = cases[Math.floor(Math.random() * cases.length)];
      const randomCase = GRAMMAR_DATA[randomCaseKey];
      const genders = Object.keys(randomCase.genders);
      const randomGenderKey = genders[Math.floor(Math.random() * genders.length)];
      const randomGender = randomCase.genders[randomGenderKey];
      const randomItem = randomGender.items[Math.floor(Math.random() * randomGender.items.length)];
      const words = randomItem.de.split(" ");
      if (words.length < 2) return generateQuestion();
      const correctAnswer = randomItem.de;
      const distractors = [
        correctAnswer.replace(/er\b/g, "en").replace(/es\b/g, "er"),
        correctAnswer.replace(/en\b/g, "em").replace(/e\b/g, "es"),
        correctAnswer.replace(/em\b/g, "es").replace(/er\b/g, "e")
      ].filter((d) => d !== correctAnswer).slice(0, 3);
      const options = [.../* @__PURE__ */ new Set([...distractors, correctAnswer])].sort(() => Math.random() - 0.5);
      setCurrentQuestion({
        caseTitle: randomCase.title,
        genderTitle: randomGender.title,
        ru: randomItem.ru,
        correct: correctAnswer,
        options
      });
      setFeedback(null);
    }, []);
    (0, import_react4.useEffect)(() => {
      generateQuestion();
    }, [generateQuestion]);
    const handleAnswer = (option) => {
      if (feedback) return;
      if (option === currentQuestion.correct) {
        setFeedback("correct");
        setScore((s) => s + 1);
      } else {
        setFeedback("wrong");
      }
    };
    if (!currentQuestion) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Loading..." });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto mt-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute -top-6 -right-6 bg-black text-white p-4 font-mono font-bold text-xl rotate-3", children: [
        "SCORE: ",
        score
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "font-mono text-xl mb-2 text-gray-500 uppercase tracking-widest", children: [
        currentQuestion.caseTitle,
        " • ",
        currentQuestion.genderTitle
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-black mb-8 border-b-4 border-black pb-4", children: currentQuestion.ru }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-4", children: currentQuestion.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => handleAnswer(opt),
          disabled: !!feedback,
          className: `
                w-full text-left p-4 border-2 border-black font-mono font-bold text-lg
                transition-all duration-200
                ${feedback === "correct" && opt === currentQuestion.correct ? "bg-[#39ff14] text-black scale-105" : feedback === "wrong" && opt === currentQuestion.correct ? "bg-[#39ff14] text-black" : feedback === "wrong" && opt !== currentQuestion.correct ? "opacity-50" : "hover:bg-black hover:text-white hover:shadow-[4px_4px_0px_0px_#999]"}
                ${feedback === "wrong" && opt !== currentQuestion.correct ? "bg-red-100" : "bg-white"}
              `,
          children: opt
        },
        idx
      )) }),
      feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-8 p-4 border-4 border-black font-black text-center text-xl uppercase animate-bounce
            ${feedback === "correct" ? "bg-[#39ff14]" : "bg-[#ff003c] text-white"}
          `, children: feedback === "correct" ? "Richtig! (Correct!)" : "Falsch! (Wrong!)" }),
      feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: generateQuestion,
          className: "w-full mt-4 bg-black text-white font-mono py-4 font-bold text-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2",
          children: [
            "Nächste Frage ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
          ]
        }
      )
    ] }) });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("nominativ");
    const [isMobile, setIsMobile] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 768);
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
    }, []);
    const renderContent = () => {
      if (activeTab === "exercise") {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiz, {});
      }
      const data = GRAMMAR_DATA[activeTab];
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `border-4 border-black p-6 ${data.color} shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl md:text-6xl font-black uppercase tracking-tighter mb-2", children: data.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-mono text-lg md:text-xl font-bold border-l-4 border-black pl-4", children: data.description })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 p-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrutalCard, { title: data.genders.male.title, items: data.genders.male.items, color: "bg-blue-200" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrutalCard, { title: data.genders.neutral.title, items: data.genders.neutral.items, color: "bg-green-200" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrutalCard, { title: data.genders.female.title, items: data.genders.female.items, color: "bg-red-200" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrutalCard, { title: data.genders.plural.title, items: data.genders.plural.items, color: "bg-purple-200" })
        ] })
      ] });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#f0f0f0] text-black font-sans selection:bg-black selection:text-white pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "bg-white border-b-4 border-black p-6 sticky top-0 z-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white p-2 font-black text-2xl rotate-3 transform", children: "DE" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-3xl md:text-4xl font-black tracking-tight uppercase", children: [
            "Deutsch",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[#ff003c]", children: "Hardcore" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { "data-cut": "1", className: "hidden md:flex items-center gap-2 border-2 border-black bg-[#ffff00] px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-1 hover:rotate-0 transition-transform cursor-pointer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "fill-black" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold font-mono text-xs uppercase leading-none", children: "Stellas courses" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-black text-sm leading-none", children: "Starts January 6" })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "data-cut": "1", className: "md:hidden bg-[#ffff00] border-b-4 border-black p-2 text-center font-bold text-sm", children: "⭐ Stellas - Starts January 6 ⭐" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-7xl mx-auto mt-8 px-4 overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 min-w-max pb-4", children: [
        Object.keys(GRAMMAR_DATA).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          BrutalButton,
          {
            onClick: () => setActiveTab(key),
            active: activeTab === key,
            color: GRAMMAR_DATA[key].color,
            children: key
          },
          key
        )),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[2px] bg-black mx-2 self-stretch" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          BrutalButton,
          {
            onClick: () => setActiveTab("exercise"),
            active: activeTab === "exercise",
            color: "bg-black text-white",
            extraClasses: activeTab === "exercise" ? "text-white" : "bg-white text-black hover:bg-black hover:text-white",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 18 }),
              " ÜBUNGEN"
            ] })
          }
        )
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-7xl mx-auto mt-4 px-4", children: renderContent() }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "max-w-7xl mx-auto mt-16 px-4 mb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "border-t-4 border-black pt-8 flex flex-col md:flex-row gap-6 text-gray-500 font-mono text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-black" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap a phrase to hear it" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "text-black" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Built to help you learn fast" })
        ] })
      ] }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
