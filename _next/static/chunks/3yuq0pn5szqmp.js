(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,45442,51676,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(8354),e=a.i(30179),f=a.i(75539);function g(a){let b=[];for(let c of a.replace(/\r/g,"").split(/\n\s*\n/)){let a=c.split("\n").map(a=>a.trim()).filter(Boolean);for(;a[0]?.startsWith("## ");)b.push({type:"heading",text:a.shift().slice(3)});a.length&&(a.every(a=>a.startsWith("- "))?b.push({type:"list",items:a.map(a=>a.slice(2))}):a.every(a=>/^\|.*\|$/.test(a))?b.push({type:"table",rows:a.map(a=>a.slice(1,-1).split("|").map(a=>a.trim()))}):a[0].startsWith("> ")?b.push({type:"small",text:a.map(a=>a.replace(/^> /,"")).join(" ")}):b.push({type:"text",text:a.join(" ")}))}return b}let h=a=>a.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https:\/\/|\/(?!\/))[^\s)]*\))/).filter(Boolean).map(a=>{let b=/^\[([^\]]+)\]\(((?:https:\/\/|\/(?!\/))[^\s)]*)\)$/.exec(a);return b?{text:b[1],href:b[2]}:/^\*\*[^*]+\*\*$/.test(a)?{text:a.slice(2,-2),bold:!0}:{text:a}});a.s(["H",0,h,"d",0,a=>`${Math.max(1,Math.round(a.split(/\s+/).length/200))} min`,"p",0,g],51676);let i=({text:a})=>h(a).map((a,d)=>a.href?(0,b.jsx)("a",{href:a.href,children:a.text},d):a.bold?(0,b.jsx)("strong",{children:a.text},d):(0,b.jsx)(c.Fragment,{children:a.text},d));a.s(["ContactDetails",0,function(){let{company:a}=(0,f.g)();return(0,b.jsxs)("dl",{children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:"Email"}),(0,b.jsx)("dd",{children:a.email?(0,b.jsx)("a",{href:`mailto:${a.email}`,children:a.email}):"Coming soon"})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:"Phone"}),(0,b.jsx)("dd",{children:a.phone?(0,b.jsx)("a",{href:(0,d.e)(a.phone),children:a.phone}):"Coming soon"})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:"Address"}),(0,b.jsx)("dd",{children:a.address||"Coming soon"})]})]})},"ContactLine",0,function(){let{email:a}=(0,f.g)().company;return a?(0,b.jsxs)(b.Fragment,{children:["Write to ",(0,b.jsx)("a",{href:`mailto:${a}`,children:a}),"."]}):(0,b.jsxs)(b.Fragment,{children:["Use the ",(0,b.jsx)("a",{href:"/contact/",children:"contact page"}),"."]})},"LatestPosts",0,function(){return(0,b.jsx)("ul",{children:(0,f.g)().posts.slice(0,4).map(a=>(0,b.jsx)("li",{children:(0,b.jsxs)("a",{href:(0,f.a)(a.page),children:[(0,b.jsx)("img",{src:(0,e.M)(a.photo[0],"w=640&h=480"),alt:a.photo[1],width:640,height:480,loading:"lazy"}),(0,b.jsxs)("span",{className:"news-meta",children:[a.topic," · ",(0,b.jsx)("time",{dateTime:a.date,children:(0,e.H)(a.date)})]}),(0,b.jsx)("strong",{children:a.title})]})},a.page))})},"PostBody",0,function({text:a}){return g(a).map((a,c)=>"heading"===a.type?(0,b.jsx)("h2",{children:a.text},c):"list"===a.type?(0,b.jsx)("ul",{className:"post-list",children:a.items.map((a,c)=>(0,b.jsx)("li",{children:(0,b.jsx)(i,{text:a})},c))},c):"table"===a.type?(0,b.jsxs)("table",{children:[(0,b.jsx)("thead",{children:(0,b.jsx)("tr",{children:a.rows[0].map((a,c)=>(0,b.jsx)("th",{scope:"col",children:a},c))})}),(0,b.jsx)("tbody",{children:a.rows.slice(1).map((a,c)=>(0,b.jsx)("tr",{children:a.map((a,c)=>c?(0,b.jsx)("td",{children:a},c):(0,b.jsx)("th",{scope:"row",children:a},c))},c))})]},c):(0,b.jsx)("p",{className:"small"===a.type?"small":void 0,children:(0,b.jsx)(i,{text:a.text})},c))},"RolesNow",0,function(){let a=(0,f.g)().roles.filter(a=>!a.sample).length;return(0,b.jsxs)("p",{children:[0===a?"There are no open roles right now.":1===a?"There is one open role right now.":`There are ${a} open roles right now.`," ","New roles across the group are listed on our careers page first."]})},"SampleRolesNote",0,function({children:a}){return(0,f.g)().roles.some(a=>a.sample)?(0,b.jsx)("p",{className:"sample-note",role:"note",children:a}):null}],45442)},54199,a=>{var b=a.i(43476),c=a.i(71645);let d={blur:10,opacity:.46,saturation:1.4,tint:"9 18 15",light:{warm:"#fff",mid:"#5fe0d2",far:"#3f74e6"},edge:1.5},e=({blur:a=d.blur,opacity:b=d.opacity}={})=>({"--glass-blur":`${a}px`,"--glass-opacity":b}),f=`
@property --light-x { syntax: '<percentage>'; inherits: true; initial-value: 28%; }
@property --light-y { syntax: '<percentage>'; inherits: true; initial-value: 0%; }
.glass-panel, .glass-tab, .glass-edge { --warm: ${d.light.warm}; --mid: ${d.light.mid}; --far: ${d.light.far}; }

/* The sheet */
.glass-panel, .glass-tab {
  --tint: linear-gradient(rgb(${d.tint} / var(--glass-opacity)), rgb(${d.tint} / calc(var(--glass-opacity) * 0.8)));
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(${d.saturation});
  backdrop-filter: blur(var(--glass-blur)) saturate(${d.saturation});
}
.glass-panel {
  background: radial-gradient(420px 220px at var(--light-x) var(--light-y), color-mix(in srgb, var(--mid) 20%, transparent), transparent), var(--tint);
  transition: --light-x 420ms cubic-bezier(0.22, 1, 0.36, 1), --light-y 420ms cubic-bezier(0.22, 1, 0.36, 1);
}
.glass-tab {
  position: absolute; inset: 0 0 auto; opacity: var(--glass, 0);
  background: radial-gradient(300px 84px at var(--x, 30%) 108%, color-mix(in srgb, var(--mid) 26%, transparent), transparent), var(--tint);
}

/* The edge of a panel: a border that only shows where the light falls */
.glass-panel::before {
  content: ''; position: absolute; inset: 0; border-radius: inherit; corner-shape: inherit; padding: ${d.edge}px; pointer-events: none;
  background:
    radial-gradient(340px at var(--light-x) var(--light-y), var(--warm), var(--mid) 24%, color-mix(in srgb, var(--far) 50%, transparent) 58%, transparent),
    radial-gradient(280px at calc(100% - var(--light-x)) calc(100% - var(--light-y)), rgb(255 255 255 / 0.7), color-mix(in srgb, var(--mid) 45%, transparent) 26%, transparent),
    rgb(255 255 255 / 0.2);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}

/* The edge of the tab: a drawn line, with a blurred copy under it for the bloom */
.glass-edge { position: absolute; left: 0; top: 0; opacity: var(--glass, 0); pointer-events: none; overflow: visible; }
.glass-edge path { fill: none; stroke-width: ${d.edge}; }
.glass-edge .bloom { stroke-width: 7; filter: blur(6px); opacity: 0.9; }
.glass-edge .l0 { stop-color: var(--warm); }
.glass-edge .l1 { stop-color: var(--mid); }
.glass-edge .l2 { stop-color: var(--far); }

@media (prefers-reduced-transparency: reduce) {
  .glass-panel, .glass-tab { background: #0f1715; -webkit-backdrop-filter: none; backdrop-filter: none; }
}
`,g=()=>(0,b.jsx)("style",{href:"ui-elements",precedence:"ui",children:f}),h=[["C",[1.08849323,0],[.837311,0],[.63149399,.074911]],["C",[.37282392,.16905899],[.16906013,.37282401],[.07491176,.63149399]],["C",[0,.837311],[0,1.08849299],[0,1.52866483]]],i=(a,b)=>a.slice().reverse().map(a=>({type:a.type,from:b(a.pts[a.pts.length-1]),pts:[...a.pts.slice(0,-1).reverse(),a.from].map(b)})),j=(a,b)=>a.map(a=>a.type+a.pts.map(([a,c])=>`${b(a)} ${b(c)}`).join(" ")).join(""),k=({a})=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("stop",{className:"l0",offset:"0",stopOpacity:a}),(0,b.jsx)("stop",{className:"l1",offset:".22",stopOpacity:.72*a}),(0,b.jsx)("stop",{className:"l2",offset:".58",stopOpacity:.24*a}),(0,b.jsx)("stop",{className:"l2",offset:"1",stopOpacity:"0"})]});a.s(["A",0,a=>({root:a,sheet:a.querySelector(".glass-tab"),svg:a.querySelector(".glass-edge"),edges:[...a.querySelectorAll(".glass-edge .edge")],light:a.querySelector("#glass-light"),echo:a.querySelector("#glass-echo")}),"H",0,function({root:a,sheet:b,edges:c,light:d,echo:e},f){let{width:g,left:k,shoulder:l,depth:m,reach:n,x:o,shown:p}=f,q=a=>a.toFixed(2),r=k-l,s=function(a,b,c,d){let e=Math.max(0,Math.min(d,(b-a)/2,(c-.5)/2)),f=e/1.52866483,g=b-2*e,j=([a,b])=>[g+(1.52866483-a)*f,.5+b*f],k=[{type:"L",from:[a,.5],pts:[[g,.5]]}],l=[g,.5];for(let[a,...b]of h)k.push({type:a,from:l,pts:b.map(j)}),l=k[k.length-1].pts[b.length-1];let m=k.slice(1);return c-.5>2*e+.01&&k.push({type:"L",from:l,pts:[[g+e,c-e]]}),k.concat(i(m,([a,b])=>[2*(g+e)-a,.5+c-b]))}(r,k,Math.max(.5,m),n),t=i(s,([a,b])=>[g-a,b]),u=`${q(r)} 0.5${j(s,q)}H${q(g-k)}${j(t,q)}`;for(let d of(b.style.height=`${Math.ceil(m)+1}px`,b.style.clipPath=`path("M${q(r)} -4L${u}V-4Z")`,b.style.setProperty("--x",`${q(o)}px`),a.style.setProperty("--glass",Math.min(1,1.4*p).toFixed(3)),c))d.setAttribute("d",`M-2 0.5L${u}H${g+2}`);d.setAttribute("cx",q(o)),d.setAttribute("cy",q(.8*m)),e.setAttribute("cx",q(g-o)),e.setAttribute("cy",q(.5*m))},"O",0,a=>(a-.5)/2,"U",0,function({as:a,blur:d,opacity:f,className:h="",style:i,children:j,...k}){let l=(0,c.useRef)(null);return(0,c.useEffect)(()=>{var a,b;let c,d=new AbortController;return a=l.current,b=d.signal,c=(b,c,d=a.getBoundingClientRect())=>{if(d.top>innerHeight||d.bottom<0)return;let e=(a,b)=>`${Math.min(105,Math.max(-5,a/b*100)).toFixed(1)}%`;a.style.setProperty("--light-x",e(b-d.left,d.width)),a.style.setProperty("--light-y",e(c-d.top,d.height))},matchMedia("(hover: hover) and (pointer: fine)").matches?addEventListener("pointermove",a=>c(a.clientX,a.clientY),{passive:!0,signal:b}):addEventListener("scroll",()=>{let b=a.getBoundingClientRect();c(b.left+b.width*(1-b.top/innerHeight),b.top,b)},{passive:!0,signal:b}),()=>d.abort()},[]),(0,b.jsxs)(a??"div",{ref:l,className:`glass-panel ${h}`,style:{...e({blur:d,opacity:f}),...i},...k,children:[(0,b.jsx)(g,{}),j]})},"Y",0,function({blur:a,opacity:c}){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(g,{}),(0,b.jsx)("div",{className:"glass-tab",style:e({blur:a,opacity:c})}),(0,b.jsxs)("svg",{className:"glass-edge","aria-hidden":"true",children:[(0,b.jsxs)("defs",{children:[(0,b.jsx)("radialGradient",{id:"glass-light",gradientUnits:"userSpaceOnUse",r:"380",children:(0,b.jsx)(k,{a:1})}),(0,b.jsx)("radialGradient",{id:"glass-echo",gradientUnits:"userSpaceOnUse",r:"300",children:(0,b.jsx)(k,{a:.7})})]}),(0,b.jsx)("path",{className:"edge bloom",stroke:"url(#glass-light)"}),(0,b.jsx)("path",{className:"edge",stroke:"url(#glass-echo)"}),(0,b.jsx)("path",{className:"edge",stroke:"url(#glass-light)"})]})]})}])},8354,a=>{a.s(["e",0,a=>`tel:${a.replace(/[^+\d]/g,"")}`,"o",0,{email:"",phone:"",address:"",social:{Instagram:"",LinkedIn:"",X:"",Facebook:"",YouTube:""}}])},38934,a=>{let b=new class{pending=null;hold(a){let b=a.catch(()=>{}).then(()=>{this.pending===b&&(this.pending=null)});this.pending=b}async settled(){for(;this.pending;)await this.pending;await new Promise(a=>{"requestIdleCallback"in window?requestIdleCallback(()=>a(),{timeout:300}):setTimeout(a,50)})}};a.s(["f",0,b])},30179,a=>{let b={"a-catalogue-without-a-checkout":`
## You buy from the store you choose

Each piece has a “Where to buy” list: the brand’s own store, other shops and marketplace searches. Your order, its delivery and any return are handled by that store, under its own terms.

## Prices come from the stores

They are read when a piece is added and can change at any time, so the store’s own price is the one that counts. The catalogue’s job is to show you where to look.

## Nobody pays for a place

Pieces are chosen by hand for their design, their materials and how well they’re made. The Selected Things doesn’t accept payment from brands to be included.
`,"what-1007-pieces-look-like":`
## Six collections, nearly even

The smallest collections, Technology and Timepieces, hold 166 pieces each. The largest, Objects, holds 172. Furniture and Lighting have 168 each, and Audio has 167.

The makers are less even. Nine makers fill the whole of Technology, while 30 share Objects.

| Collection | Pieces | Makers |
| Furniture | 168 | 14 |
| Lighting | 168 | 12 |
| Audio | 167 | 16 |
| Technology | 166 | 9 |
| Timepieces | 166 | 16 |
| Objects | 172 | 30 |

## A few makers cross over

Twenty makers appear in more than one collection. Five of them appear in four: Branch, Ferm Living, Poly & Bark, Schoolhouse and Thuma.

At the other end, seven makers are in the catalogue for exactly one piece.

## See all of them at once

On [The Selected Things page](/selected-things/#collections), every piece is a leaf in a 3D canopy. Choose a collection to bring its leaves forward, or press one to see what it is.

> Counted from the catalogue on 20 December 2026. Brand names belong to their owners.
`,"rooms-that-stay-calm":`
## Start with the biggest piece

In most living rooms that is the sofa. Choose it first, and let its colour and height set the rest. Measure the room, then mark the sofa’s outline on the floor with tape and live with it for a day. A sofa that looks right in a shop can fill a small room completely. Check the doorway and the stairs too, because that is where many deliveries stop.

## Leave space to walk

About 45 centimetres between the sofa and the table is close enough to reach a cup and far enough to pass. Main paths through the room need more, around 80 centimetres. If a piece keeps getting bumped, it is in the wrong place, however good it looks there.

## Use more lamps and less ceiling light

One bright light in the middle of the ceiling flattens a room. Three smaller ones at different heights give it depth: one to read by, one on a table and one in a dark corner. Use bulbs of the same warmth in all of them, so the room has one colour of light.

## Repeat a few materials

Pick two or three and let them come back. Oak on the table and the picture frames, linen on the sofa and the curtains, one metal for the lamps. Repetition is what makes separate pieces look like they belong together, even when they come from different makers and different years. Then stop. An empty corner is allowed to stay empty.
`,"a-watch-for-every-day":`
## Check the length, not only the width

Watches are sold by the width of the case, and 36 to 40 millimetres suits many wrists. The length from the top lugs to the bottom lugs matters more. If it is longer than the flat part of your wrist, the watch will hang over the edge and slide around. Ask for that measurement before you buy online.

## Quartz or mechanical

A quartz watch runs on a battery and usually stays within about 15 seconds a month. A mechanical watch runs on a spring. It can gain or lose several seconds a day and needs a service every few years, and people love it for the craft inside. Neither is better. One asks for less of your time, the other gives you something to look after.

## What the water rating means

The number on the back is a laboratory pressure test, not a diving depth. A watch marked 30 metres can take rain and washing hands. For swimming, look for 100 metres. Water resistance fades as the seals age, so have it checked when the battery is changed or the watch is serviced.

## Let the strap do the work

A strap changes a watch more than any other part, and it is the cheapest part to replace. Look for a standard width, such as 18 or 20 millimetres, so you can choose from many makers. One plain watch with leather for work and rubber for the weekend covers almost everything.
`,"hanging-a-pendant-lamp":`
## How high

Over a dining table, hang the bottom of the shade about 70 to 80 centimetres above the surface. Lower than that and it blocks the person opposite. Higher, and the bulb shines in everyone’s eyes. Have someone hold the lamp in place while you sit down and look across the table, then mark the cable.

## How wide

A single shade looks balanced at around half to two thirds of the table’s width. Over a long table, two or three smaller lamps spread the light better than one large one. Space them evenly and keep the outer ones well inside the ends of the table, so nobody bumps into a shade when they stand up.

## How warm

Bulbs are marked in kelvin. At 2,700 the light is warm and soft, which flatters food, wood and faces. At 4,000 it is neutral and better for a worktop. If the lamp can be dimmed, check that the bulb and the switch are both made for it, because a mismatch is the usual cause of flicker.

## Look at the shade from below

You will spend most of your time sitting under it. An open metal shade sends all the light down and leaves the ceiling dark. Glass, paper and fabric glow and light the room as well. Sit down, look up, and make sure you can’t see the bare bulb. And ask an electrician to check the ceiling fixing if the lamp is heavy.
`,"headphones-for-home":`
## Open or closed

Closed headphones seal your ears from the room. They keep the sound in, so they suit a shared home or a late evening. Open headphones let air and sound pass through the back of each cup. Music feels wider and more natural, but everyone nearby can hear it. If you mostly listen alone in a quiet room, try an open pair before you decide.

## Wired or wireless

Wireless is easier to live with, and for most listening it sounds very good. A wired pair has no battery to wear out and nothing to pair, so it can easily stay useful for longer. Some wireless headphones also accept a cable. That is worth looking for, because it gives them a second life when the battery fades.

## Comfort comes first

You will notice weight and pressure long before you notice small differences in sound. Wear a pair for at least twenty minutes. Glasses change the fit, so keep yours on. Fabric pads stay cooler, while leather-like pads block more noise.

## Check what can be replaced

Ear pads wear out first, often within a few years of daily use. Look for pads you can pull off and buy again, and for a cable that unplugs. A battery that a repair shop can change is better still. Headphones that can be repaired tend to be the ones people keep. Store them on a stand or in their case, away from heat, and the pads will last longer too.
`};a.s(["H",0,a=>new Date(a+"T12:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),"M",0,(a,b)=>a.includes("://")?a:`https://images.unsplash.com/photo-${a}?auto=format&fit=crop&q=75&${b}`,"f",0,[{page:"a-catalogue-without-a-checkout",topic:"News",date:"2026-12-20",from:"The Selected Things",title:"A catalogue without a checkout",time:"1 min",tint:"#12312f",text:"The Selected Things doesn’t sell the pieces it shows. Here is what it does instead.",photo:["1555041469-a586c61ea9bc","A dark green velvet sofa against a pale wall"]},{page:"what-1007-pieces-look-like",topic:"News",date:"2026-12-20",from:"The Selected Things",title:"What 1,007 pieces look like",time:"1 min",tint:"#1c2630",text:"The Selected Things now holds 1,007 pieces from 62 makers. Here is how they divide up.",photo:["1565193566173-7a0ee3dbe261","Grey ceramic bottles against a dark wall"]},{page:"rooms-that-stay-calm",topic:"Guide",date:"2026-12-12",from:"The Selected Things",title:"Rooms that stay calm",time:"2 min",tint:"#33301c",sample:!0,text:"Four simple decisions that make a living room feel settled, starting with the biggest piece in it.",photo:["1618221195710-dd6b41faaea6","A living room with a low grey sofa and a wooden table"]},{page:"a-watch-for-every-day",topic:"Guide",date:"2026-12-05",from:"The Selected Things",title:"A watch for every day",time:"2 min",tint:"#2a1926",sample:!0,text:"Size, movement and water resistance, explained plainly, so you can pick one watch and keep wearing it.",photo:["1533139502658-0198f920d8e8","A watch on a rock by the sea at sunset"]},{page:"hanging-a-pendant-lamp",topic:"Guide",date:"2026-11-28",from:"The Selected Things",title:"Hanging a pendant lamp",time:"2 min",tint:"#33210f",sample:!0,text:"How high, how wide and how warm: the three numbers that decide whether a lamp over a table works.",photo:["1540932239986-30128078f3c5","Five copper pendant lamps hanging at different heights"]},{page:"headphones-for-home",topic:"Guide",date:"2026-11-21",from:"The Selected Things",title:"Headphones for home",time:"2 min",tint:"#38241d",sample:!0,text:"Open or closed, wired or wireless, and why the ear pads matter more than most people expect.",photo:["1618366712010-f4ae9c647dcb","Black over-ear headphones on a clay-coloured background"]}],"p",0,b])},53010,a=>{a.s(["f",0,[{id:"catalogue-editor",title:"Catalogue editor",team:"Catalogue",company:"The Selected Things",place:"Remote",hours:"Full time",sample:!0,summary:"Find well-made pieces, check every detail and decide which ones belong in the catalogue.",work:["Research makers and pieces across furniture, lighting, audio, technology, timepieces and objects","Write clear, plain descriptions and check materials, sizes and prices","Keep each collection balanced as it grows"],bring:["A sharp eye for design and how things are made","Careful, plain writing","Patience with spreadsheets and source checking"]},{id:"product-designer",title:"Product designer",team:"Design",company:"The Selected Things",place:"Remote",hours:"Full time",sample:!0,summary:"Shape how people discover, compare and keep pieces on the website and in the apps.",work:["Design search, comparison and wishlist flows across web, iPhone and Android","Prototype in code or in a design tool, and test with real people","Look after the design system shared by the website and the apps"],bring:["A portfolio of shipped product work","Care for type, spacing and motion","Comfort working closely with engineers"]},{id:"ios-engineer",title:"iOS engineer",team:"Engineering",company:"The Selected Things",place:"Remote",hours:"Full time",sample:!0,summary:"Build the iPhone app that lets people discover, save and compare pieces wherever they are.",work:["Build features in Swift and SwiftUI for iOS 26 and later","Keep wishlists in step with the website","Make the app fast, accessible and private by default"],bring:["Experience shipping iOS apps","Good judgement about performance and accessibility","Interest in design and well-made things"]},{id:"android-engineer",title:"Android engineer",team:"Engineering",company:"The Selected Things",place:"Remote",hours:"Full time",sample:!0,summary:"Bring the same catalogue and wishlist to Android.",work:["Build features in Kotlin for Android 8 and later","Match the iPhone app in look and behaviour","Test across a wide range of screens and devices"],bring:["Experience shipping Android apps","Care for detail across many device sizes","Clear written communication"]},{id:"web-engineer",title:"Web engineer",team:"Engineering",company:"The Things",place:"Remote",hours:"Full time",sample:!0,summary:"Build the websites of The Things and its companies, including their 3D scenes.",work:["Build pages in Next.js, React and TypeScript","Create and tune interactive 3D scenes with three.js","Keep the sites fast on phones and accessible to everyone"],bring:["Strong HTML, CSS and TypeScript","Experience with WebGL or three.js, or a wish to learn it","An eye for motion and detail"]},{id:"catalogue-researcher",title:"Catalogue researcher",team:"Catalogue",company:"The Selected Things",place:"Remote",hours:"Part time",sample:!0,summary:"Help keep the catalogue accurate as stores change their prices and products.",work:["Check where each piece is sold and at what price","Flag pieces that are discontinued or no longer sold in a country","Suggest new makers worth a closer look"],bring:["Care for accuracy","Comfort with repetitive checking","An interest in design"]},{id:"brand-designer",title:"Brand designer",team:"Design",company:"The Things",place:"Remote",hours:"Full time",sample:!0,summary:"Look after how The Things and its companies look and sound, from logos to launch pages.",work:["Keep the logos, type and colours consistent across every company","Design launch pages, social posts and press material","Build simple guides others can follow"],bring:["A portfolio of brand and identity work","Strong typography","Comfort handing work over to engineers"]},{id:"backend-engineer",title:"Backend engineer",team:"Engineering",company:"The Selected Things",place:"Remote",hours:"Full time",sample:!0,summary:"Build the services that keep the catalogue, prices and wishlists in step across web and apps.",work:["Design and run the APIs the website and apps share","Keep prices and availability up to date from many stores","Make sure personal data stays private and secure"],bring:["Experience running production services","Care for data accuracy","Clear thinking about privacy"]},{id:"photo-editor",title:"Photo editor",team:"Catalogue",company:"The Selected Things",place:"Remote",hours:"Contract",sample:!0,summary:"Make every piece in the catalogue look true to life, in a consistent style.",work:["Select, crop and colour-correct product photos","Keep backgrounds, light and framing consistent","Work with makers to get better source images"],bring:["A portfolio of product or still-life editing","A careful eye for colour","Steady, organised working habits"]}]])},65913,a=>{let b=(a.i(47167)).default.env.NEXT_PUBLIC_SUPABASE_URL||"https://gskfffrcouoqxgmbvobs.supabase.co";class c extends Error{code;constructor(a,b=""){super(a),this.code=b}}async function d(a,{method:e="POST",body:f,token:g,headers:h,wait:i=15e3}={}){let j,k=f instanceof Blob;try{j=await fetch(b+a,{method:e,headers:{apikey:"sb_publishable_m5nd2fYe1QwRdzY2w91uRQ_6XiggX0E",...g&&{Authorization:`Bearer ${g}`},...!k&&void 0!==f&&{"Content-Type":"application/json"},...h},body:k?f:void 0===f?void 0:JSON.stringify(f),signal:AbortSignal.timeout(k?12e4:i)})}catch{throw new c("That didn’t go through. Check your connection and try again.","offline")}if(j.ok)return j;let l=await j.json().catch(()=>({})),m=String(l.error_code??l.code??j.status);throw new c("P0001"===m?l.message:"That didn’t go through. Please try again in a moment.",401===j.status?"signed-out":m)}let e={pdf:"application/pdf",doc:"application/msword",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",jpg:"image/jpeg"};a.s(["S",0,d,"a",0,(a,b,c,f)=>d(`/storage/v1/object/${a}/${b}`,{body:c,token:f,headers:{"Content-Type":e[b.split(".").pop()]}}),"c",0,c,"g",0,async(a,b={},c)=>(await d(`/rest/v1/rpc/${a}`,{body:b,wait:c})).json(),"t",0,a=>`${b}/storage/v1/object/public/site-photos/${a}`])},75539,28658,a=>{let b;var c=a.i(71645),d=a.i(30179),e=a.i(53010),f=a.i(8354),g=a.i(65913);function h(a,b,c,d){let e=new Map(b.filter(a=>a.kind===c).map(a=>[a.id,a])),f=a.flatMap(a=>{let b=e.get(d(a));return e.delete(d(a)),b?b.live?[b.data]:[]:[a]});return[...[...e.values()].filter(a=>a.live).map(a=>a.data),...f]}a.s(["D",0,h,"J",0,function(a,b){let c=a.normalize("NFD").replace(/[\u0300-\u036f’']/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,70).replace(/^-|-$/g,"")||"untitled",d=c;for(let a=2;b.includes(d);a++)d=`${c}-${a}`;return d}],28658);let i=d.f.map(a=>({...a,body:d.p[a.page]})),j={posts:i,roles:e.f,company:f.o,loaded:!1},k=j;a.s(["A",0,a=>e.f.some(b=>b.id===a)?`/careers/apply/${a}/`:`/careers/role/?r=${a}`,"a",0,a=>a in d.p?`/blog/${a}/`:`/blog/post/?p=${a}`,"g",0,function(){let[a,d]=(0,c.useState)(j);return(0,c.useEffect)(()=>{let a=!0;return(b??=(async()=>{try{let{items:a}=await (0,g.g)("site_content",{},6e3),b=a.find(a=>"company"===a.kind&&a.live)?.data;k={posts:h(i,a,"post",a=>a.page).sort((a,b)=>b.date.localeCompare(a.date)),roles:h(e.f,a,"role",a=>a.id),company:{...f.o,...b,social:{...f.o.social,...b?.social}},loaded:!0}}catch{k={...j,loaded:!0}}return k})()).then(b=>a&&d(b)),()=>{a=!1}},[]),a},"k",0,i],75539)},69146,a=>{a.s(["f",0,"stage-lost"])}]);})()