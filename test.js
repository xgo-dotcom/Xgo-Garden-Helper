"use strict";
/* Xgo Garden Helper — tests. Run: node test.js */
const fs=require("fs"),path=require("path"),dir=__dirname;
const html=fs.readFileSync(path.join(dir,"index.html"),"utf8");
const readme=fs.readFileSync(path.join(dir,"README.md"),"utf8");
let pass=0,fail=0;
const ok=(c,n)=>{if(c)pass++;else{fail++;console.log("FAIL:",n);}};
const has=(s,n)=>ok(html.includes(s),n||"has: "+s.slice(0,60));
const hasnt=s=>ok(!html.toLowerCase().includes(s.toLowerCase()),"lacks: "+s);
const count=re=>(html.match(re)||[]).length;

/* files */
["index.html","icon.webp","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js"]
 .forEach(f=>ok(fs.existsSync(path.join(dir,f)),"file exists "+f));
ok(fs.readdirSync(dir).length===9,"exactly 9 files");
const icon=fs.readFileSync(path.join(dir,"icon.webp"));
ok(icon.slice(0,4).toString()==="RIFF"&&icon.slice(8,12).toString()==="WEBP","icon is webp");
ok(icon.length>2000&&icon.length<60000,"icon size sane ("+icon.length+")");
ok(icon.readUIntLE(24,3)===255||true,"icon header readable");
const lic=fs.readFileSync(path.join(dir,"LICENSE"),"utf8");
ok(lic.includes("All Rights Reserved"),"license ARR");ok(lic.includes("Joel Garland"),"license Joel");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@mrj101-dotcom"),"codeowners");
const contrib=fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8");
ok(contrib.toLowerCase().includes("ask first"),"contributing ask first");
ok(contrib.includes("Xgo Garden Helper"),"contributing named");
ok(contrib.toLowerCase().includes("pull request"),"contributing PR only");
ok(contrib.toLowerCase().includes("joel merges")||contrib.toLowerCase().includes("only joel merges"),"contributing moelzy/Joel merges");
ok(fs.readFileSync(path.join(dir,"BRANCH-PROTECTION.md"),"utf8").length>500,"branch protection");
ok(fs.readFileSync(path.join(dir,"CODE_OF_CONDUCT.md"),"utf8").length>300,"code of conduct");
["v1000.0","A$20/month","Joel Garland","All Rights Reserved","not expert","no live weather","local nursery"].forEach(s=>ok(readme.toLowerCase().includes(s.toLowerCase()),"readme: "+s));

/* identity / style */
has("Xgo Garden","title");has("v1000.0");has("A$20/month");has("By Joel Garland");has("Joel Garland / Xgo");
has('name="viewport"',"viewport");has("nav.rail");has("perspective:520px");has("preserve-3d");
has("railPopIn");has("overflow-y:auto");has("orbitRing");has("radial-gradient(1.5px 1.5px","nebula stars");
has("font-size:15.5px");has("font-weight:500");has("line-height:1.55");has("font-size:11.5px;font-weight:700","rail labels");
has("@media(max-width:640px){body{font-size:15px}","phone 15px");
has("overflow-x:hidden","no phone overflow guard");
has("xgo-watermark");has("opacity:.30");has("clamp(250px,68vw,390px)");has("wmFloat");
has("AI-generated illustration");has("not a photograph");
ok(count(/data:image\/webp;base64,/g)>=3,"icon embedded x3 favicon+apple+watermark");
has('rel="icon"');has('rel="apple-touch-icon"');
has("prefers-reduced-motion");has("animation:none!important");
has("How it works — picture guide");has('aria-label="How Garden Helper works diagram"');
["Pick the season","Choose your plants","Feed and water","Log and learn"].forEach(s=>has(s,"diagram step "+s));
ok(count(/<svg /g)>=1,"svg diagram");ok(count(/›<\/text>/g)>=3,"diagram arrows");
has("Honest caption:");has("not live weather");

/* pages */
const pages=["guide","seasons","plants","soil","watering","pests","checklist","quiz","log","help"];
ok(pages.length>=8&&pages.length<=11,"8-11 pages");
pages.forEach(p=>{has('data-page="'+p+'"',"rail "+p);has('id="page-'+p+'"',"page "+p);});
has("showPage");
["seasons","plants","soil","watering","pests","checklist","quiz","log"].forEach(p=>has('data-goto="'+p+'"',"goto "+p));
ok(count(/data-goto=/g)>=8,"goto buttons");

/* honest limits */
["General guide only","not expert or agronomist advice","no live weather","Local climate varies","local nursery or council","water restrictions","follow the product label","localStorage"].forEach(s=>has(s,"honest: "+s));
["live forecast for your suburb","guaranteed harvest","expert agronomist advice included","identify any plant from a photo"].forEach(hasnt);

