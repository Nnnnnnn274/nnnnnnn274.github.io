"use strict";
const $ = (selector) => document.querySelector(selector);
const icon = (name, cls = "") => `<svg aria-hidden="true" class="${cls}"><use href="#${name}"/></svg>`;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const pointer = matchMedia("(hover: hover) and (pointer: fine)");
const mobile = matchMedia("(max-width:700px)");
const profile = "https://github.com/Nnnnnnn274";
const api = "https://api.github.com/users/Nnnnnnn274";
const featured = [
  {
    name: "Infern0",
    title: "Infern0",
    description: "An iOS tweak runner and system toolbox built on the Cyanide project.",
    language: "Objective-C",
    tag: "iOS",
    color: "#ff365c",
  },
  {
    name: "P1ck4x3",
    title: "P1ck4x3",
    description: "An iPhone personalization utility for customizing compatible iOS versions.",
    language: "Swift",
    tag: "iOS",
    color: "#19e9ae",
  },
  {
    name: "Bluestone-MCBE-Add-on",
    title: "Bluestone",
    description: "A Minecraft Bedrock add-on with blue circuits, lamps and logic gates.",
    language: "JavaScript",
    tag: "Bedrock",
    color: "#83e84a",
  },
];
const categories = ["All", "iOS / Swift / Obj-C", "Minecraft", "Tools & Experiments"];
// GitHub Linguist colors via github.com/ozh/github-colors.
const languageColors = {
  "1C Enterprise": "#814CCC",
  "2-Dimensional Array": "#38761D",
  "4D": "#004289",
  ABAP: "#E8274B",
  "ABAP CDS": "#555e25",
  ActionScript: "#882B0F",
  Ada: "#02f88c",
  "Adblock Filter List": "#800000",
  "Adobe Font Metrics": "#fa0f00",
  Agda: "#315665",
  "AGS Script": "#B9D9FF",
  AIDL: "#34EB6B",
  Aiken: "#640ff8",
  AL: "#3AA2B5",
  Aleo: "#154BF9",
  ALGOL: "#D1E0DB",
  Alloy: "#64C800",
  "Alpine Abuild": "#0D597F",
  "Altium Designer": "#A89663",
  AMPL: "#E6EFBB",
  AngelScript: "#C7D7DC",
  "Answer Set Programming": "#A9CC29",
  "Ant Build System": "#A9157E",
  Antlers: "#ff269e",
  ANTLR: "#9DC3FF",
  ApacheConf: "#d12127",
  Apex: "#1797c0",
  "API Blueprint": "#2ACCA8",
  APL: "#5A8164",
  "Apollo Guidance Computer": "#0B3D91",
  AppleScript: "#101F1F",
  Arc: "#aa2afe",
  ArkTS: "#0080ff",
  "ARM Assembly": "#eeeebb",
  "Artistic Style Configuration": "#8ea8ff",
  AsciiDoc: "#73a0c5",
  "ASP.NET": "#9400ff",
  AspectJ: "#a957b0",
  Assembly: "#6E4C13",
  Astro: "#ff5a03",
  Asymptote: "#ff0000",
  ATS: "#1ac620",
  Augeas: "#9CC134",
  AutoHotkey: "#6594b9",
  AutoIt: "#1C3552",
  AviSynth: "#6C5D95",
  "Avro IDL": "#0040FF",
  Awk: "#c30e9b",
  B: "#da7666",
  "B (Formal Method)": "#8aa8c5",
  B4X: "#00e4ff",
  Ballerina: "#FF5000",
  BAML: "#a855f7",
  BASIC: "#ff0000",
  Batchfile: "#C1F12E",
  "BBC BASIC": "#004499",
  BBCode: "#CAFF42",
  Beef: "#a52f4e",
  Bend: "#8b83b5",
  Berry: "#15A13C",
  BibTeX: "#778899",
  Bicep: "#519aba",
  Bikeshed: "#5562ac",
  BIRD2: "#b6d7e4",
  Bison: "#6A463F",
  BitBake: "#00bce4",
  Blade: "#f7523f",
  BlitzBasic: "#00FFAE",
  BlitzMax: "#cd6400",
  Blueprint: "#3584E4",
  Bluespec: "#12223c",
  "Bluespec BH": "#12223c",
  Boo: "#d4bec1",
  Boogie: "#c80fa0",
  BQN: "#2b7067",
  Brainfuck: "#2F2530",
  BrighterScript: "#66AABB",
  Brightscript: "#662D91",
  Browserslist: "#ffd539",
  Bru: "#F4AA41",
  BuildStream: "#006bff",
  C: "#555555",
  "C#": "#7355dd",
  "C++": "#f34b7d",
  C3: "#2563eb",
  "Cabal Config": "#483465",
  Caddyfile: "#22b638",
  Cadence: "#00ef8b",
  Cairo: "#ff4a48",
  "Cairo Zero": "#ff4a48",
  CameLIGO: "#3be133",
  Cangjie: "#00868B",
  "CAP CDS": "#0092d1",
  "Cap'n Proto": "#c42727",
  Carbon: "#222222",
  Cedar: "#51732F",
  Ceylon: "#dfa535",
  Chapel: "#8dc63f",
  ChucK: "#3f8000",
  Circom: "#707575",
  Cirru: "#ccccff",
  Clarion: "#db901e",
  Clarity: "#5546ff",
  "Classic ASP": "#6a40fd",
  Clean: "#3F85AF",
  Click: "#E4E6F3",
  CLIPS: "#00A300",
  CLLE: "#00C0C0",
  Clojure: "#db5855",
  "Closure Templates": "#0d948f",
  "Cloud Firestore Security Rules": "#FFA000",
  Clue: "#0009b5",
  CMake: "#DA3434",
  CodeQL: "#140f46",
  CoffeeScript: "#244776",
  ColdFusion: "#ed2cd6",
  "ColdFusion CFC": "#ed2cd6",
  COLLADA: "#F1A42B",
  "Common Lisp": "#3fb68b",
  "Common Workflow Language": "#B5314C",
  Compact: "#3d6bfc",
  "Component Pascal": "#B0CE4E",
  Cooklang: "#E15A29",
  CQL: "#006091",
  crontab: "#ead7ac",
  Crystal: "#000100",
  CSON: "#244776",
  Csound: "#1a1a1a",
  "Csound Document": "#1a1a1a",
  "Csound Score": "#1a1a1a",
  CSS: "#663399",
  CSV: "#237346",
  Cuda: "#3A4E3A",
  CUE: "#5886E1",
  Curry: "#531242",
  CWeb: "#00007a",
  Cylc: "#00b3fd",
  Cypher: "#34c0eb",
  Cython: "#fedf5b",
  D: "#ba595e",
  D2: "#526ee8",
  Dafny: "#FFEC25",
  "Darcs Patch": "#8eff23",
  Dart: "#00B4AB",
  Daslang: "#d3d3d3",
  DataFlex: "#ff5f1f",
  DataWeave: "#003a52",
  DAX: "#F7E17C",
  "Debian Package Control File": "#D70751",
  DenizenScript: "#FBEE96",
  "Device Modeling Language": "#0068B5",
  Dhall: "#dfafff",
  "DirectX 3D File": "#aace60",
  DM: "#447265",
  Dockerfile: "#384d54",
  Dogescript: "#cca760",
  Dotenv: "#e5d559",
  Dune: "#89421e",
  Dylan: "#6c616e",
  E: "#ccce35",
  Earthly: "#2af0ff",
  Easybuild: "#069406",
  EasyCrypt: "#2a5db0",
  eC: "#913960",
  "Ecere Projects": "#913960",
  ECL: "#8a1267",
  ECLiPSe: "#001d9d",
  Ecmarkup: "#eb8131",
  Edge: "#0dffe0",
  EdgeQL: "#31A7FF",
  EditorConfig: "#fff1f2",
  Eiffel: "#4d6977",
  EJS: "#a91e50",
  Elixir: "#8847B9",
  Elm: "#60B5CC",
  Elvish: "#55BB55",
  "Elvish Transcript": "#55BB55",
  "Emacs Lisp": "#c065db",
  EmberScript: "#FFF4F3",
  "env-spec": "#f59956",
  EQ: "#a78649",
  Erlang: "#B83998",
  Euphoria: "#FF790B",
  "F#": "#b845fc",
  "F*": "#572e30",
  Factor: "#636746",
  Fancy: "#7b9db4",
  Fantom: "#14253c",
  Faust: "#c37240",
  Fennel: "#fff3d7",
  "FIGlet Font": "#FFDDBB",
  "Filebench WML": "#F6B900",
  FIRRTL: "#2f632f",
  fish: "#4aae47",
  FlatBuffers: "#ed284a",
  Flix: "#d44a45",
  Fluent: "#ffcc33",
  FLUX: "#88ccff",
  Forth: "#341708",
  Fortran: "#4d41b1",
  "Fortran Free Form": "#4d41b1",
  FPP: "#d37327",
  FreeBASIC: "#141AC9",
  FreeMarker: "#0050b2",
  Frege: "#00cafe",
  Futhark: "#5f021f",
  "G-code": "#D08CF2",
  "Game Maker Language": "#71b417",
  GAML: "#FFC766",
  GAMS: "#f49a22",
  GAP: "#0000cc",
  "GCC Machine Description": "#FFCFAB",
  GDScript: "#355570",
  GDShader: "#478CBF",
  GEDCOM: "#003058",
  "Gemfile.lock": "#701516",
  Gemini: "#ff6900",
  "Genero 4gl": "#63408e",
  "Genero per": "#d8df39",
  Genie: "#fb855d",
  Genshi: "#951531",
  "Gentoo Ebuild": "#9400ff",
  "Gentoo Eclass": "#9400ff",
  "Gerber Image": "#d20b00",
  Gherkin: "#5B2063",
  "Git Attributes": "#F44D27",
  "Git Commit": "#F44D27",
  "Git Config": "#F44D27",
  "Git Revision List": "#F44D27",
  Gleam: "#ffaff3",
  "Glimmer JS": "#F5835F",
  "Glimmer TS": "#3178c6",
  GLSL: "#5686a5",
  Glyph: "#c1ac7f",
  Gno: "#226c57",
  Gnuplot: "#f0a9f0",
  Go: "#00ADD8",
  "Go Checksums": "#00ADD8",
  "Go Module": "#00ADD8",
  "Go Template": "#00ADD8",
  "Go Workspace": "#00ADD8",
  "Godot Resource": "#355570",
  Golo: "#88562A",
  Goose: "#40E0D0",
  Gosu: "#82937f",
  Grace: "#615f8b",
  Gradle: "#02303a",
  "Gradle Kotlin DSL": "#02303a",
  "Grammatical Framework": "#ff0000",
  GraphQL: "#e10098",
  "Graphviz (DOT)": "#2596be",
  Groovy: "#4298b8",
  "Groovy Server Pages": "#4298b8",
  GSC: "#FF6800",
  GtkRC: "#7fe719",
  Hack: "#878787",
  Haml: "#ece2a9",
  Handlebars: "#f7931e",
  HAProxy: "#106da9",
  Harbour: "#0e60e3",
  Hare: "#9d7424",
  Haskell: "#5e5086",
  Haxe: "#df7900",
  HCL: "#844FBA",
  HIP: "#4F3A4F",
  HiveQL: "#dce200",
  HLASM: "#2ba84a",
  HLSL: "#aace60",
  HOCON: "#9ff8ee",
  HolyC: "#ffefaf",
  hoon: "#00b171",
  "Hosts File": "#308888",
  HTML: "#e34c26",
  "HTML+ECR": "#2e1052",
  "HTML+EEX": "#6e4a7e",
  "HTML+ERB": "#701516",
  "HTML+PHP": "#4f5d95",
  "HTML+Razor": "#512be4",
  HTTP: "#005C9C",
  Hurl: "#FF0288",
  HXML: "#f68712",
  Hy: "#7790B2",
  iCalendar: "#ec564c",
  IDL: "#a3522f",
  Idris: "#b30000",
  "Ignore List": "#000000",
  "IGOR Pro": "#0000cc",
  "IL Assembly": "#512BD4",
  "ImageJ Macro": "#99AAFF",
  Imba: "#16cec6",
  "ImHex Pattern Language": "#3a6be0",
  "Indent Profile": "#54463a",
  INI: "#d1dbe0",
  "Inno Setup": "#264b99",
  Io: "#a9188d",
  Ioke: "#078193",
  Isabelle: "#FEFE00",
  "Isabelle ROOT": "#FEFE00",
  ISPC: "#2D68B1",
  J: "#9EEDFF",
  Jac: "#FC792D",
  Jai: "#ab8b4b",
  Janet: "#0886a5",
  "JAR Manifest": "#b07219",
  Jasmin: "#d03600",
  JASS: "#FF0303",
  Java: "#b07219",
  "Java Properties": "#2A6277",
  "Java Server Pages": "#2A6277",
  "Java Template Engine": "#2A6277",
  JavaScript: "#f1e05a",
  "JavaScript+ERB": "#f1e05a",
  JCL: "#d90e09",
  "Jest Snapshot": "#15c213",
  "JetBrains MPS": "#21D789",
  JFlex: "#DBCA00",
  Jinja: "#a52a22",
  Jison: "#56b3cb",
  "Jison Lex": "#56b3cb",
  Jolie: "#843179",
  jq: "#c7254e",
  JSON: "#292929",
  "JSON with Comments": "#292929",
  JSON5: "#267CB9",
  JSONiq: "#40d47e",
  JSONLD: "#0c479c",
  Jsonnet: "#0064bd",
  Julia: "#a270ba",
  "Julia REPL": "#a270ba",
  "Jupyter Notebook": "#DA5B0B",
  Just: "#384d54",
  "Kaitai Struct": "#773b37",
  KakouneScript: "#6f8042",
  KCL: "#7ABABF",
  KDL: "#ffb3b3",
  KerboScript: "#41adf0",
  KerML: "#5C6BC0",
  KFramework: "#4195c5",
  "KiCad Layout": "#2f4aab",
  "KiCad Legacy Layout": "#2f4aab",
  "KiCad Schematic": "#2f4aab",
  Koka: "#215166",
  "KoLmafia ASH": "#B9D9B9",
  Kotlin: "#A97BFF",
  KRL: "#28430A",
  kvlang: "#1da6e0",
  LabVIEW: "#fede06",
  Lambdapi: "#8027a3",
  Langium: "#2c8c87",
  Lark: "#2980B9",
  Lasso: "#999999",
  Latte: "#f2a542",
  Lean: "#3d6ac9",
  Leo: "#C4FFC2",
  Less: "#1d365d",
  Lex: "#DBCA00",
  LFE: "#4C3023",
  LigoLANG: "#0e74ff",
  LilyPond: "#9ccc7c",
  Liquid: "#67b8de",
  Liquidsoap: "#990066",
  "Literate Agda": "#315665",
  "Literate CoffeeScript": "#244776",
  "Literate Haskell": "#5e5086",
  "LiveCode Script": "#0c5ba5",
  LiveScript: "#499886",
  LLVM: "#185619",
  "LLVM TableGen": "#6E8B3D",
  Lobster: "#f95428",
  Logtalk: "#295b9a",
  LOLCODE: "#cc9900",
  LookML: "#652B81",
  lsFusion: "#2DC1F7",
  LSL: "#3d9970",
  Lua: "#000080",
  Luau: "#00A2FF",
  M3U: "#179C7D",
  Macaulay2: "#d8ffff",
  Makefile: "#427819",
  Mako: "#7e858d",
  Maple: "#00476d",
  Markdown: "#083fa1",
  Marko: "#42bff2",
  Mask: "#f97732",
  "Mathematical Programming System": "#0530ad",
  MATLAB: "#e16737",
  Max: "#c4a79c",
  MAXScript: "#00a6a6",
  mcfunction: "#E22837",
  mdsvex: "#5f9ea0",
  MDX: "#fcb32c",
  Mercury: "#ff2b2b",
  Mermaid: "#ff3670",
  Meson: "#007800",
  METAFONT: "#8a4a2b",
  Metal: "#8f14e9",
  MetaPost: "#2b6cb0",
  MeTTa: "#6a5acd",
  MiniScript: "#4B4A56",
  MiniYAML: "#ff1111",
  MiniZinc: "#06a9e6",
  Mint: "#02b046",
  Mirah: "#c7a938",
  "mIRC Script": "#3d57c3",
  MLIR: "#5EC8DB",
  Modelica: "#de1d31",
  "Modula-2": "#10253f",
  "Modula-3": "#223388",
  Mojo: "#ff4c1f",
  "Monkey C": "#8D6747",
  MoonBit: "#b92381",
  MoonScript: "#ff4585",
  Motoko: "#fbb03b",
  "Motorola 68K Assembly": "#005daa",
  Move: "#4a137a",
  MQL4: "#62A8D6",
  MQL5: "#4A76B8",
  MTML: "#b7e1f4",
  mupad: "#244963",
  Mustache: "#724b3b",
  nanorc: "#2d004d",
  Nasal: "#1d2c4e",
  NCL: "#28431f",
  Nearley: "#990000",
  Nemerle: "#3d3c6e",
  nesC: "#94B0C7",
  NetLinx: "#0aa0ff",
  "NetLinx+ERB": "#747faa",
  NetLogo: "#ff6375",
  NewLisp: "#87AED7",
  Nextflow: "#0DC09D",
  Nginx: "#009639",
  Nickel: "#E0C3FC",
  Nim: "#ffc200",
  Nit: "#009917",
  Nix: "#7e7eff",
  NMODL: "#00356B",
  Noir: "#2f1f49",
  "NPM Config": "#cb3837",
  Nu: "#c9df40",
  NumPy: "#9C8AF9",
  Nunjucks: "#3d8137",
  Nushell: "#4E9906",
  NWScript: "#111522",
  "OASv2-json": "#85ea2d",
  "OASv2-yaml": "#85ea2d",
  "OASv3-json": "#85ea2d",
  "OASv3-yaml": "#85ea2d",
  "Objective-C": "#438eff",
  "Objective-C++": "#6866fb",
  "Objective-J": "#ff0c5a",
  ObjectScript: "#424893",
  OCaml: "#ef7a08",
  Odin: "#60AFFE",
  Omgrofl: "#cabbff",
  "OMNeT++ MSG": "#a0e0a0",
  "OMNeT++ NED": "#08607c",
  ooc: "#b0b77e",
  Opal: "#f7ede0",
  "Open Policy Agent": "#7d9199",
  "OpenAPI Specification v2": "#85ea2d",
  "OpenAPI Specification v3": "#85ea2d",
  OpenCL: "#ed2e2d",
  "OpenEdge ABL": "#5ce600",
  OpenQASM: "#AA70FF",
  OpenSCAD: "#e5cd45",
  "Option List": "#476732",
  Org: "#77aa99",
  OverpassQL: "#cce2aa",
  OverPy: "#78b355",
  Oxygene: "#cdd0e3",
  Oz: "#fab738",
  P4: "#7055b5",
  Pact: "#F7A8B8",
  Pan: "#cc0000",
  Papyrus: "#6600cc",
  Parrot: "#f3ca0a",
  Pascal: "#E3F171",
  Pawn: "#dbb284",
  PDDL: "#0d00ff",
  "PEG.js": "#234d6b",
  Pep8: "#C76F5B",
  Perl: "#0298c3",
  PHP: "#4F5D95",
  PicoLisp: "#6067af",
  PigLatin: "#fcd7de",
  Pike: "#005390",
  "Pip Requirements": "#FFD343",
  "pkg-config": "#2b5e82",
  Pkl: "#6b9543",
  "PL/I": "#0f62fe",
  PlantUML: "#fbbd16",
  PLpgSQL: "#336790",
  PLSQL: "#dad8d8",
  PogoScript: "#d80074",
  Polar: "#ae81ff",
  Portugol: "#f8bd00",
  PostCSS: "#dc3a0c",
  PostScript: "#da291c",
  "POV-Ray SDL": "#6bac65",
  "Power Query": "#d38e0d",
  PowerBuilder: "#8f0f8d",
  PowerShell: "#012456",
  Praat: "#c8506d",
  Prisma: "#0c344b",
  "Pro*C": "#bb8368",
  Processing: "#0096D8",
  Procfile: "#3B2F63",
  Prolog: "#74283c",
  Promela: "#de0000",
  "Propeller Spin": "#7fa2a7",
  Pug: "#a86454",
  Puppet: "#302B6D",
  PureBasic: "#5a6986",
  PureScript: "#1D222D",
  Pyret: "#ee1e10",
  Python: "#3572A5",
  "Python console": "#3572A5",
  "Python traceback": "#3572A5",
  q: "#0040cd",
  "Q#": "#fed659",
  QML: "#44a51c",
  "Qt Script": "#00b841",
  Quake: "#882233",
  QuakeC: "#975777",
  "Quartus Simulation IP": "#58C42E",
  QuickBASIC: "#008080",
  Quint: "#9d6ce5",
  R: "#198CE7",
  Racket: "#3c5caa",
  Ragel: "#9d5200",
  Raku: "#0000fb",
  RAML: "#77d9fb",
  Rascal: "#fffaa0",
  RAScript: "#2C97FA",
  RBS: "#701516",
  RDoc: "#701516",
  Reason: "#ff5847",
  ReasonLIGO: "#ff5847",
  Rebol: "#358a5b",
  "Record Jar": "#0673ba",
  Red: "#f50000",
  Redscript: "#f44336",
  "Regular Expression": "#009a00",
  "Ren'Py": "#ff7f7f",
  ReScript: "#ed5051",
  reStructuredText: "#141414",
  REXX: "#d90e09",
  Rez: "#FFDAB3",
  Rhai: "#FBA63B",
  Ring: "#2D54CB",
  Riot: "#A71E49",
  RMarkdown: "#198ce7",
  RobotFramework: "#00c0b5",
  Roc: "#7c38f5",
  "Rocq Prover": "#d0b68c",
  Roff: "#ecdebe",
  "Roff Manpage": "#ecdebe",
  RON: "#a62c00",
  "ROS Interface": "#22314e",
  Rouge: "#cc0088",
  "RouterOS Script": "#DE3941",
  RPGLE: "#2BDE21",
  Ruby: "#701516",
  RUNOFF: "#665a4e",
  Rust: "#dea584",
  Sail: "#259dd5",
  Salt: "#57bcad",
  SAS: "#B34936",
  Sass: "#a53b70",
  Scala: "#c22d40",
  Scaml: "#bd181a",
  Scenic: "#fdc700",
  Scheme: "#1e4aec",
  Scilab: "#ca0f21",
  SCSS: "#c6538c",
  sed: "#64b970",
  Self: "#0579aa",
  ShaderLab: "#222c37",
  Shell: "#89e051",
  "ShellCheck Config": "#cecfcb",
  Shen: "#120F14",
  "Silverstripe Templates": "#005AE1",
  "Simple File Verification": "#C9BFED",
  Singularity: "#64E6AD",
  SIP: "#4E8D83",
  Skip: "#dea584",
  Skript: "#FF9800",
  Slang: "#1fbec9",
  Slash: "#007eff",
  Slice: "#003fa2",
  Slim: "#2b2b2b",
  Slint: "#2379F4",
  Smalltalk: "#596706",
  Smarty: "#f0c040",
  Smithy: "#c44536",
  SmPL: "#c94949",
  Snakemake: "#419179",
  Solidity: "#AA6746",
  SourcePawn: "#f69e1d",
  SPARQL: "#0C4597",
  "SpiceDB Schema": "#a5318a",
  SQF: "#3F3F3F",
  SQL: "#e38c00",
  SQLPL: "#e38c00",
  Squirrel: "#800000",
  "SRecode Template": "#348a34",
  Stan: "#b2011d",
  "Standard ML": "#dc566d",
  Starlark: "#76d275",
  Stata: "#1a5f91",
  STL: "#373b5e",
  StringTemplate: "#3fb34f",
  Stylus: "#ff6347",
  "SubRip Text": "#9e0101",
  SugarSS: "#2fcc9f",
  SuperCollider: "#46390b",
  SurrealQL: "#ff00a0",
  "Survex data": "#ffcc99",
  Svelte: "#ff3e00",
  SVG: "#ff9900",
  Sway: "#00F58C",
  Sweave: "#198ce7",
  Swift: "#F05138",
  SysML: "#3F51B5",
  SystemVerilog: "#DAE1C2",
  Tact: "#48b5ff",
  Talon: "#333333",
  Tcl: "#e4cc98",
  Teal: "#00B1BC",
  templ: "#66D0DD",
  Terra: "#00004c",
  "Terraform Template": "#7b42bb",
  TeX: "#3D6117",
  TextGrid: "#c8506d",
  Textile: "#ffe7ac",
  "TextMate Properties": "#df66e4",
  Thrift: "#D12127",
  "TI Program": "#A0AA87",
  "TL-Verilog": "#C40023",
  TLA: "#4b0079",
  TMDL: "#f0c913",
  Toit: "#c2c9fb",
  Tolk: "#30A1F5",
  TOML: "#9c4221",
  "Tor Config": "#59316b",
  "Tree-sitter Query": "#8ea64c",
  TSQL: "#e38c00",
  TSRX: "#6f00ff",
  TSV: "#237346",
  TSX: "#3178c6",
  Turing: "#cf142b",
  Twig: "#c1d026",
  TXL: "#0178b8",
  TypeScript: "#3178c6",
  TypeSpec: "#4A3665",
  Typst: "#239dad",
  ucode: "#00b8d4",
  Uiua: "#c87dff",
  "Unified Parallel C": "#4e3617",
  "Unity3D Asset": "#222c37",
  Uno: "#9933cc",
  UnrealScript: "#a54c4d",
  "Untyped Plutus Core": "#36adbd",
  UrWeb: "#ccccee",
  V: "#4f87c4",
  Vala: "#a56de2",
  "Valve Data Format": "#f26025",
  VBA: "#867db1",
  VBScript: "#15dcdc",
  vCard: "#ee2647",
  VCL: "#148AA8",
  "Velocity Template Language": "#507cff",
  Vento: "#ff0080",
  Verilog: "#b2b7f8",
  Verse: "#518ef8",
  Veryl: "#27a357",
  "Vespa Schema Definition": "#61D790",
  VHDL: "#adb2cb",
  "Vim Help File": "#199f4b",
  "Vim script": "#199f4b",
  "Vim Snippet": "#199f4b",
  "Vim9 Script": "#007030",
  "Visual Basic .NET": "#945db7",
  "Visual Basic 6.0": "#2c6353",
  Volt: "#1F1F1F",
  Vue: "#41b883",
  Vyper: "#9F4CF2",
  WDL: "#42f1f4",
  "Web Ontology Language": "#5b70bd",
  WebAssembly: "#04133b",
  "WebAssembly Interface Type": "#6250e7",
  WESL: "#0391e3",
  WGSL: "#1a5e9a",
  Whiley: "#d5c397",
  Wikitext: "#fc5757",
  "Windows Registry Entries": "#52d5ff",
  wisp: "#7582D1",
  "Witcher Script": "#ff0000",
  "Wolfram Language": "#dd1100",
  Wollok: "#a23738",
  "World of Warcraft Addon Data": "#f7e43f",
  Wren: "#383838",
  X10: "#4B6BEF",
  xBase: "#403a40",
  XC: "#99DA07",
  Xmake: "#22a079",
  XML: "#0060ac",
  "XML Property List": "#0060ac",
  Xojo: "#81bd41",
  Xonsh: "#285EEF",
  XQuery: "#5232e7",
  XSLT: "#EB8CEB",
  Xtend: "#24255d",
  Yacc: "#4B6C4B",
  YAML: "#cb171e",
  YARA: "#220000",
  YASnippet: "#32AB90",
  Yul: "#794932",
  ZAP: "#0d665e",
  ZenScript: "#00BCD1",
  Zephir: "#118f9e",
  Zig: "#ec915c",
  ZIL: "#dc75e5",
  Zimpl: "#d67711",
  Zmodel: "#ff7100",
};
// Public repository snapshot, December 12, 2026.
const snapshot = [
  {
    name: "A-cyanide-JS-repo",
    description: "iOS tweaks that use cyanide",
    language: null,
    stargazers_count: 0,
    updated_at: "2026-06-25T06:00:32Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "Bluestone-MCBE-Add-on",
    description: null,
    language: "JavaScript",
    stargazers_count: 0,
    updated_at: "2026-06-25T18:06:36Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "CoreTrust-18-Research",
    description: null,
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-10-31T13:45:40Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "CVE-2026-20687-AppleJPEGDriver-UAF",
    description:
      "CVE-2026-20687: AppleJPEGDriver startDecoder Timeout UAF \u2014 iOS/macOS kernel vulnerability leading to deferred panic (A19 Pro, iOS 26.3 RC)",
    language: null,
    stargazers_count: 0,
    updated_at: "2026-09-06T12:13:30Z",
    homepage: "https://support.apple.com/en-us/126792",
    fork: true,
    topics: [],
  },
  {
    name: "cyanide-repo",
    description: null,
    language: "JavaScript",
    stargazers_count: 0,
    updated_at: "2026-06-25T15:25:20Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "HD0g",
    description:
      "A native iOS file manager and customization utility based on hotd0g, designed with simplicity and safety in mind.",
    language: "Objective-C",
    stargazers_count: 0,
    updated_at: "2026-12-12T13:50:08Z",
    homepage: null,
    fork: true,
    topics: [],
  },
  {
    name: "Infern0",
    description: "Infern0 \u2014 iOS tweak runner built on top of the DarkSword kernel r/w exploit",
    language: "Objective-C",
    stargazers_count: 33,
    updated_at: "2026-12-03T03:06:25Z",
    homepage: "",
    fork: true,
    topics: [],
  },
  {
    name: "ios-sandbox-lab",
    description: null,
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-10-30T16:42:47Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "Itemzflow",
    description: "PS4 Game manager and Home menu alternative made using Open Source tools ",
    language: null,
    stargazers_count: 0,
    updated_at: "2026-09-30T06:47:53Z",
    homepage: "",
    fork: true,
    topics: [],
  },
  {
    name: "JB-Try-not-JB-yet",
    description:
      "CVE-2026-112611: OOB Write in CoreGraphics (PDF ShadingType 5) via /N and /C0 array mismatch. Causes heap overflow (DoS). The Python PoC generates the malicious PDF, while the C-code uses a SIGSEGV handler to map the faulting memory and confirm the write primitive.",
    language: null,
    stargazers_count: 0,
    updated_at: "2026-11-18T13:17:26Z",
    homepage: null,
    fork: true,
    topics: [],
  },
  {
    name: "LeviLaunchios",
    description: "A launcher designed for Minecraft Bedrock Edition on ios it is a port",
    language: "Java",
    stargazers_count: 1,
    updated_at: "2026-09-27T19:41:18Z",
    homepage: "",
    fork: true,
    topics: [],
  },
  {
    name: "MarioMC",
    description: "A Minecraft client written in Rust from scratch",
    language: null,
    stargazers_count: 0,
    updated_at: "2026-10-11T10:31:03Z",
    homepage: null,
    fork: true,
    topics: [],
  },
  {
    name: "minecraft-ios-mod",
    description: null,
    language: "C++",
    stargazers_count: 1,
    updated_at: "2026-07-20T02:03:58Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "misakaReborn",
    description: null,
    language: null,
    stargazers_count: 0,
    updated_at: "2026-06-13T05:40:16Z",
    homepage: null,
    fork: true,
    topics: [],
  },
  {
    name: "nnnnnnn274.github.io",
    description: "Infern0Ware: projects and experiments by Nnnnnnn274",
    language: "HTML",
    stargazers_count: 0,
    updated_at: "2026-09-28T05:53:41Z",
    homepage: "https://nnnnnnn274.github.io/",
    fork: false,
    topics: [],
  },
  {
    name: "P1ck4x3",
    description: "P1ck4x3 is a experimental toolbox i am making it is powered by darksword ",
    language: "Swift",
    stargazers_count: 0,
    updated_at: "2026-09-26T14:15:37Z",
    homepage: null,
    fork: true,
    topics: [],
  },
  {
    name: "Paperword",
    description: "Pdf to word",
    language: "JavaScript",
    stargazers_count: 0,
    updated_at: "2026-10-18T14:54:59Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "Plumbum",
    description: "An iOS costumization toolbox with actual repos!!!",
    language: "Objective-C",
    stargazers_count: 0,
    updated_at: "2026-11-25T19:55:32Z",
    homepage: "",
    fork: false,
    topics: [],
  },
  {
    name: "ReStore",
    description: "ReStore is a fork of Sidestore that adds more stuff.",
    language: "Swift",
    stargazers_count: 0,
    updated_at: "2026-12-03T15:07:08Z",
    homepage: "",
    fork: false,
    topics: [],
  },
  {
    name: "shehehehhd",
    description: null,
    language: null,
    stargazers_count: 0,
    updated_at: "2025-06-15T06:27:13Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "sm64-port",
    description: "A port of https://www.github.com/n64decomp/sm64 for modern devices.",
    language: null,
    stargazers_count: 0,
    updated_at: "2026-10-11T10:32:16Z",
    homepage: "https://discord.gg/7bcNTPK",
    fork: true,
    topics: [],
  },
  {
    name: "Stickjit-",
    description: null,
    language: null,
    stargazers_count: 0,
    updated_at: "2025-04-13T16:42:03Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "Stickjit-repo-sidestore-unofficial-",
    description: null,
    language: null,
    stargazers_count: 0,
    updated_at: "2025-04-13T16:33:09Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "Stikjit_Sidestore_Repo",
    description: null,
    language: null,
    stargazers_count: 1,
    updated_at: "2025-06-29T21:29:18Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "uhh",
    description: null,
    language: null,
    stargazers_count: 0,
    updated_at: "2026-01-28T20:09:09Z",
    homepage: null,
    fork: false,
    topics: [],
  },
  {
    name: "worse_query",
    description: "A sandbox escape for iOS 26 and 27, again",
    language: null,
    stargazers_count: 0,
    updated_at: "2026-11-15T12:54:48Z",
    homepage: "",
    fork: true,
    topics: [],
  },
];
// Cache the dense ribbons at display resolution. Only the small running
// highlights need to be drawn on each frame.
const canvas = $(".art canvas");
const field = canvas.cloneNode();
const sparks = canvas.cloneNode();
canvas.className = "crimson";
field.className = "emerald";
sparks.className = "sparks";
canvas.after(field, sparks);
const motionButton = $("#motion");
let paused = false;
try {
  paused = localStorage.getItem("infern0-motion") === "paused";
} catch {}
const still = () => paused || reduced.matches;
let frameId = 0,
  previousTime = 0,
  phase = 0,
  inView = false;
