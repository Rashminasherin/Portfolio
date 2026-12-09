export interface Card {
  id: string; kind: "project" | "role" | "cert" | "skills" | "nums" | "contact";
  feat?: number; badge?: string; date?: string; k: string; n: string; s: string; status?: string;
  g?: [string, string]; b: string[]; t: string[]; flow?: string[]; items?: any;
}
export const EMAIL = "rashminasherin03@gmail.com";
export const GITHUB = "https://github.com/Rashminasherin";

export const CARDS: Card[]=[
{id:"hsb",kind:"project",feat:1,badge:"New",date:"9 Dec 2026",k:"Project",n:"Happy Smart Bazaar 3D Store",s:"Walk-through virtual supermarket",status:"In development",g:["#ffe3b8","#ffb84d"],
 b:["3D e-commerce site for a supermarket in Kumbakonam.","Walk-through virtual store concept: shoppers move through aisles instead of scrolling a plain list.","A mascot guide leads visitors, and a flying 3D basket follows their shopping.","Scroll-driven homepage intro. The code lives in a GitHub repository named E-commerce."],t:["3D web","E-commerce","Scroll animation"],flow:["Homepage intro","Virtual aisles","Mascot guide","Flying basket"]},
{id:"port",kind:"project",feat:1,badge:"New",date:"9 Dec 2026",k:"Project",n:"3D Portfolio Website",s:"The site you are on",status:"Prototype",g:["#d7e6ff","#7aa2ff"],
 b:["Interactive portfolio built with WebGL: a deck of cards that rearranges into six layouts.","Flare, prism and bend distortion, a command palette, keyboard shortcuts and a pipeline simulator.","Respects reduced motion and still works as a normal page without 3D."],t:["Three.js","WebGL","JavaScript"],flow:["Scroll","Layout","Distortion","Card details"]},
{id:"imp",kind:"project",feat:1,badge:"Updated",date:"8 Dec 2026",k:"Project",n:"Product Data Imports",s:"4,900 rows, 161 columns",status:"Client work",g:["#e0ddff","#a99dff"],
 b:["Two-pass streaming imports that avoid running out of memory.","Per-language translation imports through scheduled actions.","Runs through cron to avoid HTTP timeouts, with SKU resolution on templates and variants.","Fixed row misalignment by reading explicit column ranges."],t:["Python","Scheduled actions","XLSX","i18n"],flow:["Spreadsheet","Stream rows","Resolve SKUs","Write to PIM"]},
{id:"shop",kind:"project",feat:1,k:"Project",n:"Shopify Connector",s:"GraphQL sync with cost-aware throttling",status:"Audit pass",g:["#d7f0df","#7fcf9f"],
 b:["GraphQL-only connector with cost-based throttle backoff and a sync job queue.","OAuth 2.0 and an eight-step guided setup wizard.","Pushes attributes, metafields, translations, media and categories; pulls SEO fields, vendor, tags and options back.","Audit-driven fixes for variant images, option parsing and translation scopes."],t:["Odoo 19","Python","GraphQL","OAuth 2.0"],flow:["PIM record","Map attributes","GraphQL push","Shopify"]},
{id:"amz",kind:"project",feat:1,k:"Project",n:"Amazon Connector",s:"Amazon SP-API for OdooPIM",status:"In progress",g:["#ffe6c4","#ffb066"],
 b:["Extending an existing Odoo 19 module into a two-way Amazon SP-API connector.","Same setup and sync experience as the Shopify connector.","Tested in validation-only mode, so nothing is published to Amazon."],t:["Odoo 19","Amazon SP-API","Python"],flow:["PIM record","Product type schema","SP-API validate","Amazon"]},
{id:"ebay",kind:"project",k:"Project",n:"eBay Connector",s:"eBay REST APIs, sandbox tested",status:"Sandbox tested",g:["#d9e4ff","#86a4ff"],
 b:["Odoo connector for OdooPIM built on the eBay REST APIs.","Merchant location create, read, update and delete tested against the eBay sandbox.","Part of the multi-channel plan alongside Amazon and WooCommerce."],t:["Odoo 19","eBay REST","Python"],flow:["PIM record","Inventory item","REST call","eBay"]},
{id:"mag",kind:"project",k:"Project",n:"Magento Connector",s:"Attributes, families and categories",status:"Delivered",g:["#ffd8cf","#ff927a"],
 b:["Attribute, family and category sync from PIM to Magento.","Multi-strategy and fuzzy matching so existing Magento attributes are reused.","Background job queue instead of blocking HTTP calls; fixed savepoint and serialization bugs."],t:["Odoo 19","Python","Magento API"],flow:["PIM family","Match attribute set","Queue job","Magento"]},
{id:"scr",kind:"project",feat:1,k:"Project",n:"Smart Scraper and AI",s:"AI matching, enrichment and OCR",status:"Delivered",g:["#ccf3ef","#5fd4cb"],
 b:["Smart scraper with AI attribute matching and duplicate image detection.","Async AI enrichment pipeline with Groq and Trigger.dev.","Sales bot that reads mat layout PDFs with OpenAI Vision OCR and creates BOMs and orders."],t:["Python","OWL","Groq","OpenAI Vision"],flow:["Scrape page","Match attributes","AI enrich","Review"]},
{id:"vote",kind:"project",k:"Earlier project",n:"Voting Application",s:"Django web app for secure polls",status:"Completed",g:["#f1f1c6","#d6d669"],
 b:["Web platform where users cast votes on topics or polls securely and efficiently.","Built with the Django framework."],t:["Python","Django","HTML","CSS","Node.js"],flow:["Create poll","Cast vote","Count","Results"]},
{id:"img",kind:"project",k:"Earlier project",n:"Image Recognition on IBM Cloud",s:"Watson visual recognition app",status:"Completed",g:["#ffdcee","#ff9cc9"],
 b:["Analyses, classifies and recognises images using IBM Watson AI and machine learning, hosted on IBM Cloud."],t:["Python","IBM Cloud","Numpy","HTML","CSS"],flow:["Upload image","Watson analysis","Classify","Show labels"]},
{id:"role",kind:"role",feat:1,k:"Experience",n:"Junior Odoo Developer",s:"Navabrind IT Solutions",date:"Jul 2025 to now",status:"Current role",
 b:["Develop and maintain OdooPIM modules on Odoo 19 with Python, OWL, XML views and SCSS.","Build channel connectors that sync attributes, families, categories, media and translations.","Write streaming import scripts and cron-run scheduled actions for large product catalogues.","Add multilingual support and locale-aware channel values.","Fix core module bugs and handle breaking changes in the Odoo 17 to 19 migration.","Build AI-assisted features: attribute matching, content enrichment and an OCR sales bot."],t:["Odoo 19","OWL","Python","SCSS"]},
{id:"cloud",kind:"cert",k:"Internship",n:"Cloud Computing Training",s:"SD Pro Solutions",date:"Jul to Aug 2024",b:["Training program in cloud computing."],t:["IBM Cloud"]},
{id:"cyber",kind:"cert",k:"Internship",n:"Cyber Security Implant Training",s:"Ozone Cyber Security, Trichy",date:"Aug 2023",b:["Implant training program in cyber security."],t:[]},
{id:"edu",kind:"cert",feat:1,k:"Education",n:"BE Computer Science and Engineering",s:"Arasu Engineering College, Kumbakonam",date:"2021 to 2025",b:["CGPA 8.5 (85%).","NSS student volunteer, 2021 to 2025.","HSLC 87% and SSLC 86%, St. Annes Matriculation Higher Secondary School."],t:[]},
{id:"res",kind:"cert",k:"Latest",n:"Resume Refresh",s:"Experience and OdooPIM skills added",date:"9 Dec 2026",badge:"New",b:["Added the Junior Odoo Developer role at Navabrind IT Solutions.","Added OdooPIM developer skills and a professional projects section."],t:[]},
{id:"sk1",kind:"skills",feat:1,k:"Toolkit",n:"Odoo and OdooPIM",s:"The core stack",items:["Odoo 19","OWL","ORM","QWeb","SCSS","i18n","Cron jobs","Record rules"],b:["The stack I use every day on OdooPIM modules."],t:["Odoo 19","OWL","Scheduled actions","i18n","SCSS"]},
{id:"sk2",kind:"skills",k:"Toolkit",n:"Integrations",s:"Talking to sales channels",items:["GraphQL","OAuth 2.0","SP-API","eBay REST","Magento API","Job queues"],b:["Channel connectors with throttling, retries and background jobs."],t:["GraphQL","OAuth 2.0","Amazon SP-API","eBay REST","Magento API"]},
{id:"sk3",kind:"skills",k:"Toolkit",n:"Languages and Web",s:"Beyond Odoo",items:["Python","JavaScript","React","HTML","CSS","Django","FastAPI","PHP","MySQL","PostgreSQL"],b:["General web and data skills from study and projects."],t:["Python","JavaScript","React","HTML","CSS","Django","FastAPI","PHP","MySQL","PostgreSQL"]},
{id:"nums",kind:"nums",feat:1,k:"By the numbers",n:"The work in numbers",s:"From the OdooPIM projects",items:[["4","channel connectors"],["4,900","products per import"],["161","columns per import"],["39","translation files"]],b:["Figures from my OdooPIM connector, import and translation work."],t:[]},
{id:"hi",kind:"contact",feat:1,k:"Contact",n:"Say hello",s:"rashminasherin03@gmail.com",b:["Open to Odoo and OdooPIM roles and projects.","Based in Kumbakonam, Tamil Nadu."],t:[]}
];
export const N=CARDS.length;
export const FILTERS: [string,(c:Card)=>boolean][]=[["Featured",(c:Card)=>{return !!c.feat}],["Projects",(c:Card)=>{return c.kind==="project"}],["Journey",(c:Card)=>{return c.kind==="role"||c.kind==="cert"}],["Toolkit",(c:Card)=>{return c.kind==="skills"||c.kind==="nums"}],["All",()=>true]];
export const LATEST=["hsb","port","res","imp"];
export const CHANNELS=[
{n:"Shopify",l:["Mapping attributes to metafields","Pushing through GraphQL with cost-aware throttling","Registering translations and media"]},
{n:"Amazon",l:["Mapping attributes to the product type schema","Submitting through SP-API (validation only)","Reading back the issues report"]},
{n:"eBay",l:["Mapping to inventory item aspects","Calling the eBay REST inventory API","Confirming the offer is ready"]},
{n:"Magento",l:["Matching the attribute set and family","Syncing the category tree","Queuing the export as a background job"]}
];
export const STAGES=["Import","Validate","Enrich","Approve","Publish"];
export const SKILLS=[
{g:"Odoo / OdooPIM",t:["Odoo 19","OWL","Scheduled actions","i18n","SCSS"]},
{g:"Integrations",t:["GraphQL","OAuth 2.0","Amazon SP-API","eBay REST","Magento API"]},
{g:"Languages and web",t:["Python","JavaScript","React","HTML","CSS","Django","Node.js","FastAPI","PHP","MySQL","PostgreSQL"]},
{g:"Data, AI and cloud",t:["XLSX","Groq","OpenAI Vision","IBM Cloud","Numpy","Three.js","WebGL"]}
];
export const PRESETS=["Ring","Carousel","Grid","Roll","Field","Trails"];
export const DISTS=["Off","Flare","Prism","Bend"];
export const SEC_IDS=["home","showcase","latest","about","experience","lab","skills","contact"];
export const SEC_NAMES=["Home","Showcase","Latest","About","Experience","Lab","Skills","Contact"];
export const SEC_CFG: {p:number;x?:number;y:number;s:number}[]=[{p:0,y:-2.6,s:1.2},{p:-1,x:1.3,y:.1,s:.8},{p:1,y:-2.4,s:.85},{p:4,y:0,s:1},{p:5,x:4.6,y:0,s:.95},{p:3,y:0,s:.95},{p:2,y:0,s:.9},{p:0,y:-1.0,s:.9}];
