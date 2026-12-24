/* buying-a-ticket */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData4 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData4.node;
  var Info = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData5 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData5.node;
  var Menu = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var MessageSquare = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/panels-top-left.mjs
  var __iconData7 = {
    name: "panels-top-left",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ["path", { d: "M3 9h18", key: "1pudct" }],
      ["path", { d: "M9 21V9", key: "1oto5p" }]
    ],
    aliases: ["layout"]
  };
  __iconData7.node;
  var PanelsTopLeft = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
  var __iconData8 = {
    name: "rotate-ccw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
    ]
  };
  __iconData8.node;
  var RotateCcw = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tram-front.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var TramFront = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData11 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData11.node;
  var X = createLucideIcon(__iconData11);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var VOICE_NAME = "Kore";
  var IMAGE_MODEL = "imagen-4.0-generate-001";
  var TTS_MODEL = "gemini-2.5-flash-preview-tts";
  var VOCABULARY = {
    words: [
      { de: "die Fahrkarte", tr: "dee FAR-kar-tuh", ru: "Ticket" },
      { de: "der Bahnhof", tr: "dair BAHN-hohf", ru: "Train station" },
      { de: "das Gleis", tr: "dahs gleyes", ru: "Track / platform" },
      { de: "der Fahrplan", tr: "dair FAR-plahn", ru: "Timetable" },
      { de: "die Ermäßigung", tr: "dee air-MAY-si-goong", ru: "Discount" },
      { de: "einfache Fahrt", tr: "EYEN-fah-khuh fart", ru: "One-way trip" },
      { de: "Hin- und Rückfahrt", tr: "hin oont RÜK-fart", ru: "Round trip" },
      { de: "der Zuschlag", tr: "dair TSOO-shlahk", ru: "Surcharge" },
      { de: "die Verbindung", tr: "dee fair-BIN-doong", ru: "Connection" },
      { de: "der Schalter", tr: "dair SHAHL-tah", ru: "Ticket window" },
      { de: "umsteigen", tr: "OOM-shteye-gen", ru: "To change trains" },
      { de: "aussteigen", tr: "OWS-shteye-gen", ru: "To get off" },
      { de: "einsteigen", tr: "EYEN-shteye-gen", ru: "To get on" },
      { de: "die Verspätung", tr: "dee fair-SHPAY-toong", ru: "Delay" },
      { de: "der Sitzplatz", tr: "dair ZITS-plahts", ru: "Seat" },
      { de: "reservieren", tr: "ray-zair-VEE-ren", ru: "To reserve" },
      { de: "gültig", tr: "GÜL-tikh", ru: "Valid" },
      { de: "entwerten", tr: "ent-VAIR-ten", ru: "To validate (a ticket)" },
      { de: "der Automat", tr: "dair ow-toh-MAHT", ru: "Machine" },
      { de: "pünktlich", tr: "PÜNKT-likh", ru: "On time" }
    ],
    phrases: [
      { de: "Ich möchte eine Fahrkarte nach Berlin kaufen.", tr: "ikh MÖKH-tuh EYE-nuh FAR-kar-tuh nahkh bair-LEEN KOW-fen", ru: "I'd like to buy a ticket to Berlin." },
      { de: "Gibt es eine Ermäßigung für Studenten?", tr: "geept es EYE-nuh air-MAY-si-goong für shtoo-DEN-ten", ru: "Is there a discount for students?" },
      { de: "Muss ich umsteigen?", tr: "moos ikh OOM-shteye-gen", ru: "Do I have to change trains?" },
      { de: "Von welchem Gleis fährt der Zug ab?", tr: "fon VEL-khem gleyes fairt dair tsook AHP", ru: "Which track does the train leave from?" },
      { de: "Einmal hin und zurück, bitte.", tr: "EYEN-mahl hin oont tsoo-RÜK, BIT-uh", ru: "One round-trip ticket, please." },
      { de: "Hat der Zug Verspätung?", tr: "haht dair tsook fair-SHPAY-toong", ru: "Is the train delayed?" },
      { de: "Wie lange dauert die Fahrt?", tr: "vee LAHNG-uh DOW-airt dee fart", ru: "How long does the trip take?" },
      { de: "Kann ich mit Karte bezahlen?", tr: "kahn ikh mit KAR-tuh buh-TSAH-len", ru: "Can I pay by card?" },
      { de: "Gute Reise!", tr: "GOO-tuh REYE-zuh", ru: "Have a good trip!" }
    ]
  };
  var STORY = [
    "Today I decided to go on a trip. First I went to {der Bahnhof} to buy a ticket.",
    "At the station I saw a big {der Fahrkartenautomat}. I chose {einfache Fahrt} to Munich.",
    "It turned out that my {der Zug} leaves {von Gleis vier}. I looked at {der Fahrplan} so I wouldn't be late.",
    "Luckily, my train came {pünktlich}. Now I'm looking for my {der Sitzplatz} and wishing everyone {Gute Reise}!"
  ];
  var DIALOGS = [
    {
      title: "Basic level: At the ticket window",
      messages: [
        { s: "Kunde", de: "Guten Tag! Eine Fahrkarte nach Hamburg, bitte.", ru: "Good morning! One ticket to Hamburg, please." },
        { s: "Beamter", de: "Einfach oder hin und zurück?", ru: "One-way or round trip?" },
        { s: "Kunde", de: "Nur einfach, bitte. Was kostet das?", ru: "Just one-way, please. How much is it?" },
        { s: "Beamter", de: "Das macht 45 Euro.", ru: "That's 45 euros." }
      ]
    },
    {
      title: "Intermediate level: Finding the platform",
      messages: [
        { s: "Reisender", de: "Entschuldigung, wo fährt der ICE nach Berlin ab?", ru: "Excuse me, where does the ICE to Berlin leave from?" },
        { s: "Info", de: "Der Zug fährt heute von Gleis 7 ab, nicht von Gleis 5.", ru: "Today the train leaves from track 7, not from track 5." },
        { s: "Reisender", de: "Hat er Verspätung?", ru: "Is it delayed?" },
        { s: "Info", de: "Nein, er ist pünktlich.", ru: "No, it's on time." }
      ]
    },
    {
      title: "Advanced level: Trouble with the machine",
      messages: [
        { s: "Kunde", de: "Hallo! Der Ticketautomat nimmt mein Geld nicht an.", ru: "Hello! The ticket machine won't take my money." },
        { s: "Personal", de: "Haben Sie es mit einer Kreditkarte versucht?", ru: "Have you tried a credit card?" },
        { s: "Kunde", de: "Ja, aber die Karte wird auch abgelehnt. Der Automat scheint kaputt zu sein.", ru: "Yes, but the card gets declined too. The machine seems to be broken." },
        { s: "Personal", de: "Kein Problem. Sie können das Ticket auch direkt bei mir am Schalter kaufen.", ru: "No problem. You can also buy the ticket directly from me at the window." }
      ]
    }
  ];
  var QUIZ = [
    {
      q: "How do you say “round trip”?",
      a: ["Hin und zurück", "Nur hin", "Zurück kommen"],
      correct: 0,
      explanation: "“Hin- und Rückfahrt” (or “hin und zurück” for short) is the standard term for a round-trip ticket."
    },
    {
      q: "Where does the verb go in an ordinary sentence (the V2 rule)?",
      a: ["In first place", "In second place", "At the very end"],
      correct: 1,
      explanation: "In a German statement, the conjugated part of the verb is ALWAYS in second place."
    },
    {
      q: "Pick the right translation: “Der Zug hat Verspätung”",
      a: ["The train arrived on time", "The train has been canceled", "The train is delayed"],
      correct: 2,
      explanation: "Verspätung (delay) comes from the root spät (late)."
    },
    {
      q: "Which preposition goes with track numbers (Gleis)?",
      a: ["in", "von/auf", "zu"],
      correct: 1,
      explanation: "We say “von Gleis 4” (from track 4) or “auf Gleis 4” (on track 4)."
    },
    {
      q: "What do you have to do with your ticket before you get on if it has no date?",
      a: ["reservieren", "entwerten", "verkaufen"],
      correct: 1,
      explanation: "Entwerten (to validate or stamp a ticket) is required for many types of tickets in Germany."
    },
    {
      q: "How do you politely ask about a discount?",
      a: ["Gibt es eine Ermäßigung?", "Ich will Rabatt!", "Was ist billig?"],
      correct: 0,
      explanation: "“Gibt es...” is an all-purpose polite way to say “Is there...?” “Ermäßigung” is the official word for a reduced rate."
    }
  ];
  var BUILDER_TASKS = [
    { words: ["Ich", "fahre", "nach", "Berlin", "."], correct: "Ich fahre nach Berlin ." },
    { words: ["Wann", "fährt", "der", "Zug", "ab", "?"], correct: "Wann fährt der Zug ab ?" },
    { words: ["Der", "Zug", "hat", "zehn", "Minuten", "Verspätung", "."], correct: "Der Zug hat zehn Minuten Verspätung ." },
    { words: ["Ich", "möchte", "eine", "Fahrkarte", "kaufen", "."], correct: "Ich möchte eine Fahrkarte kaufen ." },
    { words: ["Gibt", "es", "eine", "Ermäßigung", "?"], correct: "Gibt es eine Ermäßigung ?" }
  ];
  var pcmToWav = (pcmData, sampleRate) => {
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
  var fetchWithBackoff = async (url, options, retries = 5, backoff = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      if (retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, backoff));
        return fetchWithBackoff(url, options, retries - 1, backoff * 2);
      }
      throw error;
    }
  };
  var Navigation = ({ activeTab, setActiveTab }) => {
    const [isOpen, setIsOpen] = (0, import_react4.useState)(false);
    const tabs = [
      { id: "vocabulary", label: "Vocabulary", icon: BookOpen },
      { id: "sprachmix", label: "Sprachmix", icon: PanelsTopLeft },
      { id: "dialogs", label: "Dialogs", icon: MessageSquare },
      { id: "quiz", label: "Quiz", icon: CircleCheck },
      { id: "builder", label: "Builder", icon: TramFront }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-6 h-20 flex items-center justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-600 p-2 rounded-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TramFront, { className: "text-white w-6 h-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-xl tracking-tight text-gray-900 uppercase", children: "Deutsch Ticket" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex gap-1", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `px-4 py-2 rounded-full transition-all duration-300 flex items-center gap-2 font-medium text-sm
              ${activeTab === tab.id ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 18 }),
            tab.label
          ]
        },
        tab.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "md:hidden p-2 text-gray-600", onClick: () => setIsOpen(!isOpen), children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {}) }),
      isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-20 left-0 right-0 bg-white border-b border-gray-100 flex flex-col p-4 gap-2 md:hidden animate-in slide-in-from-top", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => {
            setActiveTab(tab.id);
            setIsOpen(false);
          },
          className: `p-4 rounded-3xl flex items-center gap-4 ${activeTab === tab.id ? "bg-blue-50 text-blue-600" : "text-gray-600"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 20 }),
            tab.label
          ]
        },
        tab.id
      )) })
    ] });
  };
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [loadingAudio, setLoadingAudio] = (0, import_react4.useState)(false);
    const audioContextRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      const getHeroImage = async () => {
        try {
          const result = await fetchWithBackoff(
            `https://generativelanguage.googleapis.com/v1beta/models/${IMAGE_MODEL}:predict?key=${API_KEY}`,
            {
              method: "POST",
              body: JSON.stringify({
                instances: { prompt: "A magical futuristic train station in Pixar surrealism style, bioluminescent ticket machines, soft glowing colors, high cinematic quality, volumetric lighting" },
                parameters: { sampleCount: 1 }
              })
            }
          );
          if (result?.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image gen failed", e);
        }
      };
      getHeroImage();
    }, []);
    const speak = async (text) => {
      if (loadingAudio) return;
      setLoadingAudio(true);
      try {
        const result = await fetchWithBackoff(
          `https://generativelanguage.googleapis.com/v1beta/models/${TTS_MODEL}:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            body: JSON.stringify({
              contents: [{ parts: [{ text: `Say clearly in German: ${text}` }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_NAME } } }
              }
            })
          }
        );
        const base64Audio = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        const mimeType = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.mimeType;
        if (base64Audio) {
          const sampleRateMatch = mimeType.match(/rate=(\d+)/);
          const sampleRate = sampleRateMatch ? parseInt(sampleRateMatch[1]) : 24e3;
          const binaryString = atob(base64Audio);
          const pcmData = new Int16Array(binaryString.length / 2);
          for (let i = 0; i < pcmData.length; i++) {
            pcmData[i] = binaryString.charCodeAt(i * 2) & 255 | binaryString.charCodeAt(i * 2 + 1) << 8;
          }
          const wavBlob = pcmToWav(pcmData, sampleRate);
          const audioUrl = URL.createObjectURL(wavBlob);
          const audio = new Audio(audioUrl);
          audio.play();
        }
      } catch (e) {
        console.error("TTS failed", e);
      } finally {
        setLoadingAudio(false);
      }
    };
    const renderVocabulary = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4", children: [
      VOCABULARY.words.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          onClick: () => speak(item.de),
          className: "bg-white p-6 rounded-[32px] shadow-sm hover:shadow-xl transition-all cursor-pointer border border-gray-50 group active:scale-95",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600 font-bold text-xl", children: item.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "text-gray-300 group-hover:text-blue-500 transition-colors", size: 20 })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400 text-sm mb-1 italic", children: [
              "[",
              item.tr,
              "]"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600 font-medium", children: item.ru })
          ]
        },
        idx
      )),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "col-span-full mt-12 mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-900 flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "text-blue-600" }),
        " Useful phrases"
      ] }) }),
      VOCABULARY.phrases.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          onClick: () => speak(item.de),
          className: "col-span-full md:col-span-2 bg-gradient-to-br from-white to-blue-50/30 p-8 rounded-[32px] border border-blue-100 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:shadow-lg transition-all active:scale-[0.98]",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg font-bold text-gray-800 block mb-1", children: item.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm text-blue-400 block mb-2", children: [
                "[",
                item.tr,
                "]"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-600", children: item.ru })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-600 text-white p-4 rounded-2xl self-end md:self-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {}) })
          ]
        },
        idx
      ))
    ] });
    const renderSprachmix = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-8 animate-in fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-10 rounded-[32px] shadow-2xl border border-gray-100", children: STORY.map((para, i) => {
        const parts = para.split(/(\{[^}]+\})/);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl leading-relaxed text-gray-700 mb-6 last:mb-0", children: parts.map((part, j) => {
          if (part.startsWith("{")) {
            const word = part.slice(1, -1);
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => speak(word),
                className: "mx-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1",
                children: word
              },
              j
            );
          }
          return part;
        }) }, i);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 bg-orange-50 p-6 rounded-[24px] border border-orange-100 text-orange-800", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "flex-shrink-0" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium", children: "Tap the German words in the text to hear how they're pronounced!" })
      ] })
    ] });
    const renderDialogs = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto space-y-12 animate-in fade-in", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-900 border-l-4 border-blue-600 pl-4", children: dialog.title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: dialog.messages.map((msg, mIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col ${mIdx % 2 === 0 ? "items-start" : "items-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] p-6 rounded-[28px] ${mIdx % 2 === 0 ? "bg-white rounded-bl-none shadow-sm" : "bg-blue-600 text-white rounded-br-none shadow-xl"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs uppercase tracking-widest opacity-60 mb-2 font-bold", children: msg.s }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium leading-tight", children: msg.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak(msg.de), className: `p-2 rounded-full ${mIdx % 2 === 0 ? "bg-gray-100 text-gray-600" : "bg-blue-500 text-white"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `mt-3 text-sm border-t pt-3 ${mIdx % 2 === 0 ? "border-gray-100 text-gray-500" : "border-blue-400 text-blue-100"}`, children: msg.ru })
      ] }) }, mIdx)) })
    ] }, idx)) });
    const [quizIndex, setQuizIndex] = (0, import_react4.useState)(0);
    const [quizScore, setQuizScore] = (0, import_react4.useState)(0);
    const [quizFeedback, setQuizFeedback] = (0, import_react4.useState)(null);
    const handleQuizAnswer = (idx) => {
      if (quizFeedback) return;
      const isCorrect = idx === QUIZ[quizIndex].correct;
      if (isCorrect) setQuizScore(quizScore + 1);
      setQuizFeedback(isCorrect ? "correct" : "wrong");
    };
    const renderQuiz = () => {
      if (quizIndex >= QUIZ.length) {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center bg-white p-12 rounded-[40px] shadow-2xl animate-in zoom-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 48 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-2 text-gray-900", children: "Quiz finished!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-500 text-xl mb-8", children: [
            "Your score: ",
            quizScore,
            " of ",
            QUIZ.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => {
                setQuizIndex(0);
                setQuizScore(0);
                setQuizFeedback(null);
              },
              className: "bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-all flex items-center gap-2 mx-auto",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 20 }),
                " Try again"
              ]
            }
          )
        ] });
      }
      const currentQ = QUIZ[quizIndex];
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto animate-in fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 flex items-center justify-between text-sm font-bold text-gray-400 uppercase tracking-widest", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            "Question ",
            quizIndex + 1,
            " / ",
            QUIZ.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            "Points: ",
            quizScore
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-10 rounded-[32px] shadow-xl border border-gray-50", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-gray-900 mb-8", children: currentQ.q }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: currentQ.a.map((ans, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleQuizAnswer(i),
              className: `w-full p-6 text-left rounded-3xl border-2 transition-all flex items-center justify-between group
                  ${quizFeedback === null ? "border-gray-100 hover:border-blue-500 hover:bg-blue-50/50" : i === currentQ.correct ? "border-green-500 bg-green-50 text-green-700" : quizFeedback === "wrong" && i === currentQ.correct ? "border-green-500 bg-green-50" : "border-gray-100 opacity-50"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-lg", children: ans }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "text-gray-300 group-hover:text-blue-500" })
              ]
            },
            i
          )) }),
          quizFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-8 p-6 rounded-3xl animate-in slide-in-from-top-4 ${quizFeedback === "correct" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 font-bold mb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { size: 18 }),
              " ",
              quizFeedback === "correct" ? "Correct!" : "Not quite..."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm leading-relaxed", children: currentQ.explanation }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => {
                  setQuizIndex(quizIndex + 1);
                  setQuizFeedback(null);
                },
                className: "mt-6 w-full bg-white/50 py-3 rounded-2xl font-bold hover:bg-white transition-all",
                children: "Next question"
              }
            )
          ] })
        ] })
      ] });
    };
    const [builderIndex, setBuilderIndex] = (0, import_react4.useState)(0);
    const [userWords, setUserWords] = (0, import_react4.useState)([]);
    const [availableWords, setAvailableWords] = (0, import_react4.useState)([]);
    const [builderError, setBuilderError] = (0, import_react4.useState)("");
    (0, import_react4.useEffect)(() => {
      if (activeTab === "builder" && builderIndex < BUILDER_TASKS.length) {
        setAvailableWords([...BUILDER_TASKS[builderIndex].words].sort(() => Math.random() - 0.5));
        setUserWords([]);
        setBuilderError("");
      }
    }, [builderIndex, activeTab]);
    const addWord = (word, idx) => {
      setUserWords([...userWords, word]);
      setAvailableWords(availableWords.filter((_, i) => i !== idx));
    };
    const removeWord = (word, idx) => {
      setAvailableWords([...availableWords, word]);
      setUserWords(userWords.filter((_, i) => i !== idx));
    };
    const checkSentence = () => {
      const sentence = userWords.join(" ");
      if (sentence === BUILDER_TASKS[builderIndex].correct) {
        setBuilderIndex(builderIndex + 1);
        setBuilderError("");
      } else {
        setBuilderError("Wrong word order. Remember: in German, the verb usually goes in second place (V2)!");
      }
    };
    const renderBuilder = () => {
      if (builderIndex >= BUILDER_TASKS.length) {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center bg-white p-12 rounded-[40px] shadow-2xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TramFront, { size: 48 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-2", children: "Builder mastered!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mb-8", children: "You're doing great with German word order." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setBuilderIndex(0), className: "bg-blue-600 text-white px-8 py-4 rounded-full font-bold", children: "Start from the beginning" })
        ] });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-8 animate-in fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-900", children: "Build the sentence" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-500 uppercase tracking-widest text-xs font-bold", children: [
            "Task ",
            builderIndex + 1,
            " of ",
            BUILDER_TASKS.length
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gray-100/50 min-h-[120px] p-8 rounded-[32px] border-2 border-dashed border-gray-200 flex flex-wrap gap-3 items-center justify-center", children: userWords.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => removeWord(w, i), className: "bg-blue-600 text-white px-5 py-3 rounded-2xl font-bold shadow-lg animate-in zoom-in", children: w }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 justify-center", children: availableWords.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => addWord(w, i), className: "bg-white border-2 border-gray-100 px-5 py-3 rounded-2xl font-bold hover:border-blue-400 transition-all shadow-sm", children: w }, i)) }),
        builderError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-red-50 text-red-700 p-4 rounded-2xl flex items-center gap-3 animate-bounce", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {}),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-bold", children: builderError })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center pt-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            disabled: availableWords.length > 0,
            onClick: checkSentence,
            className: `px-12 py-4 rounded-full font-bold text-white transition-all shadow-xl
              ${availableWords.length > 0 ? "bg-gray-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 scale-105 active:scale-95"}`,
            children: "Check"
          }
        ) })
      ] });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-gray-50 font-sans selection:bg-blue-100 selection:text-blue-900 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { activeTab, setActiveTab }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "pt-32 px-6 container mx-auto", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative h-[300px] md:h-[400px] rounded-[40px] overflow-hidden mb-12 shadow-2xl group", children: [
          heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Train Station", className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TramFront, { className: "text-white/20 w-32 h-32" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-white text-4xl md:text-6xl font-black mb-2", children: "Die Fahrkarte" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-200 text-lg md:text-xl font-medium", children: "Buying a ticket and traveling by train" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pb-12", children: [
          activeTab === "vocabulary" && renderVocabulary(),
          activeTab === "sprachmix" && renderSprachmix(),
          activeTab === "dialogs" && renderDialogs(),
          activeTab === "quiz" && renderQuiz(),
          activeTab === "builder" && renderBuilder()
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed bottom-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-6 py-3 rounded-full flex items-center gap-4 text-white text-xs font-bold uppercase tracking-widest shadow-2xl z-[60]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-2 h-2 rounded-full ${loadingAudio ? "bg-orange-500 animate-ping" : "bg-green-500"}` }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loadingAudio ? "Loading the Kore voice..." : "System ready" })
      ] })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