const lights = sparks.getContext("2d");
const trails = Array.from({ length: 24 }, (_, i) => ({
  start: (i * 0.618034) % 1,
  lane: 0.43 * Math.sin(7.5 * i),
  speed: 0.045 + (i % 6) * 0.009,
  radius: 1 + (i % 5) * 0.24,
}));
function ripple(now) {
  if (previousTime) phase += Math.min(now - previousTime, 80) / 1000;
  previousTime = now;
  lights.clearRect(0, 0, sparks.width, sparks.height);
  lights.save();
  place(lights, sparks);
  for (const star of trails) {
    const u = (phase * star.speed + star.start) % 1;
    const x = 900 * u;
    const opacity = Math.min(1, Math.max(0, (u - 0.21) * 5), (1 - u) * 16);
    if (!opacity) continue;
    for (let j = 0; j < 7; j++) {
      const px = x - j * 1.7,
        y = heightAt(px, star.lane, false);
      lights.globalAlpha = opacity * (1 - j / 7) ** 2;
      lights.fillStyle = j ? "#4dffc6" : "#edfffa";
      lights.beginPath();
      lights.arc(px, y, star.radius * (1 - j / 9), 0, Math.PI * 2);
      lights.fill();
      if (!j) {
        lights.globalAlpha = 0.16 * opacity;
        lights.fillStyle = "#49ffc0";
        lights.beginPath();
        lights.arc(px, y, star.radius * 3, 0, Math.PI * 2);
        lights.fill();
      }
    }
  }
  lights.restore();
  frameId = requestAnimationFrame(ripple);
}
function syncField() {
  cancelAnimationFrame(frameId);
  previousTime = 0;
  const running = inView && !still() && !document.hidden;
  sparks.hidden = !running;
  if (running) frameId = requestAnimationFrame(ripple);
}
function applyMotion() {
  document.documentElement.classList.toggle("paused", still());
  motionButton.hidden = reduced.matches;
  const label = paused ? "Resume animations" : "Pause animations";
  motionButton.title = label;
  motionButton.setAttribute("aria-label", label);
  if (still()) {
    document.querySelectorAll(".project, .art canvas").forEach((el) => (el.style.transform = ""));
    for (const a of document.getAnimations()) if (!a.animationName && !a.transitionProperty) a.cancel();
  }
  syncField();
}
motionButton.onclick = () => {
  paused = !paused;
  try {
    localStorage.setItem("infern0-motion", paused ? "paused" : "playing");
  } catch {}
  applyMotion();
  // Resuming motion should not repeat the entrance of already visible text.
  if (!paused) {
    for (const animation of document.getAnimations()) {
      if (animation.animationName && animation.effect.getTiming().iterations === 1) animation.finish();
    }
  }
};
reduced.addEventListener("change", applyMotion);
document.addEventListener("visibilitychange", syncField);
applyMotion();
const visibleMotion = new IntersectionObserver((entries) => {
  for (const item of entries) {
    item.target.classList.toggle("in-view", item.isIntersecting);
    if (item.target === field.parentElement) {
      inView = item.isIntersecting;
      syncField();
    }
  }
});
visibleMotion.observe(field.parentElement);
function place(ctx, surface) {
  ctx.scale(surface.width / 900, surface.height / 650);
  if (mobile.matches) {
    ctx.translate(-80, 65);
    ctx.scale(1.09, 0.75);
  }
}
function heightAt(x, t, red) {
  const { sin, cos } = Math;
  const a = x / 900;
  const drift = sin(9 * a - 2 + t * 2);
  return red
    ? 365 + 87 * sin(8 * a + 2.6 + t * 0.9) + 86 * t * cos(9 * a) + 24 * sin(12 * a + t * 3)
    : 298 +
        110 * sin(9.8 * a + 0.1 + t * 2.35) -
        126 * a ** 5 +
        175 * t * cos(9 * a - 2) +
        60 * sin(13 * a + 1.6 + t * 3.1) +
        16 * drift;
}
function drawField(surface, crimson) {
  const ctx = surface.getContext("2d");
  const scale = Math.min(devicePixelRatio, 2, 2200 / canvas.clientWidth);
  surface.width = Math.round(canvas.clientWidth * scale);
  surface.height = Math.round(canvas.clientHeight * scale);
  place(ctx, surface);
  let seed = 17;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const { sin, cos } = Math;
  if (!crimson) {
    for (let n = 0; n < 560; n++) {
      const x = random() * 900,
        y = random() * 650;
      const size = random() ** 4 * 1.6 + 0.4;
      ctx.fillStyle = random() > 0.9 ? "#ff466e" : "#64ffcc";
      ctx.globalAlpha = random() * 0.68;
      ctx.fillRect(x, y, size, size);
    }
    for (const [x, y] of [
      [288, 167],
      [520, 107],
      [773, 211],
      [413, 515],
      [840, 502],
      [174, 366],
      [638, 552],
    ]) {
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = "#56e6b3";
      ctx.fillRect(x - 4, y, 9, 1);
      ctx.fillRect(x, y - 4, 1, 9);
    }
  }
  function wave(red) {
    const lines = red ? 46 : 114;
    const rgb = red ? "255,28,67" : "26,248,157";
    ctx.globalCompositeOperation = "lighter";
    for (let row = 0; row < lines; row++) {
      const t = row / lines - 0.5;
      ctx.beginPath();
      for (let x = 0; x <= 900; x += 2) ctx.lineTo(x, heightAt(x, t, red));
      ctx.lineWidth = row % 12 === 0 ? 1.1 : 0.7;
      ctx.strokeStyle = "rgb(" + rgb + ")";
      ctx.globalAlpha = (red ? 0.26 : 0.315) * (0.66 + 0.34 * cos(t * 5)) * (0.6 + random() * 0.7);
      ctx.stroke();
      for (let x = random() * 5; x < 900; x += 5) {
        const y = heightAt(x, t, red),
          size = 0.45 + random() * 1.1;
        ctx.globalAlpha = random() * 0.98;
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fillRect(x, y, size, size);
        if (random() < 0.14) {
          ctx.globalAlpha = random() * 0.6;
          ctx.fillRect(x, y + (random() - 0.5) * random() * 180, size, size);
        }
      }
    }
  }
  wave(crimson);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "destination-in";
  const gradient = ctx.createLinearGradient(0, 0, 900, 0);
  gradient.addColorStop(0, "transparent");
  gradient.addColorStop(mobile.matches ? 0.13 : 0.26, "#0001");
  gradient.addColorStop(0.49, "black");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, -150, 1000, 1100);
}
let fieldSize = "";
new ResizeObserver(() => {
  const size = [canvas.clientWidth, canvas.clientHeight, devicePixelRatio, mobile.matches].join(":");
  if (!canvas.clientWidth || size === fieldSize) return;
  fieldSize = size;
  drawField(canvas, true);
  drawField(field, false);
  sparks.width = canvas.clientWidth;
  sparks.height = canvas.clientHeight;
}).observe($(".art"));
let drift;
$(".hero").addEventListener("pointermove", (e) => {
  if (!pointer.matches || still() || mobile.matches) return;
  const r = canvas.parentElement.getBoundingClientRect();
  const x = (e.clientX / r.width - 0.5) * 24,
    y = ((e.clientY - r.top) / r.height - 0.5) * 31;
  cancelAnimationFrame(drift);
  drift = requestAnimationFrame(() => {
    if (!still())
      for (const layer of [canvas, field, sparks])
        layer.style.transform = `scale(1.04) translate3d(${x}px,${y}px,0)`;
  });
});
$(".hero").addEventListener("pointerleave", () => {
  cancelAnimationFrame(drift);
  for (const layer of [canvas, field, sparks]) layer.style.transform = "";
});

