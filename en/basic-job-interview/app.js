/* basic-job-interview */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/award.mjs
  var __iconData2 = {
    name: "award",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
          key: "1yiouv"
        }
      ],
      ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
    ]
  };
  __iconData2.node;
  var Award = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData5 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData5.node;
  var CircleCheck = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData6 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData6.node;
  var CircleX = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData7 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData7.node;
  var Info = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var MessageSquare = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mic-vocal.mjs
  var __iconData9 = {
    name: "mic-vocal",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12",
          key: "80a601"
        }
      ],
      [
        "path",
        {
          d: "M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2s-2.775-3.369-1.5-4.5",
          key: "1oao5f"
        }
      ],
      ["circle", { cx: "16", cy: "7", r: "5", key: "d08jfb" }]
    ],
    aliases: ["mic-2"]
  };
  __iconData9.node;
  var MicVocal = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Volume2 = createLucideIcon(__iconData10);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var VOICE_NAME = "Kore";
  var VOCABULARY = [
    { de: "das Vorstellungsgespräch", ru: "job interview", tr: "FOR-shtel-oongs-guh-shpraykh" },
    { de: "der Lebenslauf", ru: "résumé", tr: "LAY-bens-lowf" },
    { de: "die Erfahrung", ru: "experience", tr: "air-FAH-roong" },
    { de: "die Ausbildung", ru: "education", tr: "OWS-bil-doong" },
    { de: "die Stärken", ru: "strengths", tr: "SHTAIR-ken" },
    { de: "die Schwächen", ru: "weaknesses", tr: "SHVEKH-en" },
    { de: "der Arbeitgeber", ru: "employer", tr: "AR-beyet-gay-bah" },
    { de: "die Abteilung", ru: "department", tr: "ahp-TEYE-loong" },
    { de: "die Gehaltsvorstellung", ru: "salary expectations", tr: "guh-HAHLTS-for-shtel-oong" },
    { de: "belastbar", ru: "resilient", tr: "buh-LAHST-bar" },
    { de: "teamfähig", ru: "able to work in a team", tr: "TEEM-fay-ikh" },
    { de: "pünktlich", ru: "punctual", tr: "PÜNKT-likh" },
    { de: "verantwortungsbewusst", ru: "responsible", tr: "fair-AHNT-vor-toongs-buh-voost" },
    { de: "die Herausforderung", ru: "challenge", tr: "hair-OWS-for-duh-roong" },
    { de: "die Kenntnisse", ru: "knowledge / skills", tr: "KENT-nis-uh" },
    { de: "der Bereich", ru: "area / field", tr: "buh-REYEKH" },
    { de: "das Anschreiben", ru: "cover letter", tr: "AHN-shreye-ben" },
    { de: "die Einarbeitung", ru: "training period / onboarding", tr: "EYEN-ar-beye-toong" },
    { de: "die Gleitzeit", ru: "flexible hours", tr: "GLEYET-tseyet" },
    { de: "die Überstunden", ru: "overtime", tr: "Ü-bah-shtoon-den" }
  ];
  var PHRASES = [
    { de: "Darf ich mich vorstellen?", ru: "May I introduce myself?", tr: "darf ikh mikh FOR-shtel-en" },
    { de: "Ich verfüge über mehrjährige Erfahrung.", ru: "I have many years of experience.", tr: "ikh fair-FÜ-guh Ü-bah MAIR-yay-ri-guh air-FAH-roong" },
    { de: "Ich bin bereit, Neues zu lernen.", ru: "I'm ready to learn new things.", tr: "ikh bin buh-REYET, NOY-es tsoo LAIR-nen" },
    { de: "Warum haben Sie sich bei uns beworben?", ru: "Why did you apply to our company?", tr: "vah-ROOM HAH-ben zee zikh beye oons buh-VOR-ben" },
    { de: "Ich interessiere mich für diese Stelle.", ru: "I'm interested in this position.", tr: "ikh in-tuh-res-EE-ruh mikh für DEE-zuh SHTEL-uh" },
    { de: "Was sind Ihre Gehaltsvorstellungen?", ru: "What are your salary expectations?", tr: "vahs zint EE-ruh guh-HAHLTS-for-shtel-oong-en" },
    { de: "Haben Sie noch Fragen an uns?", ru: "Do you have any more questions for us?", tr: "HAH-ben zee nokh FRAH-gen ahn oons" },
    { de: "Vielen Dank für die Einladung.", ru: "Thank you very much for the invitation.", tr: "FEE-len dahnk für dee EYEN-lah-doong" },
    { de: "Ich freue mich auf die Zusammenarbeit.", ru: "I look forward to working with you.", tr: "ikh FROY-uh mikh owf dee tsoo-ZAHM-en-ar-beyet" },
    { de: "Wann kann ich anfangen?", ru: "When can I start?", tr: "vahn kahn ikh AHN-fahng-en" },
    { de: "Meine Muttersprache ist Russisch.", ru: "My native language is Russian.", tr: "MEYE-nuh MOOT-ah-shprah-khuh ist ROOS-ish" },
    { de: "Ich spreche fließend Deutsch.", ru: "I speak fluent German.", tr: "ikh SHPREKH-uh FLEE-sent doytsh" },
    { de: "Ich kann Probleme eigenständig lösen.", ru: "I can solve problems on my own.", tr: "ikh kahn proh-BLAY-muh EYE-gen-shten-dikh LÖ-zen" },
    { de: "Ich arbeite gerne im Team.", ru: "I like working in a team.", tr: "ikh AR-beye-tuh GAIR-nuh im teem" },
    { de: "Ich bin sehr zuverlässig.", ru: "I'm a very reliable person.", tr: "ikh bin zair TSOO-fair-les-ikh" }
  ];
  var SPRACHMIX = [
    { text: "Today is a big day for Max. He has a ", de: "Vorstellungsgespräch", ru: "job interview" },
    { text: " at a large IT company. He has carefully prepared his ", de: "Lebenslauf", ru: "résumé" },
    { text: " and printed out ", de: "das Anschreiben", ru: "cover letter" },
    { text: ". Max is very nervous, because this is his big ", de: "Herausforderung", ru: "challenge / goal" },
    { text: ".\n\n" },
    { text: "At the office he said to the receptionist: “", de: "Darf ich mich vorstellen?", ru: "May I introduce myself?" },
    { text: " My name is Max.” He was shown into a room, where he met ", de: "der Arbeitgeber", ru: "employer" },
    { text: ". The first question was about his ", de: "Erfahrung", ru: "experience" },
    { text: " in software development. Max answered that he is very ", de: "belastbar", ru: "resilient" },
    { text: " and always ", de: "pünktlich", ru: "punctual" },
    { text: ".\n\n" },
    { text: "Then they discussed ", de: "die Kenntnisse", ru: "his skills" },
    { text: " in different technologies. Max stressed that he is ", de: "teamfähig", ru: "a team player" },
    { text: " and values ", de: "die Einarbeitung", ru: "the onboarding period" },
    { text: " on new projects. He was also asked about ", de: "die Gehaltsvorstellung", ru: "his salary expectations" },
    { text: ". Max named a figure, keeping in mind that the company offers ", de: "die Gleitzeit", ru: "flexible hours" },
    { text: ".\n\n" },
    { text: "At the end of the interview Max said: “", de: "Vielen Dank für die Einladung", ru: "Thank you for the invitation" },
    { text: ".” He hopes this is the start of a new ", de: "Zusammenarbeit", ru: "collaboration" },
    { text: ". Now all he can do is wait for a call from the ", de: "Personalabteilung", ru: "HR department" },
    { text: ". It was a great experience!" }
  ];
  var DIALOGS = [
    {
      title: "Getting acquainted",
      difficulty: "Einfach",
      lines: [
        { s: "Interviewer", de: "Guten Tag! Bitte nehmen Sie Platz.", ru: "Good morning! Please have a seat." },
        { s: "Bewerber", de: "Guten Tag! Vielen Dank für die Einladung.", ru: "Good morning! Thank you very much for the invitation." },
        { s: "Interviewer", de: "Erzählen Sie etwas über sich.", ru: "Tell me something about yourself." },
        { s: "Bewerber", de: "Ich heiße Max und ich bin Softwareentwickler.", ru: "My name is Max, and I'm a software developer." }
      ]
    },
    {
      title: "Experience and skills",
      difficulty: "Mittel",
      lines: [
        { s: "Interviewer", de: "Was sind Ihre größten Stärken?", ru: "What are your greatest strengths?" },
        { s: "Bewerber", de: "Ich bin sehr verantwortungsbewusst und lerne schnell.", ru: "I'm very responsible and I learn fast." },
        { s: "Interviewer", de: "Haben Sie Erfahrung mit React?", ru: "Do you have experience with React?" },
        { s: "Bewerber", de: "Ja, ich habe drei Jahre in diesem Bereich gearbeitet.", ru: "Yes, I've worked in this field for three years." }
      ]
    },
    {
      title: "Sorting out the details (hours and salary)",
      difficulty: "Schwer",
      lines: [
        { s: "Interviewer", de: "Wir suchen jemanden für 40 Stunden pro Woche. Ist das möglich?", ru: "We're looking for someone for 40 hours a week. Is that possible?" },
        { s: "Bewerber", de: "Ja, aber ich brauche Gleitzeit wegen meiner Familie.", ru: "Yes, but I need flexible hours because of my family." },
        { s: "Interviewer", de: "Das können wir arrangieren. Was ist Ihr Wunschgehalt?", ru: "We can arrange that. What salary do you have in mind?" },
        { s: "Bewerber", de: "Ich stelle mir 5000 Euro brutto vor.", ru: "I'm thinking of 5,000 euros before taxes." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      q: "What's the right way to say “I'm applying for this job”?",
      options: [
        "Ich bewerbe mich um diese Stelle.",
        "Ich arbeite diese Stelle.",
        "Ich mache diese Arbeit.",
        "Ich habe eine Stelle."
      ],
      correct: 0,
      explanation: "The verb “sich bewerben” takes the preposition “um” plus the accusative when you name the position."
    },
    {
      q: "What is “der Lebenslauf”?",
      options: ["A contract", "A résumé", "A salary", "A vacation"],
      correct: 1,
      explanation: "Lebenslauf (literally “the course of life”) is the standard German word for a résumé or CV."
    },
    {
      q: "Pick the opposite of “die Stärken” (strengths):",
      options: ["die Vorteile", "die Kenntnisse", "die Schwächen", "die Hobbys"],
      correct: 2,
      explanation: "Die Schwächen (weaknesses) is the direct opposite of die Stärken."
    },
    {
      q: "What does “Ich bin belastbar” mean?",
      options: ["I'm lazy", "I handle stress well", "I'm rich", "I'm fast"],
      correct: 1,
      explanation: "Belastbar comes from “belasten” (to put a load on something). It means you can handle a heavy workload."
    },
    {
      q: "Which ending does the adjective take: “Ich habe langjährig___ Erfahrung”?",
      options: ["-en", "-e", "-er", "-es"],
      correct: 1,
      explanation: "The noun “Erfahrung” is feminine (die). In the accusative without an article, the ending is -e."
    },
    {
      q: "What is HR asking: “Was sind Ihre Gehaltsvorstellungen?”",
      options: [
        "Your hobby?",
        "Your education?",
        "Your salary expectations?",
        "Your address?"
      ],
      correct: 2,
      explanation: "Gehalt is salary, Vorstellung is an idea. Together: the pay you have in mind."
    }
  ];
  var fetchWithRetry = async (url, options, retries = 5, backoff = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (err) {
      if (retries > 0) {
        await new Promise((r) => setTimeout(r, backoff));
        return fetchWithRetry(url, options, retries - 1, backoff * 2);
      }
      throw err;
    }
  };
  var pcmToWav = (pcmData, sampleRate) => {
    const buffer = new ArrayBuffer(44 + pcmData.length * 2);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, 32 + pcmData.length * 2, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, pcmData.length * 2, true);
    for (let i = 0; i < pcmData.length; i++) {
      view.setInt16(44 + i * 2, pcmData[i], true);
    }
    return new Blob([buffer], { type: "audio/wav" });
  };
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [loadingAudio, setLoadingAudio] = (0, import_react4.useState)(false);
    const [quizIndex, setQuizIndex] = (0, import_react4.useState)(0);
    const [quizScore, setQuizScore] = (0, import_react4.useState)(0);
    const [quizFeedback, setQuizFeedback] = (0, import_react4.useState)(null);
    const [shuffledExercise, setShuffledExercise] = (0, import_react4.useState)([]);
    const [userAnswer, setUserAnswer] = (0, import_react4.useState)([]);
    const speak = async (text) => {
      if (loadingAudio) return;
      setLoadingAudio(true);
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_NAME } }
            }
          },
          model: "gemini-2.5-flash-preview-tts"
        };
        const result = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const audioData = result.candidates[0].content.parts[0].inlineData.data;
        const mimeType = result.candidates[0].content.parts[0].inlineData.mimeType;
        const sampleRate = parseInt(mimeType.split("rate=")[1]) || 24e3;
        const binaryString = window.atob(audioData);
        const len = binaryString.length;
        const bytes = new Int16Array(len / 2);
        for (let i = 0; i < len; i += 2) {
          bytes[i / 2] = binaryString.charCodeAt(i + 1) << 8 | binaryString.charCodeAt(i);
        }
        const wavBlob = pcmToWav(bytes, sampleRate);
        const audioUrl = URL.createObjectURL(wavBlob);
        const audio = new Audio(audioUrl);
        audio.play();
      } catch (error) {
        console.error("TTS Error:", error);
      } finally {
        setLoadingAudio(false);
      }
    };
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
          const payload = {
            instances: [{ prompt: "A friendly corporate office interview scene, Pixar Surrealism style, bright soft lighting, volumetric clouds, cute stylized characters, emotional and warm, professional yet magical atmosphere" }],
            parameters: { sampleCount: 1 }
          };
          const result = await fetchWithRetry(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          setHeroImage(`data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`);
        } catch (err) {
          setHeroImage("img/cf72772c36.webp");
        }
      };
      generateHero();
    }, []);
    (0, import_react4.useEffect)(() => {
      const sentence = "Ich möchte gerne in Ihrem Team arbeiten";
      const words = sentence.split(" ").sort(() => Math.random() - 0.5);
      setShuffledExercise(words);
      setUserAnswer([]);
    }, []);
    const handleWordClick = (word, index) => {
      setUserAnswer([...userAnswer, word]);
      setShuffledExercise(shuffledExercise.filter((_, i) => i !== index));
    };
    const resetExercise = () => {
      const sentence = "Ich möchte gerne in Ihrem Team arbeiten";
      setShuffledExercise(sentence.split(" ").sort(() => Math.random() - 0.5));
      setUserAnswer([]);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans selection:bg-blue-100 pb-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative h-[400px] overflow-hidden", children: [
        heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Hero", className: "w-full h-full object-cover animate-in fade-in duration-1000" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-slate-200 animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent flex flex-col justify-end p-8 md:p-16", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto w-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block", children: "B1 Deutsch" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-5xl md:text-6xl font-bold tracking-tight mb-4", children: "Das Vorstellungsgespräch" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-gray-600 max-w-2xl", children: "Your perfect job interview in German. Learn the words, listen to the story, and practice the dialogs." })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200 py-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto px-4 flex gap-2 md:gap-4 overflow-x-auto no-scrollbar", children: [
        { id: "vocabulary", label: "Vocabulary", icon: BookOpen },
        { id: "sprachmix", label: "Story", icon: BrainCircuit },
        { id: "dialogs", label: "Dialogs", icon: MessageSquare },
        { id: "quiz", label: "Quiz", icon: Award },
        { id: "extra", label: "Wow!", icon: MicVocal }
      ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 whitespace-nowrap ${activeTab === tab.id ? "bg-black text-white shadow-lg scale-105" : "bg-gray-100 hover:bg-gray-200"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 18 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: tab.label })
          ]
        },
        tab.id
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-4xl mx-auto px-4 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "col-span-full mb-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-2", children: "Key vocabulary" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500", children: "Tap a word to hear the correct pronunciation." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg mb-4 text-blue-600", children: "Nouns and adjectives" }),
            VOCABULARY.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                onClick: () => speak(item.de),
                className: "bg-white p-4 rounded-[24px] shadow-sm hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-blue-200 group flex justify-between items-center",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-lg", children: item.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "text-gray-400 group-hover:text-blue-500" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-blue-500 text-sm font-mono mt-1", children: [
                    "[",
                    item.tr,
                    "]"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-gray-600 mt-1", children: item.ru })
                ] })
              },
              i
            ))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg mb-4 text-emerald-600", children: "Ready-made phrases" }),
            PHRASES.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                onClick: () => speak(item.de),
                className: "bg-emerald-50/50 p-4 rounded-[24px] shadow-sm hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-emerald-200 group",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-gray-800", children: item.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "text-gray-400 group-hover:text-emerald-500" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-emerald-700 text-xs font-mono mt-1 italic", children: [
                    "[",
                    item.tr,
                    "]"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-gray-600 text-sm mt-1", children: item.ru })
                ]
              },
              i
            ))
          ] })
        ] }),
        activeTab === "sprachmix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 md:p-12 rounded-[32px] shadow-sm leading-relaxed border border-gray-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-8", children: "Max's story" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg text-gray-700 whitespace-pre-wrap", children: SPRACHMIX.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            item.text,
            item.de && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => speak(item.de),
                className: "inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-0.5 rounded-lg font-bold border border-blue-100 hover:bg-blue-600 hover:text-white transition-colors mx-1 group",
                children: [
                  item.de,
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "opacity-50 group-hover:opacity-100" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden group-hover:block absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-xs p-2 rounded whitespace-nowrap z-20", children: item.ru })
                ]
              }
            )
          ] }, i)) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-12 p-6 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-amber-500 shrink-0 mt-1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-amber-800 text-sm italic", children: "The “Sprachmix” method helps your brain switch to German step by step by placing German words in a familiar English text. Tap the blue words to hear them!" })
          ] })
        ] }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: DIALOGS.map((dialog, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-50 px-8 py-4 flex justify-between items-center border-b", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold", children: dialog.title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${dialog.difficulty === "Einfach" ? "bg-green-100 text-green-700" : dialog.difficulty === "Mittel" ? "bg-blue-100 text-blue-700" : "bg-red-100 text-red-700"}`, children: dialog.difficulty })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 space-y-6", children: dialog.lines.map((line, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${line.s === "Interviewer" ? "items-start" : "items-end"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-gray-400 mb-1 uppercase tracking-tighter", children: line.s === "Interviewer" ? "HR manager" : "Candidate" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                onClick: () => speak(line.de),
                className: `max-w-[85%] p-4 cursor-pointer hover:opacity-90 transition-opacity group relative ${line.s === "Interviewer" ? "bg-gray-100 rounded-2xl rounded-tl-none" : "bg-black text-white rounded-2xl rounded-tr-none"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium pr-6", children: line.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "absolute right-3 top-3 opacity-30 group-hover:opacity-100" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm mt-2 pt-2 border-t ${line.s === "Interviewer" ? "border-gray-300 text-gray-600" : "border-gray-700 text-gray-400"}`, children: line.ru })
                ]
              }
            )
          ] }, j)) })
        ] }, i)) }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-8 md:p-12 rounded-[32px] shadow-lg border border-gray-100 max-w-2xl mx-auto", children: quizIndex < QUIZ_QUESTIONS.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm font-bold text-blue-600 uppercase tracking-widest", children: [
              "Question ",
              quizIndex + 1,
              " / ",
              QUIZ_QUESTIONS.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1 w-32 bg-gray-100 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full bg-blue-600 transition-all duration-500", style: { width: `${(quizIndex + 1) / QUIZ_QUESTIONS.length * 100}%` } }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-8 leading-tight", children: QUIZ_QUESTIONS[quizIndex].q }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: QUIZ_QUESTIONS[quizIndex].options.map((opt, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              disabled: quizFeedback !== null,
              onClick: () => {
                const isCorrect = i === QUIZ_QUESTIONS[quizIndex].correct;
                if (isCorrect) setQuizScore(quizScore + 1);
                setQuizFeedback(isCorrect ? "correct" : "wrong");
              },
              className: `w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between group ${quizFeedback === null ? "border-gray-100 hover:border-blue-500 hover:bg-blue-50" : i === QUIZ_QUESTIONS[quizIndex].correct ? "border-green-500 bg-green-50" : quizFeedback === "wrong" && i !== QUIZ_QUESTIONS[quizIndex].correct ? "border-gray-100 opacity-50" : "border-gray-100"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-lg", children: opt }),
                quizFeedback !== null && i === QUIZ_QUESTIONS[quizIndex].correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500" })
              ]
            },
            i
          )) }),
          quizFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 animate-in fade-in zoom-in-95 duration-300", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-6 rounded-2xl mb-6 flex gap-4 ${quizFeedback === "correct" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`, children: [
              quizFeedback === "correct" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold mb-1", children: quizFeedback === "correct" ? "Correct!" : "Not quite..." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-90", children: QUIZ_QUESTIONS[quizIndex].explanation })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => {
                  setQuizIndex(quizIndex + 1);
                  setQuizFeedback(null);
                },
                className: "w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors",
                children: [
                  "Next ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 20 })
                ]
              }
            )
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center py-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 48 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-4xl font-bold mb-4", children: "Quiz finished!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-gray-500 mb-8", children: [
            "Your score: ",
            quizScore,
            " of ",
            QUIZ_QUESTIONS.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => {
                setQuizIndex(0);
                setQuizScore(0);
                setQuizFeedback(null);
              },
              className: "bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors",
              children: "Take it again"
            }
          )
        ] }) }),
        activeTab === "extra" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-gray-100 text-center relative overflow-hidden", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-8 opacity-5", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicVocal, { size: 120 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-black mb-4", children: "Success builder" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mb-12 max-w-md mx-auto italic", children: "“I would really like to work on your team”: build this sentence in German by putting the words in the right order." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-[100px] bg-gray-50 rounded-[32px] border-2 border-dashed border-gray-200 p-6 mb-8 flex flex-wrap gap-2 items-center justify-center", children: [
            userAnswer.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-400 font-medium", children: "Tap the words below..." }),
            userAnswer.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                className: "bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-blue-200 animate-in zoom-in duration-300",
                children: word
              },
              i
            ))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 justify-center mb-12", children: shuffledExercise.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleWordClick(word, i),
              className: "bg-white border-2 border-gray-100 hover:border-black px-6 py-3 rounded-2xl font-semibold transition-all hover:-translate-y-1 active:scale-95 shadow-sm",
              children: word
            },
            i
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 justify-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: resetExercise,
                className: "px-8 py-3 rounded-full font-bold text-gray-500 hover:bg-gray-100 transition-colors",
                children: "Reset"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => speak(userAnswer.join(" ")),
                disabled: userAnswer.length === 0,
                className: "bg-emerald-500 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-600 transition-all flex items-center gap-2 disabled:opacity-50",
                children: [
                  "Check & listen ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
                ]
              }
            )
          ] }),
          userAnswer.join(" ") === "Ich möchte gerne in Ihrem Team arbeiten" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-12 p-8 bg-emerald-50 rounded-3xl border border-emerald-100 animate-bounce", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-5xl mb-4 block", children: "🎉" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-2xl font-bold text-emerald-800", children: "Perfekt! That's the right answer!" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "mt-24 text-center pb-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-16 h-1 bg-gray-200 mx-auto mb-8 rounded-full" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 text-sm font-medium tracking-widest uppercase", children: "Made in 2025 by Stellas Deutsch" })
      ] }),
      loadingAudio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed bottom-8 right-8 bg-black text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl animate-in slide-in-from-right duration-300", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-4 bg-white animate-pulse" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-6 bg-white animate-pulse delay-75" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-3 bg-white animate-pulse delay-150" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-bold", children: "Playing audio..." })
      ] })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
