"use strict";
const catalogue=[
["last-light","Last Light","Movie",2026,"Sci-fi","#1d203a","#b55d79","#ffd392","A cartographer races to chart the coastline before the last artificial sun goes dark."],
["quiet-orbit","Quiet Orbit","Series",2025,"Sci-fi","#15212f","#2f706d","#aadbc6","An engineer on a remote station receives a message that only she can hear."],
["monsoon-radio","Monsoon Radio","Movie",2026,"Drama","#172324","#426969","#facb84","A late-night radio host and an unlikely caller keep their city talking through a relentless monsoon."],
["paper-moons","Paper Moons","Animation",2025,"Adventure","#29243e","#7964a5","#fcd5be","Two young inventors build a telescope that lets them visit the stories it discovers."],
["salt-cities","Salt Cities","Movie",2024,"Thriller","#352329","#a35055","#f8c691","A photographer uncovers the path of a missing train by reading messages left across abandoned stations."],
["foxglove","Foxglove House","Series",2026,"Mystery","#172b29","#4d7459","#f1c981","A family inherits a house with a room that remembers everything its visitors forgot."],
["parallel-lines","Parallel Lines","Movie",2025,"Romance","#362134","#885071","#f5b58c","Two commuters leave each other notes on opposite platforms for an entire year."],
["glass-river","Glass River","Animation",2026,"Fantasy","#18283d","#3e7891","#c6e6dc","A river spirit follows a runaway child into a city where water is outlawed."],
["red-signal","Red Signal","Series",2025,"Thriller","#291b27","#a84150","#ffb480","A rescue team sees the same emergency message appear at midnight on three different nights."],
["room-with-stars","A Room with Stars","Movie",2023,"Drama","#1c2040","#635991","#f8e6af","Three generations of an astronomy club gather for the last night of their seaside observatory."],
["tidewalkers","Tidewalkers","Series",2024,"Adventure","#173043","#477f9a","#c9e1cf","A coastal expedition encounters a settlement that appears only when the tide turns."],
["sunroom","The Sunroom","Animation",2025,"Fantasy","#35262f","#aa6553","#ffe2a4","An abandoned greenhouse grows a tiny universe that needs someone to keep it warm."]
].map(([id,title,format,year,genre,dark,light,accent,description],i)=>({id,title,format,year,genre,dark,light,accent,description,i}));
const $=id=>document.getElementById(id);
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function write(key,data){try{localStorage.setItem(key,JSON.stringify(data))}catch{}}
let saved=new Set(read("cinefolio-saved",[])); let ratings=read("cinefolio-ratings",{});let filter="All titles",search="",savedOnly=false,active=null;
const filters=["All titles","Movie","Series","Animation"];
const escapeHTML=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function poster(t,suffix){
 const id=t.id+suffix,x=51+(t.i*19)%105,y=74+(t.i*13)%60,r=35+(t.i%4)*7;
 const shape=t.i%3===0?'<path d="M0 242L56 168l35 26 44-45 75 65v100H0Z" fill="'+t.dark+'"/>':t.i%3===1?'<path d="M0 225c60-62 87 41 151-26 28-30 45-43 59-43v159H0Z" fill="'+t.dark+'"/>':'<path d="M0 242L75 181 152 211 210 166v149H0Z" fill="'+t.dark+'"/>';
 return '<svg class="poster" viewBox="0 0 210 315" aria-hidden="true"><defs><linearGradient id="'+id+'" x2=".75" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="'+t.light+'"/><stop offset="1" stop-color="'+t.dark+'"/></linearGradient></defs><path fill="url(#'+id+')" d="M0 0h210v315H0z"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+t.accent+'"/><path d="M16 40h178M16 271h178" stroke="#fff" opacity=".34"/>'+shape+'<path d="M16 271h178" stroke="#fff" opacity=".28"/><text x="16" y="30" fill="#fff" opacity=".75" font-size="8" letter-spacing="2">CINEFOLIO / '+String(t.i+1).padStart(2,"0")+'</text><text x="16" y="294" fill="'+t.accent+'" font-size="10" font-family="system-ui" font-weight="700" letter-spacing="1">'+escapeHTML(t.title.toUpperCase())+'</text></svg>';
}
function render(){
 const q=search.trim().toLowerCase();
 const shown=catalogue.filter(t=>(!savedOnly||saved.has(t.id))&&(filter===filters[0]||filter===t.format)&&(!q||[t.title,t.genre,t.year,t.format].some(v=>String(v).toLowerCase().includes(q))));
 $("saved").setAttribute("aria-pressed",String(savedOnly));$("count").textContent=saved.size;
 $("catalog-title").textContent=savedOnly?"Your watchlist":"Trending now";
 $("catalog-hint").textContent=savedOnly?"The titles you’ve saved on this device.":"A handpicked starting point for your next movie night.";
 $("filters").innerHTML=filters.map((x,i)=>'<button class="chip" type="button" data-filter="'+i+'" aria-pressed="'+(filter===x)+'">'+x+'</button>').join("");
 $("results").textContent=shown.length?shown.length+(shown.length===1?" title":" titles"):(savedOnly&&!saved.size?"Your watchlist is empty. Save a title to get started.":"No matching titles. Try a different search or filter.");
 $("cards").innerHTML=shown.map(t=>'<article class="card"><button type="button" class="card-open" data-open="'+t.id+'">'+poster(t,"-tile")+'<strong>'+escapeHTML(t.title)+'</strong><span class="meta">'+t.year+' · '+t.format+' · '+t.genre+'</span></button><button type="button" class="pin" data-pin="'+t.id+'" aria-pressed="'+saved.has(t.id)+'" aria-label="'+(saved.has(t.id)?"Remove ":"Save ")+escapeHTML(t.title)+'">'+(saved.has(t.id)?"✓":"+")+'</button></article>').join("").replace(/\+ <\/button>/g,"+</button>");
}
function setSaved(id){if(saved.has(id))saved.delete(id);else saved.add(id);write("cinefolio-saved",[...saved]);render()}
function details(t){
 active=t;
 $("detail-body").innerHTML='<div class="detail-grid">'+poster(t,"-detail")+'<div><p class="eyebrow">'+t.format.toUpperCase()+' · '+t.year+' · '+t.genre.toUpperCase()+'</p><h2 id="detail-title">'+escapeHTML(t.title)+'</h2><p>'+escapeHTML(t.description)+'</p><button type="button" class="primary" id="detail-save">'+(saved.has(t.id)?"✓ Saved to watchlist":"+ Add to watchlist")+'</button><fieldset class="rating"><legend>Your rating</legend>'+[1,2,3,4,5].map(n=>'<button type="button" data-rating="'+n+'" aria-pressed="'+(ratings[t.id]===n)+'" aria-label="Rate '+n+' out of 5">'+n+'★</button>').join("")+'</fieldset></div></div>';
 if(!$("detail").open)$("detail").showModal();
}
$("cards").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.pin){const id=b.dataset.pin;setSaved(id);$("cards").querySelector('[data-pin="'+id+'"]')?.focus()}else if(b.dataset.open){const t=catalogue.find(t=>t.id===b.dataset.open);if(t)details(t)}});
$("detail-body").addEventListener("click",e=>{if(!active)return;const b=e.target.closest("button");if(!b)return;if(b.id==="detail-save"){setSaved(active.id);details(active);$("detail-save").focus()}else if(b.dataset.rating){const n=Number(b.dataset.rating);ratings[active.id]=n;write("cinefolio-ratings",ratings);details(active);$("detail-body").querySelector('[data-rating="'+n+'"]').focus()}});
$("detail").querySelector(".close").addEventListener("click",()=>$("detail").close());
$("detail").addEventListener("close",()=>{if(active)$("cards").querySelector('[data-open="'+active.id+'"]')?.focus()});
$("search").addEventListener("input",e=>{search=e.target.value;render()});
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;const i=Number(b.dataset.filter);filter=filters[i];render();$("filters").querySelector('[data-filter="'+i+'"]').focus()});
$("saved").addEventListener("click",()=>{savedOnly=!savedOnly;filter=filters[0];search="";$("search").value="";render();$("discover").scrollIntoView()});
render();