// Vector badges use independent lighting, beveled edges and a shared perspective.
function artwork(i) {
  const c = featured[i].color;
  const dust = Array.from(
    { length: 42 },
    (_, n) =>
      `<circle cx="${(n * 79) % 362}" cy="${(n * 61) % 192}" fill="${c}" r="${0.5 + (n % 4) * 0.25}" opacity="${0.18 + (n % 6) * 0.1}"/>`,
  ).join("");
  const flame =
    '<path d="M56 14C84 29 92 49 84 68Q97 60 98 48C121 85 98 115 73 118C93 103 80 82 66 66C68 79 42 94 58 118C21 112 13 74 34 52Q34 67 46 72C36 53 69 37 56 14Z"/><path d="M66 119C48 108 69 96 66 84Q90 111 66 119"/>';
  const pick =
    '<path d="M19 93 71 41 82 52 30 104 18 105Z"/><path d="M28 25Q59 13 81 30L91 21 104 34 95 43Q111 65 101 97L95 73Q83 48 53 34Z"/>';
  const tile = `<defs>
<linearGradient id="glass${i}" x2=".8" y2="1"><stop stop-color="${c}" stop-opacity=".5"/><stop offset=".36" stop-color="${c}" stop-opacity=".13"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient>
<linearGradient id="rim${i}" x2=".5" y2="1"><stop stop-color="white"/><stop offset=".28" stop-color="${c}"/><stop offset=".68" stop-color="${c}" stop-opacity=".26"/><stop offset="1" stop-color="${c}"/></linearGradient>
<linearGradient id="face${i}" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset=".27" stop-color="${i ? "#86ffe2" : "#ff8294"}"/><stop offset=".9" stop-color="${c}"/></linearGradient>
<filter id="blur${i}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
</defs>
<g transform="translate(116 35) rotate(${i ? 12 : -12} 64 64) skewX(-3)">
<rect y="9" width="130" height="130" rx="33" fill="#060a08" stroke="${c}" stroke-opacity=".6"/>
<rect y="5" width="130" height="130" rx="33" fill="url(#glass${i})" stroke="${c}" stroke-opacity=".44"/>
<rect width="130" height="130" rx="33" fill="#090c0c"/>
<rect width="130" height="130" rx="33" fill="url(#glass${i})" stroke="url(#rim${i})" stroke-width="2"/>
<rect x="4" y="4" width="122" height="122" rx="29" stroke="white" stroke-opacity=".15"/>
<g transform="translate(7 5) scale(.9)" fill="${c}"><g filter="url(#blur${i})">${i ? pick : flame}</g><g transform="translate(0 3)">${i ? pick : flame}</g><g fill="url(#face${i})">${i ? pick : flame}</g></g></g>`;
  return `<div class="visual" aria-hidden="true"><svg viewBox="0 0 360 202">${dust}${i === 2 ? voxel() : tile}</svg></div>`;
}
function voxel() {
  let seed = 131;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function side(matrix, brightness, top = false) {
    let face = "";
    for (let x = 0; x < 12; x++) {
      const edge = 2 + Math.floor(rand() * 3);
      for (let y = 0; y < 12; y++) {
        const grass = top || y < edge;
        const color = grass
          ? `hsl(${92 + rand() * 22} 57% ${brightness * (33 + rand() * 26)}%)`
          : `hsl(${20 + rand() * 10} 39% ${brightness * (23 + rand() * 26)}%)`;
        face += `<rect x="${x}" y="${y}" width="1.04" height="1.04" fill="${color}"/>`;
      }
    }
    return `<g transform="matrix(${matrix})">${face}</g>`;
  }
  return (
    side("6 3.2 0 7 108 61", 0.92) +
    side("6 -3.2 0 7 180 99.4", 0.63) +
    side("6 3.2 -6 3.2 180 22.6", 1.22, true)
  );
}
const escapeHTML = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );
const clean = (str) => str.toLowerCase().trim();
const catalog = new Map(
  Object.entries({
    "a-cyanide-js-repo": {
      title: "Cyanide JS",
      type: "iOS · Project outline",
      tags: "JavaScript,Cyanide",
      color: "56ddac",
      summary: "An outline for a collection of JavaScript tweaks for Cyanide.",
      heading: "Project scope",
      body: "The README identifies iOS as the target and Cyanide as the platform. This repository currently contains only that short introduction.",
      heading2: "Where the scripts live",
      body2: "The separate cyanide-repo project contains the tweak catalog and four JavaScript files.",
      related: "cyanide-repo",
      path: "M8 6 2 12l6 6M16 6l6 6-6 6M14 3l-4 18",
    },
    "bluestone-mcbe-add-on": {
      title: "Bluestone",
      type: "Minecraft · Bedrock add-on",
      tags: "Bedrock,JavaScript,Logic gates",
      color: "54bcff",
      summary:
        "A blue circuit system for Minecraft Bedrock with its own power sources, wiring and logic gates.",
      heading: "Two ways to carry power",
      body: "Bluestone dust carries a separate signal. A connector links the blue network to redstone, so both can be part of the same build.",
      heading2: "Inside the pack",
      body2:
        "A simulation pack handles power, a behavior pack defines the blocks, and a resource pack supplies their textures. The block set includes lamps, splitters and seven logic gates.",
      related: "minecraft-ios-mod",
      path: "M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 12v10",
    },
    "coretrust-18-research": {
      title: "CoreTrust 18 Research",
      type: "iOS · Static analysis",
      tags: "Python,Mach-O,GitHub Actions",
      color: "62d8ef",
      summary:
        "A Python tool for studying the structure of Apple code signatures without running the binaries.",
      heading: "What it reads",
      body: "The parser records Mach-O header fields, load commands and the layout of embedded signature data. Synthetic samples make the results repeatable in tests.",
      heading2: "What it can tell you",
      body2:
        "The output describes the file structure. It cannot determine whether iOS would trust a particular signature.",
      related: "ios-sandbox-lab",
      path: "M12 2 3 6v6q0 6 9 10 9-4 9-10V6ZM8 12l3 3 5-6",
    },
    "cve-2026-20687-applejpegdriver-uaf": {
      title: "AppleJPEGDriver research",
      type: "iOS · Research fork",
      tags: "CVE-2026-20687,AppleJPEGDriver",
      color: "ff7997",
      summary: "Johnny Franks’ research on a memory lifetime issue in Apple’s JPEG driver.",
      heading: "Research record",
      body: "The upstream write-up tracks an image decoding issue under CVE-2026-20687. The identifier connects the technical report to Apple’s security documentation.",
      heading2: "Attribution",
      body2:
        "Johnny Franks published the original investigation. This repository preserves a fork of that work alongside other Apple platform research.",
      related: "CoreTrust-18-Research",
      path: "M3 4h18v16H3ZM3 16l5-5 5 5 3-3 5 5M16 8h1",
      parent: "0xjohnnydev/CVE-2026-20687-AppleJPEGDriver-UAF",
    },
    "cyanide-repo": {
      title: "Cyanide tweaks",
      type: "iOS · Script collection",
      tags: "JavaScript,JSON,Cyanide",
      color: "51e5b4",
      summary:
        "Four scripts for changing system colors, status bar elements, Today View and icon motion.",
      heading: "Appearance controls",
      body: "System Colors groups label, background and tint options. Status Bar Cleaner focuses on the information visible at the top of the screen.",
      heading2: "How the collection works",
      body2:
        "The tweaks.json catalog pairs each script with a title, version, symbol and author. Icon Shake and Disable Today View round out the collection.",
      related: "Infern0",
      path: "M3 6h6m4 0h8M3 12h12m4 0h2M3 18h3m4 0h11M9 4h4v4H9ZM15 10h4v4h-4ZM6 16h4v4H6Z",
      source: "tweaks.json",
    },
    hd0g: {
      title: "HD0g",
      type: "iOS · File utilities",
      tags: "Objective-C,File management,hotd0g",
      color: "ffa67a",
      summary: "An experimental iOS file manager and customization project derived from hotd0g.",
      heading: "Interface direction",
      body: "HD0g’s project description emphasizes a simpler native interface for file management and customization on an iPhone.",
      heading2: "Project history",
      body2:
        "The repository retains the original hotd0g README and a proof-of-concept directory. Its stated interface goals are still experimental.",
      related: "Plumbum",
      path: "M2 5h8l2 3h10v12H2ZM2 10h20",
      parent: "lostfnm/hotd0g",
    },
    infern0: {
      title: "Infern0",
      type: "iOS · System toolbox",
      tags: "Objective-C,Cyanide,SpringBoard",
      color: "ff4164",
      summary: "A continuation of Cyanide that brings iPhone tweaks and system utilities into one app.",
      heading: "Live customization",
      body: "Many visual changes apply to the current SpringBoard session. The app brings configuration and tweak controls together in a single native interface.",
      heading2: "Session or persistent",
      body2:
        "Some tools change files that survive a restart. Infern0 flags those separately and includes restoration guidance. The project is experimental.",
      related: "cyanide-repo",
      path: "M10 2Q20 9 17 13L20 9Q25 21 12 22 1 21 4 9L8 13Q12 8 10 2Z",
      parent: "0xjohnnydev/cyanide",
    },
    "ios-sandbox-lab": {
      title: "iOS Sandbox Lab",
      type: "iOS · Firmware research",
      tags: "Python,IPSW,iPhone 16",
      color: "8cdfff",
      summary: "Read-only comparisons of iPhone 16 firmware manifests across iOS builds.",
      heading: "A controlled comparison",
      body: "The lab focuses on one device family, iPhone17,3 with the A18 chip. It compares BuildManifest entries from iOS 27.0.1 and 27.2.",
      heading2: "Reading the report",
      body2:
        "A difference identifies a component worth reviewing. The report alone cannot establish that a security bug existed or was fixed.",
      related: "CoreTrust-18-Research",
      path: "M9 2h6M10 2v7L3 21h18L14 9V2M7 15h10",
    },
    itemzflow: {
      title: "Itemzflow",
      type: "Tools · Console software",
      tags: "PlayStation 4,Game library,Home menu",
      color: "87abff",
      summary: "An alternative PS4 home menu and game library from the Itemzflow project.",
      heading: "Library interface",
      body: "Itemzflow brings game browsing and management into a console interface. The repository includes both the application and its media assets.",
      heading2: "Project structure",
      body2:
        "The upstream project separates its loader, background service and main interface into distinct directories. This fork keeps those pieces together.",
      related: "sm64-port",
      path: "M7 7h10q4 0 5 12l-6-4H8l-6 4Q3 7 7 7ZM6 11h4m-2-2v4m7-2h1m2-1v1",
      parent: "LightningMods/Itemzflow",
    },
    "jb-try-not-jb-yet": {
      title: "JB-Try-not-JB-yet",
      type: "iOS · Research fork",
      tags: "CVE-2026-112611,CoreGraphics,VideoToolbox",
      color: "ff8a93",
      summary: "A fork of Rust505’s research on Apple graphics and video processing.",
      heading: "Subject of the report",
      body: "The original project documents CVE-2026-112611 and related Apple media framework research. The CVE number identifies the CoreGraphics issue.",
      heading2: "Scope",
      body2:
        "This is a research archive with an upstream technical report. The repository name does not indicate a finished jailbreak release.",
      related: "CVE-2026-20687-AppleJPEGDriver-UAF",
      path: "M4 3h12l4 4v14H4ZM14 3v6h6M8 13h8m-8 4h5",
      parent: "Rust505/CVE-2026-112611",
    },
    levilaunchios: {
      title: "LeviLaunchios",
      type: "Minecraft · Launcher fork",
      tags: "Bedrock,Java,Gradle",
      color: "80dd90",
      summary: "An iOS port project based on LeviLauncher, a Minecraft Bedrock launcher for Android.",
      heading: "Where it starts",
      body: "The upstream Android project uses Java and Gradle. This fork retains its app module, documentation and examples.",
      heading2: "Port status",
      body2:
        "The repository description identifies iOS as the target. Its README still describes Android, so a working iPhone release remains unconfirmed.",
      related: "minecraft-ios-mod",
      path: "M4 4l16 8-16 8 4-8ZM8 12h12",
      parent: "LiteLDev/LeviLauncher-Android",
    },
    mariomc: {
      title: "MarioMC",
      type: "Minecraft · Java Edition",
      tags: "Rust,Pomme,Java Edition",
      color: "f49b6a",
      summary: "A fork of Pomme, a Minecraft Java Edition client written from scratch in Rust.",
      heading: "Two ways to play",
      body: "Pomme supports connections to vanilla servers and runs single-player worlds through an embedded Rust server.",
      heading2: "Client code",
      body2:
        "The project uses a Cargo workspace alongside a web tooling setup. The upstream Pomme team maintains the original client and contributor guide.",
      related: "LeviLaunchios",
      path: "M3 6h18v12H3ZM6 10l3 2-3 2M12 14h5M9 21h6",
      parent: "PommeMC/Client",
    },
    "minecraft-ios-mod": {
      title: "Minecraft iOS Mod",
      type: "Minecraft · Native client",
      tags: "C++17,CMake,Objective-C++",
      color: "7be1bc",
      summary: "A native Minecraft client loader project targeting iOS.",
      heading: "Client interface",
      body: "The source tree separates client UI management from network and platform integration. The project also includes a dedicated API directory.",
      heading2: "Build structure",
      body2:
        "CMake defines the MinecraftClientLoader target and selects C++17 and C11. Objective-C++ files bridge parts of the project to iOS.",
      related: "Bluestone-MCBE-Add-on",
      path: "M8 2h8v4h5v12h-5v4H8v-4H3V6h5ZM8 10h8v4H8Z",
      source: "CMakeLists.txt",
    },
    misakareborn: {
      title: "misakaReborn",
      type: "iOS · Customization fork",
      tags: "Swift,Xcode,Interface design",
      color: "c797ff",
      summary:
        "A fork of the misaka customization app with a Swift interface and native iOS components.",
      heading: "Inside the app",
      body: "The Xcode project organizes the application, root views, shared library code and asset catalogs in separate directories.",
      heading2: "Documentation",
      body2:
        "The short upstream README focuses on refreshing the interface after a change. It provides limited information about supported devices.",
      related: "P1ck4x3",
      path: "M4 18V6l8 9 8-9v12M4 21h16",
      parent: "YUPA-TT/misakaReborn",
    },
    "nnnnnnn274.github.io": {
      title: "Infern0Ware",
      type: "Tools · Portfolio",
      tags: "HTML,CSS,JavaScript",
      color: "46e9ad",
      summary:
        "The GitHub Pages site you’re browsing, built with three static files and the GitHub REST API.",
      heading: "Live project data",
      body: "The explorer combines public repository data with individually written project pages. Search works across repository names, topics and descriptions.",
      heading2: "Built for interruptions",
      body2:
        "An embedded snapshot keeps project browsing available when GitHub is unreachable. The artwork uses SVG and canvas, and the fonts are embedded in CSS.",
      related: "Paperword",
      path: "M2 4h20v16H2ZM2 9h20M6 6.5h.2M9 6.5h.2M6 13h5v4H6Zm8 0h4m-4 4h4",
    },
    p1ck4x3: {
      title: "P1ck4x3",
      type: "iOS · Personalization",
      tags: "Swift,Eagle,Aura",
      color: "35edbd",
      summary:
        "An iPhone personalization toolbox for wallpapers, passcode keys, Wallet cards and the Home Screen.",
      heading: "Aura effects",
      body: "Aura adds glow and outline controls for the Dynamic Island, Dock and icons on the current Home Screen page.",
      heading2: "Compatibility",
      body2:
        "The project documents testing primarily on an iPhone 16 Pro running iOS 18.6.2. Available effects vary by device and system version.",
      related: "Infern0",
      path: "M4 20 17 7M5 4Q18 2 20 18Q16 7 5 4Z",
      parent: "leonardob8777-bit/Eagle",
    },
    paperword: {
      title: "Paperword",
      type: "Tools · Documents",
      tags: "PDF,DOCX,JavaScript",
      color: "89baff",
      summary: "A browser workspace for converting PDF text to Word and editing documents locally.",
      heading: "From PDF to Word",
      body: "Paperword extracts selectable PDF text into an editable DOCX. Its PDF editor also supports notes, page rotation, removal and reordering.",
      heading2: "Local editing",
      body2:
        "Open a Word file or start with a blank document. Formatting includes headings, lists and alignment. The browser handles the files locally.",
      related: "nnnnnnn274.github.io",
      path: "M5 2h10l4 4v16H5ZM14 2v6h5M8 12h8m-8 4h8m-8 3h4",
    },
    plumbum: {
      title: "Plumbum",
      type: "iOS · Experimental toolbox",
      tags: "Objective-C,Xcode,GitHub Actions",
      color: "b09aff",
      summary: "An iPhone and iPad customization toolbox exploring repository-based tweaks.",
      heading: "Repository support",
      body: "Plumbum’s goal is to bring tweak repositories into an iOS customization app. The source includes a native Xcode project and automated builds.",
      heading2: "Current limits",
      body2:
        "The README marks features as broken. Treat the published code as work in progress, even when a build is available.",
      related: "Infern0",
      path: "M12 2 3 7l9 5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5",
    },
    restore: {
      title: "ReStore",
      type: "iOS · App management",
      tags: "Swift,SideStore,LiveContainer",
      color: "64cbff",
      summary: "An independent continuation of SideStore that pairs app management with LiveContainer.",
      heading: "Two workspaces",
      body: "A persistent control switches between LiveContainer and ReStore. The ReStore side groups news, sources, app browsing, installed apps and signing settings.",
      heading2: "Account management",
      body2:
        "The app supports multiple Apple accounts. It remembers which account belongs to each app when refreshing the library.",
      related: "Stikjit_Sidestore_Repo",
      path: "M4 11V5h6M4 10a8 8 0 1 1 1 7M12 8v5l3 2",
    },
    shehehehhd: {
      title: "WriteToSymlinked source",
      type: "iOS · Unofficial catalog",
      tags: "JSON,App metadata,Version 1.0",
      color: "e6a3cf",
      summary: "A single-entry app catalog stored in the repository named shehehehhd.",
      heading: "Catalog entry",
      body: "The JSON file identifies writetosymlinked as the featured app and records its bundle identifier and version 1.0.",
      heading2: "What’s included",
      body2:
        "This repository holds the unofficial listing and its display metadata. The underlying application is maintained separately.",
      related: "uhh",
      path: "M10 14l4-4M9 8l3-3a5 5 0 0 1 7 7l-3 3M15 16l-3 3a5 5 0 0 1-7-7l3-3",
      source: "writetosymlinked unofficial .json",
    },
    "sm64-port": {
      title: "sm64-port",
      type: "Tools · Game port",
      tags: "Nintendo 64,Linux,Windows",
      color: "ffc566",
      summary: "A fork of the Super Mario 64 decompilation project with native desktop targets.",
      heading: "Regional editions",
      body: "The original project tracks Japanese, US, European and Shindou editions. Documentation and naming work cover the game’s code and data structures.",
      heading2: "Desktop targets",
      body2:
        "The project supports Linux and Windows alongside Nintendo 64. Game assets are incomplete in the repository and require a separately owned copy.",
      related: "Itemzflow",
      path: "M2 4h20v13H2ZM12 17v4M7 21h10M6 13l4-5 4 5 3-3 2 3",
      parent: "sm64-port/sm64-port",
    },
    "stickjit-": {
      title: "Stickjit-",
      type: "iOS · Empty repository",
      tags: "StikJIT,No files",
      color: "a6b8c5",
      summary: "An empty repository in the group of similarly named StikJIT projects.",
      heading: "Repository status",
      body: "GitHub currently lists no commits or files here. There is no published implementation or version to review.",
      heading2: "Looking for the catalog?",
      body2:
        "The separate Stikjit_Sidestore_Repo contains two JSON catalogs with version information for StikJIT.",
      related: "Stikjit_Sidestore_Repo",
      path: "M2 6h8l2 3h10v11H2ZM7 14h10",
    },
    "stickjit-repo-sidestore-unofficial-": {
      title: "StikJIT unofficial source",
      type: "iOS · SideStore catalog",
      tags: "JSON,SideStore,StikJIT 1.3",
      color: "a68afa",
      summary: "A single-file unofficial SideStore listing for StikJIT 1.3.",
      heading: "One app entry",
      body: "The source identifies StikJIT by the bundle ID com.stik.sj. The app entry and the featured listing both point to that identifier.",
      heading2: "Related versions",
      body2:
        "The separate Stikjit_Sidestore_Repo keeps a second catalog with a 1.3.2 entry alongside 1.3.",
      related: "Stikjit_Sidestore_Repo",
      path: "M13 2 4 14h7l-1 8 10-13h-8Z",
      source: "Stickjit unofficial source .json",
    },
    stikjit_sidestore_repo: {
      title: "StikJIT SideStore Repo",
      type: "iOS · App catalog",
      tags: "JSON,SideStore,StikJIT",
      color: "998dff",
      summary: "Two unofficial StikJIT source files with different version histories.",
      heading: "Sikjit_Repo.json",
      body: "The shorter catalog lists StikJIT 1.3 and includes a marketplace identifier in the app entry.",
      heading2: "Stickjit.json",
      body2:
        "The second file lists versions 1.3.2 and 1.3. Both catalogs use the same bundle identifier, com.stik.sj.",
      related: "Stickjit-repo-sidestore-unofficial-",
      path: "M3 5h18v5H3ZM3 14h18v5H3ZM7 7h1m-1 9h1",
      source: "Stickjit.json",
    },
    uhh: {
      title: "iDevice Toolkit source",
      type: "iOS · Catalog draft",
      tags: "JSON,iDevice Toolkit,Version 2.0.1",
      color: "f8ae73",
      summary: "An app catalog draft in the repository named uhh, featuring iDevice Toolkit.",
      heading: "Featured app",
      body: "The manifest identifies iDevice Toolkit as the featured entry and includes version 2.0.1 in its app list.",
      heading2: "Draft metadata",
      body2:
        "A sample app entry remains in the same file. The catalog is useful for reviewing the source format, but its metadata is unfinished.",
      related: "shehehehhd",
      path: "M3 7h18v14H3ZM8 7V3h8v4M3 13h18m-11-2h4v4h-4Z",
      source: "iDevice toolkit.json",
    },
    worse_query: {
      title: "worse_query",
      type: "iOS · Security research",
      tags: "iOS 26,iOS 27,Xcode",
      color: "ff7591",
      summary: "A fork of forcequitOS’s iOS sandbox research project.",
      heading: "Research scope",
      body: "The upstream project describes an iOS sandbox issue across releases of iOS 26 and 27. Its version notes reflect the original author’s report.",
      heading2: "Project contents",
      body2:
        "The fork contains the Xcode project, application sources, license and upstream documentation. The related Sandbox Lab takes a read-only approach to firmware research.",
      related: "ios-sandbox-lab",
      path: "M12 2 4 5v7q0 6 8 10 8-4 8-10V5ZM9 9a3 3 0 1 1 4 3l-1 1m0 3v.2",
      parent: "forcequitOS/worse_query",
    },
  }),
);
const entry = (r) => catalog.get(clean(r.name));
function category(r) {
  const note = entry(r);
  if (note) return note.type.startsWith("Minecraft") ? 2 : note.type.startsWith("iOS") ? 1 : 3;
  const terms = [r.name, r.description, ...(r.topics || [])].join(" ");
  if (/minecraft|mcbe|bedrock/i.test(terms)) return 2;
  if (
    /ios|iphone|swift|objective-c|sidestore|stic?k[-_]?jit|cyanide|misaka|coretrust|applejpeg|coregraphics/i.test(
      terms + " " + r.language,
    )
  )
    return 1;
  return 3;
}
const highlight = (r) => featured.find((f) => clean(f.name) === clean(r.name));
function language(name) {
  return name
    ? `<span class="lang" style="--color:${/^#[\da-f]{6}$/i.test(languageColors[name]) ? languageColors[name] : "#bcc9c3"}">${escapeHTML(name)}</span>`
    : "";
}
function relative(date) {
  const seconds = Math.max(0, (Date.now() - Date.parse(date)) / 1000);
  for (const [duration, unit] of [
    [31536000, "year"],
    [2592000, "month"],
    [604800, "week"],
    [86400, "day"],
    [3600, "hour"],
    [60, "minute"],
  ]) {
    if (seconds >= duration)
      return new Intl.RelativeTimeFormat("en").format(-Math.floor(seconds / duration), unit);
  }
  return "Just now";
}
function meta(r) {
  return `<div class="meta">${language(r.language)}<span>${icon("star")}${r.stargazers_count} ${r.stargazers_count === 1 ? "star" : "stars"}</span><time datetime="${escapeHTML(r.updated_at)}" title="Updated ${escapeHTML(new Date(r.updated_at).toLocaleString())}">${relative(r.updated_at)}</time></div>`;
}
function resources(r, card = false) {
  const url = profile + "/" + encodeURIComponent(r.name);
  const link = (url, text) => `<a href="${escapeHTML(url)}">${text} ${icon("out")}</a>`;
  let site = "";
  try {
    const u = new URL(r.name === "Paperword" ? "https://nnnnnnn274.github.io/Paperword/" : r.homepage);
    if (u.protocol === "https:" || u.protocol === "http:")
      site = link(
        u.href,
        r.name === "Paperword"
          ? "Open Paperword"
          : u.hostname === "support.apple.com"
            ? "Apple advisory"
            : u.hostname === "discord.gg"
              ? "Community"
              : "Website",
      );
  } catch {}
  return `<div class="resources">${card ? '<a href="' + projectURL(r.name) + '">View project ' + icon("down", "right") + "</a>" : ""}${link(url, "GitHub")}${r.name === "Stickjit-" ? "" : link(url + "/releases", "Releases")}${card ? "" : site}</div>`;
}
function describe(r) {
  return escapeHTML(
    entry(r)?.summary ||
      highlight(r)?.description ||
      r.description ||
      `${r.fork ? "Forked" : "Public"} ${r.language || "GitHub"} repository by Nnnnnnn274.`,
  );
}
function projectTerms(r) {
  const n = entry(r);
  return n ? [n.title, n.summary, n.tags, n.type, n.parent].join(" ") : "";
}
function repoCard(r) {
  return `<article class="repo"><div class="card-top">${projectMark(r)}<h3><a href="${projectURL(r.name)}">${escapeHTML(entry(r)?.title || r.name)}</a></h3>${r.fork ? '<span class="fork">' + icon("fork") + "Fork</span>" : ""}</div><p>${describe(r)}</p>${meta(r)}${resources(r, true)}</article>`;
}
const reveal =
  "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal.unobserve(entry.target);
          if (!still())
            entry.target.animate(
              [
                { opacity: 0, transform: "translateY(16px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 480,
                delay: (Array.from(entry.target.parentNode.children).indexOf(entry.target) % 3) * 65,
                easing: "cubic-bezier(.16,1,.3,1)",
                fill: "backwards",
              },
            );
        }
      })
    : null;
