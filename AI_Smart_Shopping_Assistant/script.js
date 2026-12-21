const products = [
 {id:1,name:"SonicFlow Wireless Headphones",category:"Electronics",price:2499,old:3299,rating:4.8,reviews:128,emoji:"🎧",tag:"Best value"},
 {id:2,name:"AeroLite Study Laptop Stand",category:"Study",price:899,old:1199,rating:4.6,reviews:84,emoji:"💻",tag:"Study pick"},
 {id:3,name:"Pulse Mini Bluetooth Speaker",category:"Electronics",price:1799,old:2299,rating:4.7,reviews:96,emoji:"🔊",tag:"Popular"},
 {id:4,name:"LumaDesk LED Lamp",category:"Home",price:1299,old:1599,rating:4.5,reviews:73,emoji:"💡",tag:"Desk essential"},
 {id:5,name:"Orbit Everyday Backpack",category:"Accessories",price:1499,old:1999,rating:4.6,reviews:112,emoji:"🎒",tag:"Everyday pick"},
 {id:6,name:"HydraSteel Water Bottle",category:"Accessories",price:699,old:899,rating:4.4,reviews:61,emoji:"🥤",tag:"Budget pick"},
 {id:7,name:"KeyLite Mechanical Keyboard",category:"Electronics",price:2899,old:3499,rating:4.8,reviews:147,emoji:"⌨️",tag:"Top rated"},
 {id:8,name:"FocusPro Notebook Set",category:"Study",price:399,old:499,rating:4.3,reviews:52,emoji:"📓",tag:"Simple choice"},
 {id:9,name:"CloudRest Cushion",category:"Home",price:999,old:1299,rating:4.5,reviews:68,emoji:"🛋️",tag:"Comfort pick"}
];
const $ = id => document.getElementById(id);
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const readStore = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
let bag = readStore("novacart_bag", {});
let wishlist = readStore("novacart_wishlist", []);
let compare = readStore("novacart_compare", []);

