/* renting-a-flat */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData2 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData2.node;
  var ChevronRight = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData3 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData3.node;
  var CircleCheck = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var FileText = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/house.mjs
  var __iconData5 = {
    name: "house",
    size: 24,
    node: [
      ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
      [
        "path",
        {
          d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
          key: "r6nss1"
        }
      ]
    ],
    aliases: ["home"]
  };
  __iconData5.node;
  var House = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData6 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData6.node;
  var LoaderCircle = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var MapPin = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var MessageCircle = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var Play = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/puzzle.mjs
  var __iconData10 = {
    name: "puzzle",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",
          key: "w46dr5"
        }
      ]
    ]
  };
  __iconData10.node;
  var Puzzle = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Volume2 = createLucideIcon(__iconData11);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var apiKey = "local";
  var VOICE_NAME = "Kore";
  var VOCABULARY = [
    { de: "die Wohnung", ru: "apartment", emoji: "🏠" },
    { de: "die Miete", ru: "rent", emoji: "💶" },
    { de: "die Kaltmiete", ru: "rent without utilities", emoji: "❄️" },
    { de: "die Warmmiete", ru: "rent including utilities", emoji: "🔥" },
    { de: "die Nebenkosten", ru: "utilities", emoji: "📊" },
    { de: "die Kaution", ru: "deposit", emoji: "🔒" },
    { de: "der Mietvertrag", ru: "lease", emoji: "📝" },
    { de: "der Vermieter", ru: "landlord", emoji: "👨‍💼" },
    { de: "der Mieter", ru: "tenant", emoji: "👤" },
    { de: "die Besichtigung", ru: "viewing (of an apartment)", emoji: "👀" },
    { de: "möbliert", ru: "furnished", emoji: "🛋️" },
    { de: "das Erdgeschoss", ru: "ground floor (in the US: first floor)", emoji: "🏢" },
    { de: "der Aufzug", ru: "elevator", emoji: "🛗" },
    { de: "der Balkon", ru: "balcony", emoji: "🌅" },
    { de: "die Einbauküche", ru: "fitted kitchen", emoji: "🍳" },
    { de: "das Viertel", ru: "neighborhood", emoji: "📍" },
    { de: "die Anzeige", ru: "ad", emoji: "📢" },
    { de: "einziehen", ru: "to move in", emoji: "📦" },
    { de: "ausziehen", ru: "to move out", emoji: "🚚" },
    { de: "der Schlüssel", ru: "key", emoji: "🔑" }
  ];
  var PHRASES = [
    { de: "Ich suche eine Dreizimmerwohnung.", ru: "I'm looking for a three-room apartment." },
    { de: "Wie hoch ist die Warmmiete?", ru: "How much is the rent including utilities?" },
    { de: "Ist die Kaution verhandelbar?", ru: "Is the deposit negotiable?" },
    { de: "Wann kann ich die Wohnung besichtigen?", ru: "When can I see the apartment?" },
    { de: "Die Wohnung liegt in einem ruhigen Viertel.", ru: "The apartment is in a quiet neighborhood." },
    { de: "Gibt es einen Parkplatz?", ru: "Is there a parking space?" },
    { de: "Sind Haustiere erlaubt?", ru: "Are pets allowed?" },
    { de: "Die Einbauküche ist im Preis enthalten.", ru: "The fitted kitchen is included in the price." },
    { de: "Ab wann ist die Wohnung frei?", ru: "From when is the apartment available?" },
    { de: "Ich habe Interesse an der Wohnung.", ru: "I'm interested in the apartment." },
    { de: "Welche Unterlagen benötigen Sie?", ru: " Which documents do you need?" },
    { de: "Hier ist meine Schufa-Auskunft.", ru: "Here's my credit report (Schufa)." },
    { de: "Der Mietvertrag ist unbefristet.", ru: "The lease is open-ended." },
    { de: "Wie viele Quadratmeter hat die Wohnung?", ru: "How many square meters does the apartment have?" },
    { de: "Die Wohnung hat einen schönen Ausblick.", ru: "The apartment has a beautiful view." },
    { de: "Muss ich die Wohnung renovieren?", ru: "Do I have to renovate the apartment?" },
    { de: "Die Nachbarn sind sehr nett.", ru: "The neighbors are very nice." },
    { de: "Ich möchte den Vertrag unterschreiben.", ru: "I'd like to sign the contract." },
    { de: "Wann bekomme ich die Schlüssel?", ru: "When do I get the keys?" },
    { de: "Viel Glück im neuen Zuhause!", ru: "Good luck in your new home!" }
  ];
  var DIALOGUES = [
    {
      title: "Am Telefon (On the phone)",
      steps: [
        { role: "Interessent", text: "Guten Tag, ich rufe wegen der Anzeige für die Wohnung an.", translation: "Hello, I'm calling about the ad for the apartment." },
        { role: "Vermieter", text: "Guten Tag. Ja, die Wohnung ist noch frei.", translation: "Hello. Yes, the apartment is still available." },
        { role: "Interessent", text: "Kann ich einen Termin zur Besichtigung vereinbaren?", translation: "Can I make an appointment for a viewing?" },
        { role: "Vermieter", text: "Gerne. Passt es Ihnen am Mittwoch um 18 Uhr?", translation: "Of course. Does Wednesday at 6 p.m. work for you?" }
      ]
    },
    {
      title: "Bei der Besichtigung (At the viewing)",
      steps: [
        { role: "Vermieter", text: "Das ist das Wohnzimmer. Es ist sehr hell.", translation: "This is the living room. It's very bright." },
        { role: "Interessent", text: "Ja, der Ausblick ist toll. Sind die Nebenkosten inklusive?", translation: "Yes, the view is great. Are utilities included?" },
        { role: "Vermieter", text: "Nein, Strom und Heizung zahlt man extra.", translation: "No, you pay extra for electricity and heating." },
        { role: "Interessent", text: "Wie hoch ist die Kaution?", translation: "How much is the deposit?" },
        { role: "Vermieter", text: "Drei Kaltmieten.", translation: "Three months' rent (without utilities)." }
      ]
    },
    {
      title: "Die Zusage (The yes)",
      steps: [
        { role: "Vermieter", text: "Wir haben uns für Sie entschieden.", translation: "We've decided on you (as our tenant)." },
        { role: "Mieter", text: "Das freut mich sehr! Wann können wir den Mietvertrag unterschreiben?", translation: "I'm so happy! When can we sign the lease?" },
        { role: "Vermieter", text: "Kommen Sie morgen in mein Büro. Bringen Sie Ihren Ausweis mit.", translation: "Come to my office tomorrow. Bring your ID with you." }
      ]
    }
  ];
  var QUIZ = [
    { q: "What's the deposit for an apartment called?", a: ["Die Miete", "Die Kaution", "Das Rezept"], correct: 1 },
    { q: "What is “Kaltmiete”?", a: ["Rent in winter", "Rent without utilities", "Payment for heating"], correct: 1 },
    { q: "How do you ask: “Are pets allowed?”", a: ["Sind Haustiere erlaubt?", "Haben Sie Hunde?", "Wo ist die Katze?"], correct: 0 },
    { q: "Who is “der Vermieter”?", a: ["The neighbor", "The tenant", "The landlord"], correct: 2 },
    { q: "What should you do before you sign the contract?", a: ["Die Besichtigung", "Ausziehen", "Schlafen"], correct: 0 },
    { q: "How do you say “a bright apartment”?", a: ["Eine dunkle Wohnung", "Eine helle Wohnung", "Eine teure Wohnung"], correct: 1 }
  ];
  var CHALLENGE = [
    { sentence: "Die Wohnung hat einen Balkon", scrambled: ["einen", "Wohnung", "Balkon", "Die", "hat"] },
    { sentence: "Ich möchte den Mietvertrag unterschreiben", scrambled: ["unterschreiben", "den", "Ich", "Mietvertrag", "möchte"] }
  ];
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.length * 2);
    const view = new DataView(buffer);
    const writeString = (offset2, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset2 + i, string.charCodeAt(i));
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
    let offset = 44;
    for (let i = 0; i < pcmData.length; i++, offset += 2) {
      view.setInt16(offset, pcmData[i], true);
    }
    return new Blob([buffer], { type: "audio/wav" });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("words");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [loadingHero, setLoadingHero] = (0, import_react4.useState)(false);
    const [playingAudio, setPlayingAudio] = (0, import_react4.useState)(null);
    const [quizStep, setQuizStep] = (0, import_react4.useState)(0);
    const [quizScore, setQuizScore] = (0, import_react4.useState)(0);
    const [quizFinished, setQuizFinished] = (0, import_react4.useState)(false);
    const [challengeStep, setChallengeStep] = (0, import_react4.useState)(0);
    const [challengeWords, setChallengeWords] = (0, import_react4.useState)([]);
    const [userWords, setUserWords] = (0, import_react4.useState)([]);
    const playTTS = async (text) => {
      if (playingAudio) return;
      setPlayingAudio(text);
      const fetchTTS = async (retryCount = 0) => {
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: `Say clearly: ${text}` }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_NAME } } }
              },
              model: "gemini-2.5-flash-preview-tts"
            })
          });
          if (!response.ok) throw new Error("TTS Request failed");
          const result = await response.json();
          const base64Audio = result.candidates[0].content.parts[0].inlineData.data;
          const binaryString = atob(base64Audio);
          const pcmData = new Int16Array(binaryString.length / 2);
          for (let i = 0; i < pcmData.length; i++) {
            pcmData[i] = binaryString.charCodeAt(i * 2) | binaryString.charCodeAt(i * 2 + 1) << 8;
          }
          const wavBlob = pcmToWav(pcmData, 24e3);
          const audioUrl = URL.createObjectURL(wavBlob);
          const audio = new Audio(audioUrl);
          audio.onended = () => {
            setPlayingAudio(null);
            URL.revokeObjectURL(audioUrl);
          };
          audio.play();
        } catch (error) {
          if (retryCount < 5) {
            const delay = Math.pow(2, retryCount) * 1e3;
            setTimeout(() => fetchTTS(retryCount + 1), delay);
          } else {
            setPlayingAudio(null);
          }
        }
      };
      fetchTTS();
    };
    const generateHero = (0, import_react4.useCallback)(async () => {
      setLoadingHero(true);
      try {
        const prompt = "A cozy modern European apartment with a balcony, warm sunset light through large windows, Pixar Surrealism style, friendly atmosphere, high detail, 3D render, soft colors";
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ instances: { prompt }, parameters: { sampleCount: 1 } })
        });
        const result = await response.json();
        if (result.predictions && result.predictions[0]) {
          setHeroImage(`data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`);
        }
      } catch (e) {
        console.error("Hero generation failed", e);
      } finally {
        setLoadingHero(false);
      }
    }, []);
    (0, import_react4.useEffect)(() => {
      generateHero();
    }, [generateHero]);
    (0, import_react4.useEffect)(() => {
      if (activeTab === "challenge" && CHALLENGE[challengeStep]) {
        setChallengeWords([...CHALLENGE[challengeStep].scrambled]);
        setUserWords([]);
      }
    }, [activeTab, challengeStep]);
    const handleWordClick = (word, index) => {
      setUserWords([...userWords, word]);
      setChallengeWords(challengeWords.filter((_, i) => i !== index));
    };
    const resetChallenge = () => {
      setChallengeWords([...CHALLENGE[challengeStep].scrambled]);
      setUserWords([]);
    };
    const checkChallenge = () => {
      const result = userWords.join(" ");
      if (result === CHALLENGE[challengeStep].sentence) {
        if (challengeStep < CHALLENGE.length - 1) {
          setChallengeStep((s) => s + 1);
        } else {
          setActiveTab("test");
        }
      } else {
        resetChallenge();
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans selection:bg-blue-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto px-6 h-16 flex items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 font-bold text-xl tracking-tight", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-600 p-1.5 rounded-lg text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { size: 20 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stellas Deutsch" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "hidden lg:flex items-center gap-6", children: [
          { id: "words", label: "Words", icon: BookOpen },
          { id: "phrases", label: "Phrases", icon: FileText },
          { id: "dialogs", label: "Dialogues", icon: MessageCircle },
          { id: "mix", label: "Mix", icon: MapPin },
          { id: "test", label: "Quiz", icon: CircleCheck },
          { id: "challenge", label: "Challenge", icon: Puzzle }
        ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-300 ${activeTab === tab.id ? "bg-blue-50 text-blue-600" : "hover:bg-gray-100 text-gray-500"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 18 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium", children: tab.label })
            ]
          },
          tab.id
        )) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-6xl mx-auto px-6 py-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "mb-12 relative overflow-hidden rounded-[32px] bg-white shadow-sm border border-gray-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 md:p-12 md:w-1/2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4", children: "Lesson 15: Housing" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-5xl font-bold mb-6 leading-tight", children: [
              "Wohnung mieten: ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600", children: "Renting an apartment" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 text-lg mb-8 leading-relaxed", children: "Let's work out how to find the perfect place in Germany, understand the ad and get through the viewing." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => setActiveTab("words"),
                className: "bg-[#1D1D1F] text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform active:scale-95 flex items-center gap-2",
                children: [
                  "Start learning ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:w-1/2 w-full h-80 md:h-[450px] bg-gray-50 flex items-center justify-center relative", children: loadingHero ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin text-blue-600", size: 40 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-400 text-sm", children: "Loading…" })
          ] }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Hero", className: "w-full h-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-gray-300 flex flex-col items-center gap-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { size: 64 }) }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "transition-all duration-500", children: [
          activeTab === "words" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: VOCABULARY.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-[24px] shadow-sm border border-gray-100 hover:shadow-md transition-shadow group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-4xl mb-4", children: item.emoji }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-1 text-xs text-blue-500 font-bold uppercase tracking-widest", children: "Deutsch" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors", children: item.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-gray-400 text-sm mb-4", children: item.ru }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => playTTS(item.de),
                className: `w-full flex items-center justify-center gap-2 py-2 rounded-xl transition-all ${playingAudio === item.de ? "bg-blue-600 text-white shadow-lg" : "bg-gray-50 text-gray-600 hover:bg-blue-50"}`,
                children: [
                  playingAudio === item.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin", size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold uppercase", children: "Hören" })
                ]
              }
            )
          ] }, idx)) }),
          activeTab === "phrases" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 border-b border-gray-100 bg-gray-50/50", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Der Prozess (The process)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 text-sm", children: "Phrases from finding the ad to getting the keys." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "divide-y divide-gray-100", children: PHRASES.map((phrase, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 items-start", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold mt-1", children: idx + 1 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-semibold group-hover:text-blue-600 transition-colors", children: phrase.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: phrase.ru })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => playTTS(phrase.de),
                  className: `p-3 rounded-full transition-all ${playingAudio === phrase.de ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500 hover:bg-blue-50 hover:text-blue-600"}`,
                  children: playingAudio === phrase.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin", size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 20, fill: "currentColor" })
                }
              )
            ] }, idx)) })
          ] }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: DIALOGUES.map((dialogue, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-8 shadow-sm border border-gray-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold mb-8 flex items-center gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 24 }) }),
              dialogue.title
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: dialogue.steps.map((step, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${step.role.includes("Interessent") || step.role === "Mieter" ? "items-end" : "items-start"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold uppercase text-gray-400 mb-1 px-2", children: step.role }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "div",
                {
                  className: `max-w-[85%] p-4 rounded-2xl cursor-pointer transition-all hover:scale-[1.01] ${step.role.includes("Interessent") || step.role === "Mieter" ? "bg-blue-600 text-white rounded-tr-none" : "bg-gray-100 text-[#1D1D1F] rounded-tl-none"}`,
                  onClick: () => playTTS(step.text),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg mb-1", children: step.text }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${step.role.includes("Interessent") || step.role === "Mieter" ? "text-blue-100" : "text-gray-400"}`, children: step.translation })
                  ]
                }
              )
            ] }, sIdx)) })
          ] }, dIdx)) }),
          activeTab === "mix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-8 md:p-12 shadow-sm border border-gray-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-8", children: "Ein neues Leben" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "p-6 bg-blue-50/30 rounded-2xl border-l-4 border-blue-600", children: [
                "I've been living in Berlin for a month now, and I urgently need ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "die Wohnung" }),
                ". Yesterday I saw an interesting ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "die Anzeige" }),
                " online: a bright studio in the center. I called right away and said: ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: '"Ich möchte die Wohnung besichtigen"' }),
                ". The voice on the phone told me it was on ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "das Erdgeschoss" }),
                ", but facing a quiet courtyard."
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "p-6 bg-green-50/30 rounded-2xl border-l-4 border-green-600", children: [
                "At the viewing ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "der Vermieter" }),
                " showed me around: there was a great ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "die Einbauküche" }),
                " and even a small ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "der Balkon" }),
                ". I asked: ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: '"Wie hoch ist die Kaution?"' }),
                ". It turned out I'd have to pay three times ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "die Kaltmiete" }),
                ". That's a lot, but the neighborhood is worth it."
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "p-6 bg-orange-50/30 rounded-2xl border-l-4 border-orange-600", children: [
                "Tomorrow we're signing ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "der Mietvertrag" }),
                ". I have to bring all my documents to prove that I'm a good ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "der Mieter" }),
                ". If everything goes well, in a week I'll get ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "der Schlüssel" }),
                " and can finally ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "einziehen" }),
                ". I wish myself ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "viel Glück" }),
                "!"
              ] })
            ] })
          ] }),
          activeTab === "test" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto bg-white rounded-[32px] p-8 shadow-sm border border-gray-100", children: !quizFinished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold", children: "Wohnung-Check" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-blue-600 font-bold", children: [
                quizStep + 1,
                " / ",
                QUIZ.length
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-full bg-gray-100 rounded-full mb-8 overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                className: "h-full bg-blue-600 transition-all duration-500",
                style: { width: `${quizStep / QUIZ.length * 100}%` }
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-2xl font-bold mb-8", children: QUIZ[quizStep].q }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: QUIZ[quizStep].a.map((option, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => {
                  if (idx === QUIZ[quizStep].correct) setQuizScore((s) => s + 1);
                  if (quizStep < QUIZ.length - 1) {
                    setQuizStep((s) => s + 1);
                  } else {
                    setQuizFinished(true);
                  }
                },
                className: "w-full text-left p-5 rounded-2xl border-2 border-gray-100 hover:border-blue-600 hover:bg-blue-50 transition-all font-medium",
                children: option
              },
              idx
            )) })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center py-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 40 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-2", children: "Excellent!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-500 mb-8", children: [
              "You're ready to go apartment hunting. Score: ",
              quizScore,
              " of ",
              QUIZ.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => {
                  setQuizStep(0);
                  setQuizScore(0);
                  setQuizFinished(false);
                },
                className: "bg-blue-600 text-white px-8 py-4 rounded-full font-bold shadow-lg",
                children: "Try again"
              }
            )
          ] }) }),
          activeTab === "challenge" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto bg-white rounded-[32px] p-8 shadow-sm border border-gray-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold mb-2", children: "Sentence Builder" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Put the phrase together correctly" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-[120px] bg-gray-50 rounded-2xl p-6 border-2 border-dashed border-gray-200 mb-8 flex flex-wrap gap-3 items-center justify-center", children: userWords.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-600 text-white px-4 py-2 rounded-xl font-bold shadow-sm animate-in zoom-in duration-300", children: word }, i)) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 justify-center mb-12", children: challengeWords.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => handleWordClick(word, i),
                className: "bg-white border-2 border-gray-100 px-5 py-3 rounded-xl font-medium hover:border-blue-600 transition-all",
                children: word
              },
              i
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: resetChallenge, className: "flex-1 py-4 rounded-2xl bg-gray-100 font-bold text-gray-500", children: "Reset" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: checkChallenge, className: "flex-[2] py-4 rounded-2xl bg-blue-600 text-white font-bold", disabled: userWords.length === 0, children: "Check" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-20 py-12 bg-white border-t border-gray-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-6xl mx-auto px-6 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 text-sm", children: "© 2025 Stellas Deutsch. Lesson “Renting an apartment”." }) }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