$("#showcase").innerHTML = featured
  .map(
    (f, i) =>
      `<article class="project" style="--wash:${f.color}18;--glow:${f.color}33">${artwork(i)}<h3><a href="${projectURL(f.name)}">${f.title}</a></h3><a class="out" href="${profile}/${f.name}" aria-label="View ${f.title} on GitHub">${icon("out")}</a><p>${f.description}</p><div class="tags">${language(f.language)}<span>${f.tag}</span></div></article>`,
  )
  .join("");
document.querySelectorAll(".project, #detail, .intro").forEach((el) => visibleMotion.observe(el));
document.querySelectorAll("article").forEach((card) => reveal?.observe(card));
document.querySelectorAll(".project").forEach((card) => {
  let frame;
  card.onpointermove = (e) => {
    if (!pointer.matches || still()) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (still()) return;
      const bounds = card.getBoundingClientRect(),
        x = e.clientX - bounds.left,
        y = e.clientY - bounds.top;
      card.style.setProperty("--x", x + "px");
      card.style.setProperty("--y", y + "px");
      card.style.transform = `perspective(950px) rotateY(${(x / bounds.width - 0.5) * 7}deg) rotateX(${(0.5 - y / bounds.height) * 7}deg) translateY(-4px)`;
    });
  };
  card.onpointerleave = () => {
    cancelAnimationFrame(frame);
    card.style.transform = "";
  };
});
// Repository explorer state and rendering.
let repos = snapshot,
  filter = 0,
  limit = 9;