function save(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
function getFiltered(){
 const q=$("searchInput").value.trim().toLowerCase(), cat=$("category").value, budget=Number($("budget").value), sort=$("sort").value;
 let list=products.filter(p=>(p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q))&&(cat==="All"||p.category===cat)&&p.price<=budget);
 if(sort==="low")list.sort((a,b)=>a.price-b.price);
 if(sort==="high")list.sort((a,b)=>b.price-a.price);
 if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);
 if(sort==="recommended")list.sort((a,b)=>(b.rating*100-b.price/100)-(a.rating*100-a.price/100));
 return list;
}
function renderProducts(){
 const list=getFiltered();
 $("resultCount").textContent=`Showing ${list.length} of ${products.length} products`;
 $("productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-visual">${p.emoji}</div><div class="product-category">${p.category} · ${p.tag}</div><h4>${p.name}</h4><div class="product-meta"><span class="stars">★ ${p.rating} <span style="color:#858da0">(${p.reviews})</span></span><span>Sample item</span></div><div class="product-bottom"><div><span class="price">${money(p.price)}</span><span class="old-price">${money(p.old)}</span></div><button class="add-btn" data-add="${p.id}">+ Add</button></div><div class="product-actions"><button class="soft-action ${wishlist.includes(p.id)?"selected":""}" data-wish="${p.id}">${wishlist.includes(p.id)?"♥ Saved":"♡ Wishlist"}</button><button class="soft-action ${compare.includes(p.id)?"selected":""}" data-compare="${p.id}">${compare.includes(p.id)?"✓ Added":"⇄ Compare"}</button></div></article>`).join("");
 $("emptyState").hidden=list.length!==0;
}
function renderBag(){
 const entries=Object.entries(bag).filter(([,qty])=>Number(qty)>0);
 $("cartCount").textContent=entries.reduce((sum,[,qty])=>sum+Number(qty),0);
}
function renderWishlist(){
 const items=wishlist.map(id=>products.find(p=>p.id===id)).filter(Boolean);
 $("wishlistItems").innerHTML=items.length?items.map(p=>`<div class="mini-row"><span>${p.emoji}</span><div><b>${p.name}</b><small>${money(p.price)}</small></div><button data-wish="${p.id}" aria-label="Remove from wishlist">×</button></div>`).join(""):`<p class="muted-note">Tap ♡ on a product to save it here.</p>`;
}
function renderCompare(){
 const items=compare.map(id=>products.find(p=>p.id===id)).filter(Boolean);
 $("compareItems").innerHTML=items.length?items.map(p=>`<div class="mini-row"><span>${p.emoji}</span><div><b>${p.name}</b><small>${money(p.price)}</small></div><button data-compare="${p.id}" aria-label="Remove from comparison">×</button></div>`).join(""):`<p class="muted-note">Your comparison list will appear here.</p>`;
 $("compareTable").innerHTML=items.length?`<div class="table-scroll"><table><tr><th>Feature</th>${items.map(p=>`<th>${p.name.replace(" ","<br>")}</th>`).join("")}</tr><tr><td>Price</td>${items.map(p=>`<td>${money(p.price)}</td>`).join("")}</tr><tr><td>Rating</td>${items.map(p=>`<td>★ ${p.rating}</td>`).join("")}</tr><tr><td>Category</td>${items.map(p=>`<td>${p.category}</td>`).join("")}</tr></table></div>`:"";
}
function renderInsights(){
 const count=Object.values(bag).reduce((a,b)=>a+Number(b),0);
 const total=Object.entries(bag).reduce((sum,[id,qty])=>{const p=products.find(x=>x.id===Number(id));return sum+(p?p.price*Number(qty):0)},0);
 $("insightCart").textContent=count;$("insightWish").textContent=wishlist.length;$("insightSpend").textContent=money(total);
 $("insightMessage").textContent=count?`You have ${count} item(s) in your cart. Your current demo cart value is ${money(total)}.`:"Add or save a product to see your shopping insights.";
}
function renderAll(){renderProducts();renderBag();renderWishlist();renderCompare();renderInsights();}
function toast(message){$("toast").textContent=message;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1700);}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add){const id=add.dataset.add;bag[id]=(Number(bag[id])||0)+1;save("novacart_bag",bag);renderAll();toast("Added to your cart");}
 const wish=e.target.closest("[data-wish]");if(wish){const id=Number(wish.dataset.wish);wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save("novacart_wishlist",wishlist);renderAll();toast(wishlist.includes(id)?"Saved to wishlist":"Removed from wishlist");}
 const cmp=e.target.closest("[data-compare]");if(cmp){const id=Number(cmp.dataset.compare);if(compare.includes(id)){compare=compare.filter(x=>x!==id);}else if(compare.length>=3){toast("Compare up to 3 products at a time");return;}else{compare.push(id);}save("novacart_compare",compare);renderAll();}
});
["searchInput","category","budget","sort"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderProducts));
$("resetBtn").addEventListener("click",()=>{$("searchInput").value="";$("category").value="All";$("budget").value="999999";$("sort").value="recommended";renderProducts();});
$("budgetFind").addEventListener("click",()=>{
 const limit=Number($("smartBudget").value);
 if(!limit||limit<1){$("budgetResults").innerHTML='<p class="muted-note">Enter a budget greater than ₹0.</p>';return;}
 const matches=products.filter(p=>p.price<=limit).sort((a,b)=>b.rating-a.rating);
 $("budgetResults").innerHTML=matches.length?`<p class="muted-note">${matches.length} matching product(s). Best rated within your budget:</p>`+matches.slice(0,4).map(p=>`<div class="mini-row"><span>${p.emoji}</span><div><b>${p.name}</b><small>${money(p.price)} · ★ ${p.rating}</small></div><button data-add="${p.id}">+ Add</button></div>`).join(""):'<p class="muted-note">No sample products fit that budget. Try a higher amount.</p>';
});
function addMessage(text,who){const node=document.createElement("div");node.className=`chat-bubble ${who}`;node.textContent=text;$("chatMessages").appendChild(node);$("chatMessages").scrollTop=$("chatMessages").scrollHeight;}
function assistantReply(raw){
 const q=raw.toLowerCase();
 const moneyMatch=q.match(/(?:₹|rs\.?\s*)(\d[\d,]*)|(\d[\d,]*)\s*(?:rupees|rs)/);
 const amount=moneyMatch?Number((moneyMatch[1]||moneyMatch[2]).replace(/,/g,"")):null;
 let results=[];
 if(q.includes("hello")||q.includes("hi ")||q==="hi"||q.includes("hey"))return "Hey! Tell me what you need, or share your budget. I can find products from this demo catalogue.";
 if(q.includes("cart")){const count=Object.values(bag).reduce((s,n)=>s+Number(n),0);return `Your cart currently has ${count} item(s). Open the separate cart page to review the order summary.`;}
 if(q.includes("wishlist"))return wishlist.length?`You have ${wishlist.length} saved product(s) in your wishlist.`:"Your wishlist is empty. Tap the Wishlist button on any product to save it.";
 if(q.includes("compare"))return compare.length?`You selected ${compare.length} product(s) for comparison. See the Product Comparison panel below the catalogue.`:"Select up to three products using the Compare button on product cards.";
 if(amount!==null){results=products.filter(p=>p.price<=amount).sort((a,b)=>b.rating-a.rating);if(!results.length)return `I couldn't find a sample product under ${money(amount)}. Try a larger budget.`;return `For a budget of ${money(amount)}, these are my top matches: ${results.slice(0,3).map(p=>`${p.name} (${money(p.price)}, ★ ${p.rating})`).join("; ")}. My highest-rated pick is ${results[0].name}.`;}
 const category=["electronics","study","home","accessories"].find(c=>q.includes(c));
 if(category){results=products.filter(p=>p.category.toLowerCase()===category);return `Here are some ${category} picks: ${results.slice(0,3).map(p=>`${p.name} (${money(p.price)})`).join("; ")}.`;}
 if(q.includes("cheap")||q.includes("cheapest")||q.includes("lowest price")){const p=[...products].sort((a,b)=>a.price-b.price)[0];return `The lowest-priced sample item is ${p.name} at ${money(p.price)}.`;}
 if(q.includes("best rated")||q.includes("top rated")||q.includes("rating")){const p=[...products].sort((a,b)=>b.rating-a.rating)[0];return `The top-rated sample product is ${p.name}, rated ${p.rating}/5 with ${p.reviews} demo reviews.`;}
 if(q.includes("headphone")){const p=products.find(x=>x.name.toLowerCase().includes("headphone"));return `${p.name} costs ${money(p.price)} and has a ${p.rating}/5 sample rating. It's tagged as ${p.tag.toLowerCase()}.`;}
 if(q.includes("save")||q.includes("discount")||q.includes("offer")){const p=[...products].sort((a,b)=>(b.old-b.price)-(a.old-a.price))[0];return `In this sample catalogue, ${p.name} shows the largest listed price difference: ${money(p.old-p.price)}. These are demo prices, not live offers.`;}
 return "I can help with a budget, category, cheapest product, top-rated product, wishlist or cart. Try: “Study products under ₹1,000” or “Which product is best rated?”";
}
$("chatForm").addEventListener("submit",e=>{e.preventDefault();const value=$("chatInput").value.trim();if(!value)return;addMessage(value,"user");$("chatInput").value="";setTimeout(()=>addMessage(assistantReply(value),"bot"),120);});
$("clearChat").addEventListener("click",()=>{$("chatMessages").innerHTML='<div class="chat-bubble bot">Chat cleared! What would you like to shop for? ✨</div>';});
renderAll();