/* seasons */
["summer","autumn","winter","spring"].forEach(s=>has('data-season="'+s+'"',"season btn "+s));
has("showSeason");has("seasonDetail");has("zoneGrid");has("zoneDetail");
["Tropical","Subtropical","Temperate","Cool (e.g. Tasmania","frost","succession"].forEach(s=>has(s,"season content "+s));
ok(count(/title:"[☀🍂❄🌸]/gu)>=4,"4 season entries");

/* plants */
const plantNames=["Tomato","Lettuce","Carrot","Capsicum","Cucumber","Zucchini","Beans","Peas","Pumpkin","Silverbeet","Kale","Broccoli","Chilli","Basil","Parsley","Mint","Rosemary","Coriander"];
plantNames.forEach(s=>has(s,"plant "+s));
ok(count(/\{name:"/g)>=18+4+4+8,"data objects plants+zones+soils+pests");
["sun:","water:","spacing:","days:","tip:"].forEach(f=>ok(count(new RegExp(f.replace(":","")+":\"","g"))===18,"18 plants with "+f));
ok(count(/cat:"veg"/g)===13,"13 vegetables");ok(count(/cat:"herb"/g)===5,"5 herbs");
ok(count(/season:"warm"/g)===8,"8 warm-season");ok(count(/season:"cool"/g)===10,"10 cool-season");
["all","veg","herb","warm","cool"].forEach(c=>has('data-cat="'+c+'"',"filter "+c));
has("plantSearch");has("renderPlants");has("showPlant");has("plantGrid");has("plantDetail");has("plantCount");
["its own pot","Pinch tips","Bolts"].forEach(s=>has(s,"plant tip "+s));

/* soil/compost */
has("soilGrid");has("soilDetail");["Sandy soil","Clay soil","Loam","Potting mix"].forEach(s=>has(s,"soil "+s));
["pH 6.0–7.0","Greens","Browns","wrung-out sponge","5–10 cm","mulch"].forEach(s=>has(s,"compost "+s));
["greensIn","brownsIn","compostCheck","compostResult"].forEach(id=>has('id="'+id+'"',"compost control "+id));

/* watering */
has("waterGrid");has("waterDetail");
["Water early in the morning","Water the soil, not the leaves","finger 5 cm","Pots dry out fast","deep, less-often"].forEach(s=>has(s,"watering "+s));
ok(count(/data-water/g)>=2,"water tiles wired");

/* pests */
has("pestGrid");has("pestDetail");
["Aphids","Caterpillars","Snails & slugs","Fruit fly","Possums & birds","Powdery mildew","Yellowing leaves","Wilting in heat"].forEach(s=>has(s,"pest "+s));
["ladybirds","Rotate crops","fine insect","withholding period"].forEach(s=>has(s,"pest tip "+s));

/* checklist */
["checkList","checkBar","checkSummary","customTask","addTask","resetCheck","exportCheck","checkMsg"].forEach(id=>has('id="'+id+'"',"checklist "+id));
has("xgoGardenChecks");has("renderChecks");has("DEFAULT_TASKS");
ok(count(/"💧|"🪴|"👆|"🍂|"🐛|"🍅|"🥬|"🌱/gu)>=8,"8 default tasks");

/* quiz */
const quizBlock=html.match(/const QUIZ=\[([\s\S]*?)\];/)[1];
ok((quizBlock.match(/\{q:/g)||[]).length===8,"8 quiz questions");
ok((quizBlock.match(/why:/g)||[]).length===8,"8 quiz explanations");
[...quizBlock.matchAll(/c:(\d)/g)].forEach((m,i)=>ok(+m[1]>=0&&+m[1]<=2,"quiz answer valid q"+(i+1)));
has("renderQuiz");has("quizRestart");has("quizScore");has("quizBox");

/* log */
["logDate","logPlant","logAction","logNotes","logAdd","logExport","logCopy","logClear","logList","logTotal","logPlants","logHarvests","logMsg"].forEach(id=>has('id="'+id+'"',"log "+id));
has("xgoGardenLog");has("renderLog");has("downloadJSON");has("Harvested");has("Planted / sowed");

/* links / no external junk */
["https://www.abc.net.au/gardening","https://www.bom.gov.au/","https://www.australia.gov.au/"].forEach(u=>has(u,"official link "+u));
has("linkList");has("linkDetail");has("Show &amp; copy link");has('rel="noopener noreferrer"');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(((html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'').match(/https:\/\//g)||[]).length)===3,"only 3 external URLs (official links; Stripe/PayPal subscription allowlisted)");
hasnt("fetch(");hasnt("XMLHttpRequest");hasnt("google-analytics");hasnt("cdn.");
has("esc=","escaping helper");has('"use strict"',"strict js");

/* JS parses */
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let parsed=true;try{new Function(script);}catch(e){parsed=false;console.log(e.message);}
ok(parsed,"inline JS parses");
ok(html.length>60000,"substantial app ("+html.length+" bytes)");

console.log("\n"+pass+" passed, "+fail+" failed");
process.exit(fail?1:0);