const query = $("#query"),
  sort = $("#sort"),
  results = $("#results");
$("#filters").innerHTML = categories
  .map((name, i) => `<button data-index="${i}">${escapeHTML(name)}</button>`)
  .join("");
function render(append = false) {
  const term = clean(query.value);
  const matches = repos.filter(
    (r) =>
      (!filter || category(r) === filter) &&
      clean(
        [
          r.name,
          r.description,
          highlight(r)?.title,
          highlight(r)?.description,
          projectTerms(r),
          r.language,
          ...(r.topics || []),
        ].join(" "),
      ).includes(term),
  );
  matches.sort(
    (a, b) =>
      (sort.value === "stars" && b.stargazers_count - a.stargazers_count) ||
      Date.parse(b.updated_at) - Date.parse(a.updated_at) ||
      a.name.localeCompare(b.name),
  );
  $("#filters")
    .querySelectorAll("button")
    .forEach((el, i) => el.setAttribute("aria-pressed", i === filter));
  $("#count").textContent = matches.length === 1 ? "1 repository" : matches.length + " repositories";
  const start = append ? results.children.length : 0;
  if (!append) {
    for (const card of results.children) reveal?.unobserve(card);
    results.replaceChildren();
  }
  results.insertAdjacentHTML("beforeend", matches.slice(start, limit).map(repoCard).join(""));
  if (!matches.length)
    results.innerHTML =
      '<div class="empty">No repositories found. <button id="reset">Clear filters</button></div>';
  else for (const card of Array.from(results.children).slice(start)) reveal?.observe(card);
  $("#more").hidden = limit >= matches.length;
  if (append) results.children[start]?.querySelector("a").focus({ preventScroll: true });
}
function changeFilter(i, clear = false) {
  filter = i;
  if (clear) query.value = "";
  limit = 9;
  render();
}
$("#filters").onclick = (e) => {
  if (e.target.matches("button")) changeFilter(Number(e.target.dataset.index));
};
$("#more").onclick = () => {
  limit += 9;
  render(true);
};
query.oninput = sort.onchange = () => changeFilter(filter);
results.addEventListener("click", (e) => {
  if (e.target.id === "reset") {
    changeFilter(0, true);
    query.focus();
  }
});
function stats(count, saved) {
  $("#stars").textContent = repos.reduce((n, r) => n + r.stargazers_count, 0);
  $("#total").textContent = count;
  const langs = Array.from(new Set(repos.map((r) => r.language).filter(Boolean))).sort();
  $("#languages").textContent = langs.length;
  $("#languages").parentElement.title = langs.join(", ");
  $("#source").textContent = saved ? "Saved GitHub snapshot" : "Live from GitHub";
  $("#source").classList.toggle("saved", saved);
}
// Keep the current list visible until all GitHub pages have arrived.
async function request(url, signal) {
  const response = await fetch(url, { signal, headers: { Accept: "application/vnd.github+json" } });
  if (!response.ok) throw Error("GitHub unavailable");
  return response.json();
}
let refreshing = false;
async function refresh() {
  if (refreshing) return;
  refreshing = true;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const user = request(api, controller.signal).catch(() => null);
    const list = new Map();
    for (let page = 1; ; page++) {
      const rows = await request(
        api + "/repos" + (page === 1 ? "" : "?page=" + page),
        controller.signal,
      );
      if (
        !Array.isArray(rows) ||
        rows.some(
          (r) =>
            !r.name ||
            !Number.isInteger(r.stargazers_count) ||
            !Number.isFinite(Date.parse(r.updated_at)),
        )
      )
        throw Error("Invalid repository response");
      const previous = list.size;
      rows.forEach((r) => list.set(r.name, r));
      if (rows.length < 30) break;
      if (list.size === previous) throw Error("Repeated page");
    }
    const info = await user;
    if ((!info && !list.size) || info?.public_repos > list.size) throw Error("Incomplete listing");
    repos = [...list.values()];
    stats(info?.public_repos === repos.length ? info.public_repos : repos.length, false);
    render();
    if (!detail.hidden) {
      const current = repos.find((r) => projectURL(r.name) === location.hash);
      if (current && $("#project-stats")) $("#project-stats").innerHTML = meta(current);
      else if (current) route();
    }
    if (palette.open) commands();
  } catch {
    stats(repos.length, true);
  } finally {
    clearTimeout(timeout);
    refreshing = false;
  }
}
// A fragment URL works on GitHub Pages without a rewrite rule.
const detail = $("#detail"),
  palette = $("#palette"),
  command = $("#command"),
  options = $("#options");
const homeTitle = document.title;
function projectURL(name) {
  return "#project/" + encodeURIComponent(name);
}
function projectMark(r) {
  const note = entry(r);
  return note
    ? `<svg class="project-mark" aria-hidden="true" viewBox="0 0 24 24" style="color:#${note.color}"><path d="${note.path}"/></svg>`
    : icon("book");
}
function findRepo(name) {
  return (
    repos.find((r) => clean(r.name) === clean(name)) ||
    snapshot.find((r) => clean(r.name) === clean(name))
  );
}
function inspect(name) {
  location.hash = projectURL(name);
}
function showProject(r) {
  const note = entry(r),
    name = escapeHTML(r.name),
    title = escapeHTML(note?.title || r.name);
  const color = "#" + (note?.color || "34d399");
  const index = featured.indexOf(highlight(r));
  const image =
    index >= 0
      ? artwork(index).replace(/(glass|rim|blur|face)([01])/g, "detail-$1$2")
      : `<div class="orb" aria-hidden="true"><div>${projectMark(r)}</div></div>`;
  const related = note && findRepo(note.related);
  const repoURL = profile + "/" + encodeURIComponent(r.name);
  const source = note?.source
    ? repoURL +
      "/blob/" +
      (r.name === "minecraft-ios-mod" ? "master" : "main") +
      "/" +
      encodeURIComponent(note.source)
    : repoURL + "#readme";
  const tags = (note?.tags.split(",") || r.topics || [])
    .map((t) => `<span>${escapeHTML(t)}</span>`)
    .join("");
  const parent = note?.parent;
  const link = (url, label) => `<a href="${escapeHTML(url)}">${escapeHTML(label)} ${icon("out")}</a>`;
  document.title = (note?.title || r.name) + " — Infern0Ware";
  detail.style.setProperty("--accent", color);
  detail.style.setProperty("--glow", color + "38");
  detail.innerHTML = `
<div class="trail"><a href="#repositories">${icon("down", "back")} Repositories</a><button id="share">Copy project link ${icon("layers")}</button></div>
<div class="cover">
<div class="cover-text">
<div class="eyebrow">${escapeHTML(note?.type || categories[category(r)])}${r.fork ? '<span class="fork">' + icon("fork") + "Fork</span>" : ""}</div>
<h1 tabindex="-1" id="project-title">${title}</h1>
<p>${describe(r)}</p>
<div class="tags">${tags}</div></div>
<div class="cover-art">${image}</div></div>
<div class="project-bar"><div id="project-stats">${meta(r)}</div>${resources(r)}</div>
<div class="project-grid">
<div class="story">${note ? `<h2>${note.heading}</h2><p>${note.body}</p><h2>${note.heading2}</h2><p>${note.body2}</p>` : `<h2>Project overview</h2><p>Visit the GitHub repository for the latest documentation, changes and release notes.</p>`}</div>
<aside><h2>Project links</h2>
${link(repoURL, "Nnnnnnn274/" + r.name)}
${note && r.name !== "Stickjit-" && r.name !== "nnnnnnn274.github.io" ? link(source, note.source || "Read the README") : ""}
${parent ? link("https://github.com/" + parent, "Upstream · " + parent) : ""}
${related ? `<a class="related" href="${projectURL(related.name)}">${projectMark(related)}<span><small>Related project</small>${escapeHTML(entry(related)?.title || related.name)}</span>${icon("down", "right")}</a>` : ""}
</aside></div>`;
  $("#share").onclick = () => copy(location.href, "Project link copied");
}
function route() {
  let name = "";
  if (location.hash.startsWith("#project/")) {
    try {
      name = decodeURIComponent(location.hash.slice(9));
    } catch {}
  }
  const r = name && findRepo(name);
  const wasOpen = !detail.hidden;
  for (const section of document.querySelectorAll("main > section")) section.hidden = !!name;
  detail.hidden = !name;
  if (name) {
    if (r) showProject(r);
    else
      detail.innerHTML =
        '<div class="empty"><h2>Project unavailable</h2><p>This project may have moved or been renamed.</p><a href="#repositories">Browse repositories</a></div>';
    window.scrollTo({ top: 0, behavior: "instant" });
    $("#project-title")?.focus({ preventScroll: true });
  } else if (wasOpen) {
    document.title = homeTitle;
    detail.replaceChildren();
    const target = document.getElementById(location.hash.slice(1)) || document.body;
    const origin = history.state?.projectOrigin;
    if (origin) {
      window.scrollTo({ top: history.state.y, behavior: "instant" });
      const link = Array.from(document.querySelectorAll("main > section h3 a")).find(
        (a) =>
          a.hash === origin &&
          a.getBoundingClientRect().top >= 0 &&
          a.getBoundingClientRect().top < innerHeight,
      );
      link?.focus({ preventScroll: true });
      history.replaceState(null, "");
    } else {
      target.scrollIntoView({ behavior: "instant" });
      if (target !== document.body) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    }
  }
  activeSection();
}
// Keep the scroll position and keyboard focus when returning from a project.
document.addEventListener("click", (event) => {
  const link = event.target.closest('main > section a[href^="#project/"]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  history.replaceState({ projectOrigin: link.hash, y: scrollY }, "");
});
$('footer a[href="#top"]').onclick = (event) => {
  if (detail.hidden) return;
  event.preventDefault();
  window.scrollTo({ top: 0 });
  $("#project-title")?.focus({ preventScroll: true });
};
window.addEventListener("hashchange", route);
palette.querySelector(".close").onclick = () => palette.close();
palette.addEventListener("click", (e) => {
  if (e.target !== palette) return;
  const r = palette.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    palette.close();
});
let toastTimer;
async function copy(value = profile, message = "GitHub profile link copied") {
  try {
    await navigator.clipboard.writeText(value);
    $("#toast").textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($("#toast").textContent = ""), 2500);
  } catch {
    window.prompt("Copy link", value);
  }
}
function jump(id) {
  const target = document.getElementById(id);
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  location.hash = id;
  target.scrollIntoView();
}
let choices = [],
  selected = 0;
function commands() {
  const term = clean(command.value);
  choices = [
    ["layers", "Jump to featured projects", () => jump("featured")],
    ["book", "Jump to repositories", () => jump("repositories")],
    ["code", "Jump to tech stack", () => jump("stack")],
    ["github", "Copy GitHub profile link", copy],
    ...(reduced.matches ? [] : [["layers", motionButton.title, () => motionButton.click()]]),
    ...categories.map((label, i) => [
      "search",
      "Filter repositories · " + label,
      () => {
        changeFilter(i, true);
        jump("repositories");
      },
    ]),
    ...repos
      .slice()
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .map((r) => [
        "book",
        "Open " + (entry(r)?.title || r.name),
        () => inspect(r.name),
        projectTerms(r) + " " + r.name,
      ]),
  ].filter((item) => clean(item[1] + " " + (item[3] || "")).includes(term));
  options.innerHTML =
    choices
      .map(
        ([symbol, label], i) =>
          `<div class="option" role="option" id="option-${i}" data-id="${i}">${icon(symbol)}${escapeHTML(label)}</div>`,
      )
      .join("") || '<div class="empty">No matching commands or projects.</div>';
  selectOption(0);
}
function selectOption(index, scroll = true) {
  command.removeAttribute("aria-activedescendant");
  if (!choices.length) return;
  selected = (index + choices.length) % choices.length;
  Array.from(options.children).forEach((el, i) => el.setAttribute("aria-selected", selected === i));
  const active = options.children[selected];
  command.setAttribute("aria-activedescendant", active.id);
  if (scroll) active.scrollIntoView({ block: "nearest" });
}
function execute(i) {
  if (!choices[i]) return;
  palette.close();
  choices[i][2]();
}
options.onmousemove = (e) => {
  if (!e.movementX && !e.movementY) return;
  const el = e.target.closest(".option");
  if (el) selectOption(Number(el.dataset.id), false);
};
options.onclick = (e) => {
  const el = e.target.closest(".option");
  if (el) execute(Number(el.dataset.id));
};
command.oninput = commands;
command.onkeydown = (e) => {
  if (e.isComposing) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    selectOption(selected + (e.key === "ArrowDown" ? 1 : -1));
  } else if (e.key === "Enter") {
    e.preventDefault();
    execute(selected);
  }
};
function toggle() {
  if (palette.open) return palette.close();

  command.value = "";
  palette.showModal();
  commands();
  command.focus();
}
$("#quick").onclick = toggle;
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (!e.repeat) toggle();
  }
});
const links = Array.from(document.querySelectorAll(".links a"));
const reading = $(".reading");
function activeSection() {
  const range = document.documentElement.scrollHeight - innerHeight;
  reading.style.transform = "scaleX(" + Math.max(0, Math.min(1, scrollY / Math.max(1, range))) + ")";
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const current = !detail.hidden
    ? links[1]
    : bottom
      ? links.at(-1)
      : links.filter((a) => $(a.hash).getBoundingClientRect().top <= 155).at(-1);
  for (const link of links) {
    link.classList.toggle("active", link === current);
    if (link === current) {
      if (!link.hasAttribute("aria-current")) link.setAttribute("aria-current", "location");
    } else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", activeSection, { passive: true });
new ResizeObserver(activeSection).observe(document.body);
window.addEventListener("online", refresh);
setInterval(() => {
  for (const time of document.querySelectorAll("time")) time.textContent = relative(time.dateTime);
}, 60000);
stats(snapshot.length, true);
render();
route();
refresh();
