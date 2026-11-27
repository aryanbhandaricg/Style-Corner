/*
  STYLECORNER — THE STYLE EDIT
  Browser-only storefront using plain JavaScript and DOM.
  The product catalogue is intentionally kept in this JavaScript array for the brief.
*/
const image = (photoId, width = 900) => `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=86`;

const products = [
  // Original eight products from the StyleCorner problem statement.
  {id:1,name:"Cotton Kurta",category:"Women",type:"Clothing",mrp:999,price:699,rating:4.4,tag:"BESTSELLER",photo:image("photo-1556905055-8f358a7a47b2"),description:"An easy-breezy cotton kurta with a relaxed fit. A lovely pick for everyday plans.",sizes:["S","M","L","XL"],colors:["#c28a70","#e4d9c7","#788d77"],keywords:"ethnic kurti traditional daily casual"},
  {id:2,name:"Denim Jeans",category:"Men",type:"Clothing",mrp:1599,price:1199,rating:4.1,tag:"EVERYDAY ICON",photo:image("photo-1529139574466-a303027c1d8b"),description:"Dependable denim with an easy fit. A versatile base for tees, shirts and layered looks.",sizes:["28","30","32","34","36"],colors:["#59778a","#273b50","#b8b5a7"],keywords:"denim blue jeans trousers bottoms casual"},
  {id:3,name:"Kids T-Shirt",category:"Kids",type:"Clothing",mrp:499,price:299,rating:4.6,tag:"LITTLE FAVOURITE",photo:image("photo-1515886657613-9f3515b0c78f"),description:"A soft everyday tee made for busy little days, playtime and weekend adventures.",sizes:["2-3Y","4-5Y","6-7Y","8-9Y"],colors:["#e9b875","#d7e2cf","#e9ddd0"],keywords:"children kid child tshirt top"},
  {id:4,name:"Formal Shirt",category:"Men",type:"Clothing",mrp:1299,price:899,rating:4.0,tag:"SMART PICK",photo:image("photo-1490481651871-ab68de25d43d"),description:"A clean, versatile shirt that moves easily from weekday plans to dinner.",sizes:["S","M","L","XL"],colors:["#d9e1db","#d2dce6","#e8dfd1"],keywords:"office formal shirt work smart"},
  {id:5,name:"Printed Saree",category:"Women",type:"Clothing",mrp:2499,price:1799,rating:4.7,tag:"SPECIAL EDIT",photo:image("photo-1483985988355-763728e1935b"),description:"A graceful printed drape with a little extra charm for celebrations and special moments.",sizes:["Free size"],colors:["#a76e7c","#d5b77e","#405b70"],keywords:"saree ethnic wedding festive traditional"},
  {id:6,name:"Kids Shorts",category:"Kids",type:"Clothing",mrp:399,price:249,rating:3.9,tag:"PLAYTIME READY",photo:image("photo-1556905055-8f358a7a47b2"),description:"Lightweight everyday shorts made for running, jumping and having fun.",sizes:["2-3Y","4-5Y","6-7Y","8-9Y"],colors:["#819873","#d7b77e","#7f94a2"],keywords:"children shorts summer play"},
  {id:7,name:"Weekend Hoodie",category:"Men",type:"Clothing",mrp:1799,price:1299,rating:4.3,tag:"COSY PICK",photo:image("photo-1556905055-8f358a7a47b2"),description:"A relaxed layer for cool evenings, slow mornings and everything in between.",sizes:["S","M","L","XL"],colors:["#777a73","#d4d0c7","#304e43"],keywords:"hoodie sweatshirt cosy casual winter"},
  {id:8,name:"Palazzo Pants",category:"Women",type:"Clothing",mrp:799,price:549,rating:4.2,tag:"EASY COMFORT",photo:image("photo-1490481651871-ab68de25d43d"),description:"Flowy palazzo pants with an easy silhouette and all-day comfort.",sizes:["S","M","L","XL"],colors:["#b79b7c","#2e4037","#d7c6ad"],keywords:"palazzo wide leg pants trousers relaxed"},
  // Footwear, bags and accessories added for the expanded storefront.
  {id:9,name:"Court White Sneakers",category:"Shoes",type:"Footwear",mrp:2499,price:1899,rating:4.8,tag:"TOP RATED",photo:image("photo-1757513189385-580a91ac7fe4"),description:"A clean low-top sneaker that works with denim, dresses and your everyday rotation.",sizes:["UK 6","UK 7","UK 8","UK 9","UK 10"],colors:["#f0eee7","#c7a17e"],keywords:"sneakers shoes trainers white footwear college"},
  {id:10,name:"Retro Runner Sneakers",category:"Shoes",type:"Footwear",mrp:2999,price:2199,rating:4.6,tag:"NEW DROP",photo:image("photo-1542291026-7eec264c27ff"),description:"A sporty retro-inspired pair with a comfortable everyday feel.",sizes:["UK 6","UK 7","UK 8","UK 9","UK 10"],colors:["#bd433b","#dedbd1"],keywords:"running sport gym sneaker trainers"},
  {id:11,name:"Classic Loafers",category:"Shoes",type:"Footwear",mrp:2199,price:1699,rating:4.5,tag:"POLISHED PICK",photo:image("photo-1514989940723-68226f5b9e8f"),description:"A smart slip-on for days that call for a little polish without losing comfort.",sizes:["UK 6","UK 7","UK 8","UK 9","UK 10"],colors:["#5c4032","#141c1b"],keywords:"loafers formal shoes office smart"},
  {id:12,name:"Everyday Sandals",category:"Shoes",type:"Footwear",mrp:1299,price:899,rating:4.2,tag:"EASY DAYS",photo:image("photo-1543163521-1bf539c55dd2"),description:"An easy warm-weather sandal that pairs with relaxed and dressy looks.",sizes:["UK 4","UK 5","UK 6","UK 7","UK 8"],colors:["#c69b79","#302b29"],keywords:"sandals summer footwear flats"},
  {id:13,name:"Canvas Everyday Tote",category:"Bags",type:"Bags",mrp:899,price:649,rating:4.4,tag:"DAILY CARRY",photo:image("photo-1553062407-98eeb64c6a62"),description:"A roomy, easy-going carryall for your daily essentials, books and little extras.",sizes:["One size"],colors:["#d6c9ac","#455a4c"],keywords:"tote bag backpack college everyday"},
  {id:14,name:"Quilted Mini Bag",category:"Bags",type:"Bags",mrp:1899,price:1399,rating:4.7,tag:"THE LITTLE LUXE",photo:image("photo-1681747685985-a401c271156c"),description:"A compact statement bag with a softly structured shape and lovely little details.",sizes:["One size"],colors:["#d99a91","#1c1d1a"],keywords:"handbag purse mini bag party date"},
  {id:15,name:"Everyday Crossbody",category:"Bags",type:"Bags",mrp:1499,price:1099,rating:4.3,tag:"CROSSBODY CLUB",photo:image("photo-1566150905458-1bf1fc113f0d"),description:"Hands-free and easy to style, this crossbody keeps your everyday essentials close.",sizes:["One size"],colors:["#ad795c","#ded1bd"],keywords:"sling bag purse crossbody travel"},
  {id:16,name:"Gold Mesh Watch",category:"Accessories",type:"Watches",mrp:3299,price:2499,rating:4.8,tag:"TIMELESS PICK",photo:image("photo-1573261821759-fdd1b36d9ca5"),description:"A refined watch with a dark dial and warm metallic finish. A subtle finishing touch.",sizes:["One size"],colors:["#b99658","#292a29"],keywords:"watch gold wristwatch time"},
  {id:17,name:"Minimal Dial Watch",category:"Accessories",type:"Watches",mrp:2799,price:1999,rating:4.5,tag:"CLEAN LINES",photo:image("photo-1523275335684-37898b6baf30"),description:"A minimalist watch that brings a neat, considered finish to everyday outfits.",sizes:["One size"],colors:["#d7d2c7","#202421"],keywords:"watch minimal wristwatch accessory"},
  {id:18,name:"Gold Loop Earrings",category:"Accessories",type:"Jewellery",mrp:799,price:499,rating:4.6,tag:"SMALL DETAIL",photo:image("photo-1720686615374-ea04dac6a66e"),description:"A pair of warm gold-tone hoops for a simple detail that goes with almost anything.",sizes:["One size"],colors:["#c49b59"],keywords:"earrings gold jewellery jewelry hoops"},
  {id:19,name:"Round Frame Sunglasses",category:"Accessories",type:"Eyewear",mrp:1199,price:799,rating:4.4,tag:"SUNNY SIDE",photo:image("photo-1618677366787-9727aacca7ea"),description:"Rounded frames with a little retro character for sunny plans and everyday looks.",sizes:["One size"],colors:["#211e20","#916e51"],keywords:"sunglasses shades eyewear glasses"},
  {id:20,name:"Tortoise Shell Shades",category:"Accessories",type:"Eyewear",mrp:1399,price:999,rating:4.5,tag:"STYLE CLASSIC",photo:image("photo-1511499767150-a48a237f0083"),description:"A timeless pair of shades with a warm finish and easy-going appeal.",sizes:["One size"],colors:["#5b4335","#222222"],keywords:"sunglasses eyewear shades"},
  {id:21,name:"Linen Blend Shirt",category:"Men",type:"Clothing",mrp:1599,price:1199,rating:4.6,tag:"BREATHABLE PICK",photo:image("photo-1490481651871-ab68de25d43d"),description:"A relaxed linen-blend shirt for warm afternoons, weekend plans and easy layering.",sizes:["S","M","L","XL"],colors:["#e5ddcb","#8ea0a0","#b4a17f"],keywords:"linen shirt summer casual neutral"},
  {id:22,name:"Soft Midi Dress",category:"Women",type:"Clothing",mrp:2199,price:1599,rating:4.7,tag:"FEEL-GOOD FIT",photo:image("photo-1515886657613-9f3515b0c78f"),description:"A relaxed midi silhouette for days when you want a one-and-done outfit.",sizes:["S","M","L","XL"],colors:["#b7837c","#354c41"],keywords:"dress midi casual party date"},
  {id:23,name:"Everyday Co-ord Set",category:"Women",type:"Clothing",mrp:2499,price:1899,rating:4.5,tag:"MATCHED MAGIC",photo:image("photo-1529139574466-a303027c1d8b"),description:"A coordinated set that makes getting dressed feel delightfully effortless.",sizes:["S","M","L","XL"],colors:["#c9b99e","#667c72"],keywords:"coord co-ord matching set travel casual"},
  {id:24,name:"Oversized Cotton Tee",category:"Men",type:"Clothing",mrp:899,price:599,rating:4.3,tag:"OFF-DUTY",photo:image("photo-1556905055-8f358a7a47b2"),description:"An easy oversized tee made for laid-back layers and everyday comfort.",sizes:["S","M","L","XL"],colors:["#eae4da","#2a3933","#8195a2"],keywords:"tshirt tee casual streetwear oversized"},
  {id:25,name:"Relaxed Cargo Trousers",category:"Men",type:"Clothing",mrp:1899,price:1399,rating:4.2,tag:"UTILITY EDIT",photo:image("photo-1529139574466-a303027c1d8b"),description:"A relaxed utility-inspired trouser with plenty of styling possibilities.",sizes:["28","30","32","34","36"],colors:["#74745f","#292c2a"],keywords:"cargo trousers pants utility streetwear"},
  {id:26,name:"Kids Cozy Hoodie",category:"Kids",type:"Clothing",mrp:999,price:699,rating:4.5,tag:"COSY CREW",photo:image("photo-1556905055-8f358a7a47b2"),description:"A soft layer for little explorers and cooler-day adventures.",sizes:["2-3Y","4-5Y","6-7Y","8-9Y"],colors:["#d8b59a","#82927e"],keywords:"kids child hoodie sweatshirt"},
  {id:27,name:"Kids Play Dress",category:"Kids",type:"Clothing",mrp:899,price:649,rating:4.4,tag:"PLAYFUL PICK",photo:image("photo-1515886657613-9f3515b0c78f"),description:"A playful everyday dress made for twirls, games and cheerful afternoons.",sizes:["2-3Y","4-5Y","6-7Y","8-9Y"],colors:["#e8b7ad","#9eaf8f"],keywords:"kids dress girls child"},
  {id:28,name:"Leather Finish Belt",category:"Accessories",type:"Accessories",mrp:999,price:699,rating:4.3,tag:"THE FINISHING TOUCH",photo:image("photo-1490481651871-ab68de25d43d"),description:"A versatile belt that adds a neat, finished detail to casual and smart looks.",sizes:["S","M","L","XL"],colors:["#724a35","#242424"],keywords:"belt leather accessory waist"},
  {id:29,name:"Weekend Baseball Cap",category:"Accessories",type:"Accessories",mrp:699,price:449,rating:4.1,tag:"WEEKEND MOOD",photo:image("photo-1556905055-8f358a7a47b2"),description:"A laid-back cap for sunny walks, travel days and low-effort styling.",sizes:["Adjustable"],colors:["#d6cdbb","#263c34"],keywords:"cap hat baseball casual"},
  {id:30,name:"Compact Card Wallet",category:"Accessories",type:"Accessories",mrp:899,price:649,rating:4.2,tag:"POCKET-SIZED",photo:image("photo-1566150905458-1bf1fc113f0d"),description:"A compact everyday wallet designed to keep your small essentials organised.",sizes:["One size"],colors:["#8c6047","#282725"],keywords:"wallet card holder purse leather"},
  {id:31,name:"All-Day Running Shoes",category:"Shoes",type:"Footwear",mrp:3299,price:2599,rating:4.7,tag:"MOVE EASY",photo:image("photo-1542291026-7eec264c27ff"),description:"A cushioned sport-inspired pair for active days and everyday movement.",sizes:["UK 6","UK 7","UK 8","UK 9","UK 10"],colors:["#a93c37","#dedbd1"],keywords:"running gym sport sneakers workout"},
  {id:32,name:"Ballet Flats",category:"Shoes",type:"Footwear",mrp:1699,price:1199,rating:4.5,tag:"SOFT STEP",photo:image("photo-1543163521-1bf539c55dd2"),description:"A simple flat with a soft, easy shape for long days on your feet.",sizes:["UK 4","UK 5","UK 6","UK 7","UK 8"],colors:["#d7c0a4","#1f2421"],keywords:"flats ballet shoes women casual"},
  {id:33,name:"Silver Link Bracelet",category:"Accessories",type:"Jewellery",mrp:999,price:699,rating:4.6,tag:"LITTLE SHINE",photo:image("photo-1720686615374-ea04dac6a66e"),description:"A delicate metallic accent that looks lovely worn solo or stacked.",sizes:["One size"],colors:["#c4c7c6"],keywords:"bracelet silver jewellery jewelry"},
  {id:34,name:"City Day Backpack",category:"Bags",type:"Bags",mrp:1799,price:1299,rating:4.4,tag:"ON THE GO",photo:image("photo-1553062407-98eeb64c6a62"),description:"A practical backpack for campus, commuting and weekend exploring.",sizes:["One size"],colors:["#475c50","#b6a58e"],keywords:"backpack bag school college travel"},
  {id:35,name:"Printed Soft Scarf",category:"Accessories",type:"Accessories",mrp:799,price:549,rating:4.3,tag:"A SOFT LAYER",photo:image("photo-1556905055-8f358a7a47b2"),description:"A light printed scarf that brings colour, texture and a little personality.",sizes:["One size"],colors:["#c58a79","#d9c8a9"],keywords:"scarf stole wrap winter accessory"},
  {id:36,name:"Textured Polo Tee",category:"Men",type:"Clothing",mrp:1199,price:899,rating:4.2,tag:"SMART CASUAL",photo:image("photo-1490481651871-ab68de25d43d"),description:"A neat polo that sits comfortably between relaxed and dressed-up.",sizes:["S","M","L","XL"],colors:["#e5dfd2","#536e60","#303b46"],keywords:"polo tshirt shirt smart casual"},
  {id:37,name:"Everyday Ribbed Top",category:"Women",type:"Clothing",mrp:899,price:649,rating:4.4,tag:"LAYERING HERO",photo:image("photo-1515886657613-9f3515b0c78f"),description:"A versatile ribbed top that works on its own or under your favourite layers.",sizes:["S","M","L","XL"],colors:["#e7ded0","#263c35","#ad766a"],keywords:"top women ribbed basic casual"},
  {id:38,name:"Structured Day Bag",category:"Bags",type:"Bags",mrp:2299,price:1799,rating:4.6,tag:"CARRY WITH CARE",photo:image("photo-1681747685985-a401c271156c"),description:"A structured everyday bag with enough room for your essentials and a polished finish.",sizes:["One size"],colors:["#ca958b","#8a6349"],keywords:"handbag shoulder bag purse"},
  {id:39,name:"Classic Black Frames",category:"Accessories",type:"Eyewear",mrp:999,price:749,rating:4.1,tag:"FRAME YOUR DAY",photo:image("photo-1618677366787-9727aacca7ea"),description:"A clean, classic frame with a confident everyday look.",sizes:["One size"],colors:["#1e2020"],keywords:"glasses eyewear frames spectacles"},
  {id:40,name:"Minimal Chain Necklace",category:"Accessories",type:"Jewellery",mrp:1099,price:799,rating:4.5,tag:"DAILY DETAIL",photo:image("photo-1720686615374-ea04dac6a66e"),description:"A minimal chain to add a subtle finishing touch to everyday outfits.",sizes:["One size"],colors:["#c5a263"],keywords:"necklace chain jewellery jewelry gold"}
  ,
  {id:41,name:"Relaxed Linen Blazer",category:"Women",type:"Clothing",mrp:3299,price:2499,rating:4.7,tag:"NEW ARRIVAL",photo:image("photo-1591047139829-d91aecb6caea"),description:"A softly structured layer that makes everyday outfits feel considered. Style it over a tee or a simple dress.",sizes:["S","M","L","XL"],colors:["#d9cbb6","#263d34"],keywords:"blazer jacket smart casual office linen",brand:"Atelier Edit",colorNames:["Sand","Forest"],stock:8},
  {id:42,name:"Everyday Denim Jacket",category:"Men",type:"Clothing",mrp:2799,price:1999,rating:4.5,tag:"JUST ADDED",photo:image("photo-1551028719-00167b16eac5"),description:"A timeless denim layer made for throw-on-and-go days and easy weekend styling.",sizes:["S","M","L","XL"],colors:["#5a7184","#253847"],keywords:"denim jacket outerwear blue casual",brand:"Northline",colorNames:["Blue","Indigo"],stock:11},
  {id:43,name:"Satin Evening Top",category:"Women",type:"Clothing",mrp:1699,price:1199,rating:4.6,tag:"EVENING EDIT",photo:image("photo-1525507119028-ed4c629a60a3"),description:"A fluid satin-inspired top with a dress-up-or-down feel for evenings and celebrations.",sizes:["S","M","L","XL"],colors:["#9b6b72","#d5c6b3"],keywords:"satin top party evening blouse",brand:"Muse Studio",colorNames:["Berry","Champagne"],stock:6},
  {id:44,name:"Floral Summer Dress",category:"Women",type:"Clothing",mrp:2299,price:1599,rating:4.8,tag:"SUMMER FAVOURITE",photo:image("photo-1496747611176-843222e1e57c"),description:"An airy floral dress that feels at home on a slow brunch, a holiday or a sunny afternoon.",sizes:["S","M","L","XL"],colors:["#d7b1aa","#e8dfc9"],keywords:"floral summer dress vacation brunch",brand:"Muse Studio",colorNames:["Rose","Ivory"],stock:9},
  {id:45,name:"Classic Leather-look Jacket",category:"Men",type:"Clothing",mrp:3999,price:2999,rating:4.4,tag:"STATEMENT LAYER",photo:image("photo-1520975958225-9e2b5b6d8b1f"),description:"A confident outer layer for cooler evenings. Pair with a simple tee and clean sneakers.",sizes:["S","M","L","XL"],colors:["#272624","#674b3d"],keywords:"jacket biker leather outerwear",brand:"Northline",colorNames:["Black","Brown"],stock:5},
  {id:46,name:"Pleated Wide-leg Trousers",category:"Women",type:"Clothing",mrp:1899,price:1399,rating:4.5,tag:"WARDROBE HERO",photo:image("photo-1483985988355-763728e1935b"),description:"Flowy, polished trousers with a relaxed shape that works for office hours and off-duty plans.",sizes:["S","M","L","XL"],colors:["#b5a58e","#343a34"],keywords:"trousers wide leg pants formal",brand:"Atelier Edit",colorNames:["Taupe","Charcoal"],stock:7},
  {id:47,name:"Classic White Shirt",category:"Women",type:"Clothing",mrp:1499,price:999,rating:4.6,tag:"THE CLASSIC",photo:image("photo-1598554747436-c9293d6a588f"),description:"A crisp wardrobe staple that layers beautifully and works across the week.",sizes:["S","M","L","XL"],colors:["#f3f0e9","#c8d0c9"],keywords:"white shirt button down office basic",brand:"Atelier Edit",colorNames:["White","Sage"],stock:13},
  {id:48,name:"Graphic Street Tee",category:"Men",type:"Clothing",mrp:999,price:699,rating:4.3,tag:"STREET CULTURE",photo:image("photo-1503342217505-b0a15ec3261c"),description:"A relaxed graphic tee that brings an expressive note to laid-back outfits.",sizes:["S","M","L","XL"],colors:["#242424","#e8dfd1"],keywords:"graphic tshirt tee streetwear",brand:"Northline",colorNames:["Black","Ivory"],stock:15},
  {id:49,name:"Kids Colourblock Sweatshirt",category:"Kids",type:"Clothing",mrp:1199,price:799,rating:4.4,tag:"PLAYFUL LAYER",photo:image("photo-1519238263530-99bdd11df2ea"),description:"A comfortable colourblocked layer for school mornings, weekends and playtime.",sizes:["2-3Y","4-5Y","6-7Y","8-9Y"],colors:["#d18b68","#66816f"],keywords:"kids sweatshirt jumper child",brand:"Little Day",colorNames:["Clay","Green"],stock:10},
  {id:50,name:"Kids Everyday Sneakers",category:"Shoes",type:"Footwear",mrp:1699,price:1199,rating:4.5,tag:"LITTLE STEPS",photo:image("photo-1542291026-7eec264c27ff"),description:"A playful everyday sneaker made for busy days and comfortable little steps.",sizes:["UK 1","UK 2","UK 3","UK 4","UK 5"],colors:["#e9e5dc","#ca6b57"],keywords:"kids shoes sneakers children",brand:"Little Day",colorNames:["Ivory","Coral"],stock:12},
  {id:51,name:"Leather-look Weekend Tote",category:"Bags",type:"Bags",mrp:2199,price:1599,rating:4.6,tag:"CARRY-ALL",photo:image("photo-1584917865442-de89df76afd3"),description:"A roomy tote with a clean silhouette for work, weekends and everything in between.",sizes:["One size"],colors:["#8a5c45","#252525"],keywords:"tote handbag work bag",brand:"Carryall Co.",colorNames:["Cognac","Black"],stock:6},
  {id:52,name:"Mini Shoulder Bag",category:"Bags",type:"Bags",mrp:1799,price:1299,rating:4.7,tag:"GO-TO MINI",photo:image("photo-1584917865442-de89df76afd3"),description:"A compact shoulder bag that keeps your essentials close and your outfit finished.",sizes:["One size"],colors:["#d3a28e","#282725"],keywords:"mini bag shoulder bag purse",brand:"Carryall Co.",colorNames:["Blush","Black"],stock:9},
  {id:53,name:"Sporty Digital Watch",category:"Accessories",type:"Watches",mrp:2299,price:1699,rating:4.3,tag:"ACTIVE DETAIL",photo:image("photo-1523275335684-37898b6baf30"),description:"A sporty everyday timepiece with a clean profile for casual and active looks.",sizes:["One size"],colors:["#292e2b","#e0ddd5"],keywords:"digital watch sports watch wrist",brand:"Tempo Works",colorNames:["Black","Stone"],stock:8},
  {id:54,name:"Transparent Frame Glasses",category:"Accessories",type:"Eyewear",mrp:1299,price:899,rating:4.2,tag:"CLEAR VISION",photo:image("photo-1511499767150-a48a237f0083"),description:"A light, contemporary frame for a subtle finish to everyday looks.",sizes:["One size"],colors:["#d9c7ad","#252525"],keywords:"glasses spectacles transparent frames eyewear",brand:"Frame Theory",colorNames:["Clear","Black"],stock:4},
  {id:55,name:"Pearl Detail Necklace",category:"Accessories",type:"Jewellery",mrp:1399,price:999,rating:4.8,tag:"SOFT SHINE",photo:image("photo-1611652022419-a9419f74343d"),description:"A delicate necklace with a soft, luminous detail that pairs beautifully with simple necklines.",sizes:["One size"],colors:["#e7dfcf"],keywords:"pearl necklace jewellery jewelry",brand:"Aster & Gold",colorNames:["Pearl"],stock:7},
  {id:56,name:"Chunky Everyday Trainers",category:"Shoes",type:"Footwear",mrp:3499,price:2599,rating:4.6,tag:"TRENDING",photo:image("photo-1495555961986-6d4c1ecb7be3"),description:"A street-inspired trainer with a bold profile that adds personality to casual outfits.",sizes:["UK 6","UK 7","UK 8","UK 9","UK 10"],colors:["#dfded8","#6c7770"],keywords:"chunky shoes trainers sneakers streetwear",brand:"Stride Lab",colorNames:["White","Slate"],stock:10},
  {id:57,name:"Soft Knit Cardigan",category:"Women",type:"Clothing",mrp:1999,price:1499,rating:4.5,tag:"LAYERING LOVE",photo:image("photo-1434389677669-e08b4cac3105"),description:"A soft knit layer for cool mornings and easy, comfortable outfits.",sizes:["S","M","L","XL"],colors:["#d8c7b3","#8c9b8c"],keywords:"cardigan knit sweater winter",brand:"Muse Studio",colorNames:["Oat","Sage"],stock:11},
  {id:58,name:"Relaxed Linen Shorts",category:"Men",type:"Clothing",mrp:1299,price:899,rating:4.2,tag:"WEEKEND READY",photo:image("photo-1515886657613-9f3515b0c78f"),description:"Easy linen-blend shorts for warm days, holidays and laid-back weekends.",sizes:["S","M","L","XL"],colors:["#c7b697","#4c6558"],keywords:"shorts linen summer casual",brand:"Northline",colorNames:["Sand","Olive"],stock:9},
  {id:59,name:"Everyday Running Cap",category:"Accessories",type:"Accessories",mrp:899,price:599,rating:4.1,tag:"ON THE MOVE",photo:image("photo-1588850561407-ed78c282e89b"),description:"A lightweight cap for outdoor plans, travel days and casual styling.",sizes:["Adjustable"],colors:["#282b29","#ddd5c6"],keywords:"cap baseball hat sport",brand:"Stride Lab",colorNames:["Black","Stone"],stock:14},
  {id:60,name:"Sleek Chain Bracelet",category:"Accessories",type:"Jewellery",mrp:1199,price:849,rating:4.6,tag:"DAILY FAVOURITE",photo:image("photo-1611652022419-a9419f74343d"),description:"A simple polished bracelet that adds a quiet finishing touch to your everyday edit.",sizes:["One size"],colors:["#c6a66b","#c4c6c5"],keywords:"bracelet chain jewellery gold silver",brand:"Aster & Gold",colorNames:["Gold","Silver"],stock:5}

];

// Small catalogue metadata used by the advanced discovery filters.
const defaultBrands = ["Atelier Edit", "Northline", "Muse Studio", "Stride Lab", "Carryall Co.", "Aster & Gold", "Frame Theory", "Tempo Works", "Little Day"];
const colorLabels = ["Black", "White", "Blue", "Brown", "Green", "Pink", "Red", "Gold", "Silver", "Beige", "Neutral", "Multi"] ;
products.forEach((product, index) => {
  product.brand = product.brand || defaultBrands[index % defaultBrands.length];
  product.stock = product.stock ?? (5 + (product.id * 7) % 13);
  product.colorNames = product.colorNames || product.colors.map((hex, i) => colorLabels[(product.id + i * 3) % colorLabels.length]);
  product.isNew = product.id >= 41;
});

const $ = selector => document.querySelector(selector);
const productGrid = $("#productGrid");
const searchInput = $("#searchInput");
const sortSelect = $("#sortSelect");
const priceFilter = $("#priceFilter");
const scrim = $("#scrim");
const productDialog = $("#productDialog");
const drawer = $("#drawer");
const aiDialog = $("#aiDialog");
const compareDialog = $("#compareDialog");

let activeCategory = "All";
let wishlist = readStorage("stylecorner-pro-wishlist", []);
let bag = readStorage("stylecorner-pro-bag", []);
let recentlyViewed = readStorage("stylecorner-pro-recent", []);
let priceWatchList = readStorage("stylecorner-price-watch", []);
let savedOutfits = readStorage("stylecorner-saved-outfits", []);
let styleProfile = readStorage("stylecorner-style-profile", {style:"Casual",colors:"Neutrals",budget:2500,size:"M"});
let shoppingGoal = readStorage("stylecorner-shopping-goal", 5000);
let appliedCoupon = "";
let wishlistOnly = false;
let selectedProduct = null;
let selectedSize = "";
let compareIds = [];
let toastTimer;
let drawerMode = "bag";

function readStorage(key, fallback) {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
  catch { return fallback; }
}
function saveStorage() {
  try {
    localStorage.setItem("stylecorner-pro-wishlist", JSON.stringify(wishlist));
    localStorage.setItem("stylecorner-pro-bag", JSON.stringify(bag));
    localStorage.setItem("stylecorner-pro-recent", JSON.stringify(recentlyViewed));
    localStorage.setItem("stylecorner-price-watch", JSON.stringify(priceWatchList));
    localStorage.setItem("stylecorner-saved-outfits", JSON.stringify(savedOutfits));
    localStorage.setItem("stylecorner-style-profile", JSON.stringify(styleProfile));
    localStorage.setItem("stylecorner-shopping-goal", JSON.stringify(shoppingGoal));
  } catch { showToast("Browser storage is unavailable in this session."); }
}
function money(value) { return "₹" + value.toLocaleString("en-IN"); }
function discountPercent(product) { return Math.round((1 - product.price / product.mrp) * 100); }
function productById(id) { return products.find(product => product.id === Number(id)); }
function safeImageFallback(img) {
  img.onerror = () => { img.onerror = null; img.style.display = "none"; img.parentElement.classList.add("image-fallback"); };
}
function showToast(message) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function updateHeader() { $("#wishlistCount").textContent = wishlist.length; $("#bagCount").textContent = bag.length; }

function getVisibleProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = products.filter(product => {
    const searchable = `${product.name} ${product.category} ${product.type} ${product.keywords}`.toLowerCase();
    const matchesSearch = searchable.includes(query);
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesWishlist = !wishlistOnly || wishlist.includes(product.id);
    let matchesPrice = true;
    if (priceFilter.value === "under500") matchesPrice = product.price < 500;
    if (priceFilter.value === "500to1000") matchesPrice = product.price >= 500 && product.price <= 1000;
    if (priceFilter.value === "above1000") matchesPrice = product.price > 1000;
    const brandValue = $("#brandFilter")?.value || "all";
    const colorValue = $("#colorFilter")?.value || "all";
    const sizeValue = $("#sizeFilter")?.value || "all";
    const ratingValue = Number($("#ratingFilter")?.value || 0);
    const matchesBrand = brandValue === "all" || product.brand === brandValue;
    const matchesColor = colorValue === "all" || product.colorNames.some(color => color.toLowerCase() === colorValue.toLowerCase());
    const matchesSize = sizeValue === "all" || product.sizes.includes(sizeValue);
    const matchesRating = product.rating >= ratingValue;
    return matchesSearch && matchesCategory && matchesWishlist && matchesPrice && matchesBrand && matchesColor && matchesSize && matchesRating;
  });
  if (sortSelect.value === "low") visible.sort((a,b) => a.price - b.price);
  if (sortSelect.value === "high") visible.sort((a,b) => b.price - a.price);
  if (sortSelect.value === "rating") visible.sort((a,b) => b.rating - a.rating);
  if (sortSelect.value === "discount") visible.sort((a,b) => discountPercent(b) - discountPercent(a));
  if (sortSelect.value === "newest") visible.sort((a,b) => b.id - a.id);
  return visible;
}
function renderProducts() {
  const visible = getVisibleProducts();
  $("#resultsCount").textContent = `Showing ${visible.length} ${visible.length === 1 ? "piece" : "pieces"}`;
  productGrid.innerHTML = visible.map(product => `
    <article class="product-card" data-product-id="${product.id}" tabindex="0" aria-label="View ${product.name}">
      <div class="product-photo">
        <img src="${product.photo}" alt="${product.name}" loading="lazy" />
        <span class="product-badge">${product.isNew ? "NEW IN" : product.tag}</span>
        <button class="product-heart ${wishlist.includes(product.id) ? "saved" : ""}" data-action="wishlist" aria-label="${wishlist.includes(product.id) ? "Remove from" : "Add to"} saved items">${wishlist.includes(product.id) ? "♥" : "♡"}</button>
        <button class="price-watch ${priceWatchList.includes(product.id) ? "watching" : ""}" data-action="watch" title="Watch price">${priceWatchList.includes(product.id) ? "◉" : "◎"}</button>
        <label class="compare-check" title="Add to compare"><input type="checkbox" data-action="compare" ${compareIds.includes(product.id) ? "checked" : ""} /> Compare</label>
        <button class="quick-add" data-action="quick">QUICK VIEW &nbsp; ↗</button>
      </div>
      <div class="product-info">
        <div class="product-meta"><span>${product.category} · ${product.brand}</span><span class="product-rating">★ ${product.rating.toFixed(1)}</span></div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-subrow"><span class="product-price">${money(product.price)} <del>${money(product.mrp)}</del></span><span class="product-save">${discountPercent(product)}% OFF</span></div>
        <div class="product-swatches">${product.colors.slice(0,4).map(color => `<i style="background:${color}"></i>`).join("")}<small>${product.stock <= 5 ? `Only ${product.stock} left` : "In stock"}</small></div>
      </div>
    </article>`).join("");
  productGrid.querySelectorAll("img").forEach(safeImageFallback);
  $("#emptyState").classList.toggle("hidden", visible.length > 0);
  productGrid.classList.toggle("hidden", visible.length === 0);
  renderRecent();
}
function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".filter-chip").forEach(button => button.classList.toggle("selected", button.dataset.category === category));
  renderProducts();
}
function toggleWishlist(id) {
  if (wishlist.includes(id)) { wishlist = wishlist.filter(item => item !== id); showToast("Removed from your saved pieces"); }
  else { wishlist.push(id); showToast("Saved to your wishlist ♥"); }
  saveStorage(); updateHeader(); renderProducts();
  if (selectedProduct?.id === id) updateDialogSaveButton();
}
function addRecentlyViewed(id) {
  recentlyViewed = [id, ...recentlyViewed.filter(item => item !== id)].slice(0,6); saveStorage(); if(typeof renderWrapped === "function") renderWrapped();
}
function openProduct(id) {
  const product = productById(id); if (!product) return;
  selectedProduct = product; selectedSize = ""; addRecentlyViewed(product.id);
  $("#dialogImage").src = product.photo; $("#dialogImage").alt = product.name; safeImageFallback($("#dialogImage"));
  $("#dialogCategory").textContent = `${product.category.toUpperCase()} / ${product.type.toUpperCase()}`;
  $("#dialogProductName").textContent = product.name;
  $("#dialogRating").innerHTML = `★ ${product.rating.toFixed(1)} <span>· A StyleCorner favourite</span>`;
  $("#dialogPrice").innerHTML = `${money(product.price)} <del>${money(product.mrp)}</del> <span class="product-save">${discountPercent(product)}% OFF</span>`;
  $("#dialogDescription").textContent = product.description;
  const stockLine = $("#dialogStock"); if (stockLine) stockLine.textContent = product.stock <= 5 ? `Only ${product.stock} left in this demo collection` : "Available in this demo collection";
  const ratingPanel = $("#dialogReviews"); if (ratingPanel) ratingPanel.innerHTML = renderProductReviews(product);
  const completeLook = $("#completeLookItems"); if (completeLook) completeLook.innerHTML = renderCompleteLook(product).map(item => `<button class="mini-product" data-related-id="${item.id}"><img src="${item.photo}" alt=""/><span><b>${item.name}</b><small>${money(item.price)}</small></span></button>`).join("");
  $("#sizeList").innerHTML = product.sizes.map(size => `<button data-size="${size}">${size}</button>`).join("");
  $("#sizeMessage").textContent = "Choose to add to bag"; updateDialogSaveButton(); renderRecent();
  scrim.classList.remove("hidden"); productDialog.classList.remove("hidden");
}
function updateDialogSaveButton() {
  if (!selectedProduct) return;
  $("#dialogSaveButton").textContent = wishlist.includes(selectedProduct.id) ? "♥ Saved to wishlist" : "♡ Save to wishlist";
}
function closeProduct() { productDialog.classList.add("hidden"); if (drawer.classList.contains("hidden") && aiDialog.classList.contains("hidden") && compareDialog.classList.contains("hidden")) scrim.classList.add("hidden"); }
function addToBag(product, size) {
  bag.push({cartId: `${Date.now()}-${Math.random()}`, id:product.id, size}); saveStorage(); updateHeader(); closeProduct(); showToast(`${product.name} added to your bag`);
}
function openDrawer(mode = "bag") {
  drawerMode = mode;
  $("#drawerTitle").textContent = mode === "wishlist" ? "Your saved pieces" : "Your bag";
  const rows = mode === "wishlist"
    ? wishlist.map(id => ({product:productById(id), size:"Saved", cartId:id})).filter(row => row.product)
    : bag.map(row => ({...row, product:productById(row.id)})).filter(row => row.product);
  $("#drawerList").innerHTML = rows.length ? rows.map(row => `
    <div class="drawer-row"><img src="${row.product.photo}" alt="" /><div><strong>${row.product.name}</strong><small>${row.product.category} · ${row.size}</small><br /><small>${money(row.product.price)}</small></div><button class="remove-item" data-remove="${row.cartId}" data-mode="${mode}">REMOVE</button></div>`).join("") : `<div class="drawer-empty">${mode === "wishlist" ? "Your saved pieces will find a home here." : "Your bag is ready for a good find."}<br /><br />✳</div>`;
  if (mode === "wishlist") {
    $("#drawerFooter").innerHTML = `<button class="button button-dark" id="drawerContinue" style="width:100%">Keep exploring ↗</button><p class="drawer-note">Your saved pieces stay on this device for next time.</p>`;
  } else {
    const total = rows.reduce((sum,row) => sum + row.product.price,0);
    $("#drawerFooter").innerHTML = `<div class="drawer-total"><span>Subtotal</span><span>${money(total)}</span></div><div class="coupon-apply"><input id="couponInput" placeholder="Coupon code" value="${appliedCoupon}"/><button id="applyCouponButton">Apply</button></div><div id="couponMessage" class="coupon-message"></div><div class="drawer-total"><span>Estimated total</span><strong id="drawerGrandTotal">${money(total)}</strong></div><button class="button button-dark" id="demoCheckout" style="width:100%">Continue to checkout ↗</button><p class="drawer-note">Demo checkout only — no payment is collected. Free delivery on orders over ₹1,499.</p>`;
  }
  drawer.querySelectorAll("img").forEach(safeImageFallback);
  scrim.classList.remove("hidden"); drawer.classList.remove("hidden");
}
function closeDrawer() { drawer.classList.add("hidden"); if (productDialog.classList.contains("hidden") && aiDialog.classList.contains("hidden") && compareDialog.classList.contains("hidden")) scrim.classList.add("hidden"); }
function resetFilters() { searchInput.value=""; sortSelect.value="featured"; priceFilter.value="all"; ["#brandFilter", "#colorFilter", "#sizeFilter", "#ratingFilter"].forEach(id => { if($(id)) $(id).value="all"; }); wishlistOnly=false; $("#wishlistOnlyButton").classList.remove("active"); setCategory("All"); }


function renderRecent() {
  const section = $("#recentSection");
  const list = recentlyViewed.map(productById).filter(Boolean).slice(0,5);
  section.classList.toggle("hidden", list.length === 0);
  $("#recentProducts").innerHTML = list.map(product => `<button class="recent-product" data-recent-id="${product.id}"><img src="${product.photo}" alt="" /><span><strong>${product.name}</strong><small>${money(product.price)}</small></span></button>`).join("");
  $("#recentProducts").querySelectorAll("img").forEach(safeImageFallback);
}
$("#recentProducts").addEventListener("click", event => { const item = event.target.closest("[data-recent-id]"); if (item) openProduct(item.dataset.recentId); });

// Product grid: event delegation keeps the code short and handles dynamically drawn cards.
productGrid.addEventListener("click", event => {
  const card = event.target.closest(".product-card"); if (!card) return;
  const id = Number(card.dataset.productId);
  if (event.target.closest('[data-action="wishlist"]')) { event.stopPropagation(); toggleWishlist(id); return; }
  if (event.target.closest('[data-action="watch"]')) { event.stopPropagation(); togglePriceWatch(id); return; }
  if (event.target.closest('[data-action="compare"]')) return;
  openProduct(id);
});
productGrid.addEventListener("change", event => {
  if (!event.target.matches('[data-action="compare"]')) return;
  const id = Number(event.target.closest(".product-card").dataset.productId);
  if (event.target.checked) {
    if (compareIds.length >= 3) { event.target.checked=false; showToast("Compare up to 3 pieces at a time"); return; }
    compareIds.push(id);
  } else compareIds = compareIds.filter(item => item !== id);
  updateCompareDock();
});
productGrid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.classList.contains("product-card")) { event.preventDefault(); openProduct(event.target.dataset.productId); }
});
$("#categoryFilters").addEventListener("click", event => { const button=event.target.closest("[data-category]"); if(button) setCategory(button.dataset.category); });
searchInput.addEventListener("input",renderProducts); sortSelect.addEventListener("change",renderProducts); priceFilter.addEventListener("change",renderProducts);
["#brandFilter", "#colorFilter", "#sizeFilter", "#ratingFilter"].forEach(id => $(id)?.addEventListener("change", renderProducts));
$("#wishlistOnlyButton").addEventListener("click", () => { wishlistOnly=!wishlistOnly; $("#wishlistOnlyButton").classList.toggle("active",wishlistOnly); renderProducts(); });
$("#clearFiltersButton").addEventListener("click",resetFilters); $("#emptyResetButton").addEventListener("click",resetFilters);
document.querySelectorAll("[data-category-jump]").forEach(button => button.addEventListener("click", () => { setCategory(button.dataset.categoryJump); $("#shop").scrollIntoView({behavior:"smooth"}); }));
document.querySelectorAll("[data-look]").forEach(button => button.addEventListener("click", () => {
  const look = button.dataset.look;
  const terms = {everyday:"casual sneakers tee",neutral:"linen shirt watch tote",bold:"dress earrings bag"};
  searchInput.value = terms[look] || ""; setCategory("All"); $("#shop").scrollIntoView({behavior:"smooth"}); renderProducts();
}));

// Product dialog controls.
$("#closeProductDialog").addEventListener("click",closeProduct);
$("#sizeList").addEventListener("click",event => { const button=event.target.closest("[data-size]"); if(!button)return; selectedSize=button.dataset.size; $("#sizeList").querySelectorAll("button").forEach(item=>item.classList.toggle("selected",item===button)); $("#sizeMessage").textContent=`${selectedSize} selected`; });
$("#dialogAddButton").addEventListener("click",()=>{ if(!selectedProduct)return; if(!selectedSize){$("#sizeMessage").textContent="Please choose a size first";showToast("Choose a size before adding to bag");return;}addToBag(selectedProduct,selectedSize); });
$("#dialogSaveButton").addEventListener("click",()=>{if(selectedProduct)toggleWishlist(selectedProduct.id);});

// Drawer controls.
$("#openBagButton").addEventListener("click",()=>openDrawer("bag")); $("#openWishlistButton").addEventListener("click",()=>openDrawer("wishlist")); $("#closeDrawer").addEventListener("click",closeDrawer);
$("#drawerList").addEventListener("click",event=>{const button=event.target.closest("[data-remove]");if(!button)return;const id=Number(button.dataset.remove);if(button.dataset.mode==="wishlist")wishlist=wishlist.filter(item=>item!==id);else bag=bag.filter(item=>item.cartId!==button.dataset.remove);saveStorage();updateHeader();openDrawer(drawerMode);renderProducts();});
$("#drawerFooter").addEventListener("click",event=>{if(event.target.id==="demoCheckout")showToast("Demo checkout — payment is not connected.");if(event.target.id==="drawerContinue")closeDrawer();if(event.target.id==="applyCouponButton"){const code=$("#couponInput").value.trim().toUpperCase();const total=bag.reduce((sum,row)=>sum+(productById(row.id)?.price||0),0);let discount=0;let message="Coupon not recognised. Try STYLE10, FIRST15 or FREESHIP.";if(code==="STYLE10"){discount=Math.round(total*.10);message=`STYLE10 applied: ${money(discount)} demo discount.`;}else if(code==="FIRST15"){discount=Math.round(total*.15);message=`FIRST15 applied: ${money(discount)} demo discount.`;}else if(code==="FREESHIP"){message="FREESHIP applied: delivery fee waived in this demo.";}if($("#couponMessage"))$("#couponMessage").textContent=message;if($("#drawerGrandTotal"))$("#drawerGrandTotal").textContent=money(Math.max(0,total-discount));appliedCoupon=code;}});
scrim.addEventListener("click",()=>{closeProduct();closeDrawer();closeStyleAI();closeCompare();});

// Style AI: local recommendation logic. It does not call an external AI service.
function openStyleAI() { closeProduct(); closeDrawer(); closeCompare(); scrim.classList.remove("hidden"); aiDialog.classList.remove("hidden"); $("#aiPromptInput").focus(); }
function closeStyleAI() { aiDialog.classList.add("hidden"); if(productDialog.classList.contains("hidden")&&drawer.classList.contains("hidden")&&compareDialog.classList.contains("hidden"))scrim.classList.add("hidden"); }
["#navAiButton","#heroAiButton","#openStyleAiButton"].forEach(selector=>$(selector).addEventListener("click",openStyleAI)); $("#closeAiDialog").addEventListener("click",closeStyleAI);
function chooseStyleProducts(prompt) {
  const text=prompt.toLowerCase();
  let ids=[1,9,18]; let heading="An easy everyday edit"; let advice="Start with one comfortable base, add a clean shoe and finish with one small detail. Keep it relaxed and make it yours.";
  if(/office|interview|formal|meeting|work/.test(text)){ids=[4,11,16,8];heading="Polished, without trying too hard";advice="Try a crisp shirt with a clean bottom, then add loafers or a simple watch. Keep the palette calm and let the fit do the work.";}
  else if(/college|campus|class|school|uni|fest/.test(text)){ids=[2,24,9,13,19];heading="Campus, but make it you";advice="Build around denim or an easy tee, then keep your shoes comfortable. A tote or backpack makes the look practical without losing personality.";}
  else if(/party|birthday|night|date|dinner/.test(text)){ids=[22,14,18,32,20];heading="A little main-character energy";advice="Choose one piece that feels special, then keep the accessories intentional. A small bag and one jewellery detail can bring the whole look together.";}
  else if(/wedding|festive|festival|traditional|celebrat/.test(text)){ids=[5,18,33,14,12];heading="A celebration-ready edit";advice="Let the statement piece lead. Add a complementary accessory and comfortable footwear so you can enjoy the whole occasion.";}
  else if(/travel|trip|vacation|airport|holiday/.test(text)){ids=[21,2,9,34,15];heading="Ready for the long way round";advice="Go for breathable layers, comfortable shoes and a hands-free bag. Choose pieces that can be mixed and matched across the trip.";}
  else if(/gym|run|sport|workout|active/.test(text)){ids=[31,10,7,34];heading="Move-easy essentials";advice="Choose pieces that feel comfortable for movement, then keep your extras practical. Make sure your footwear suits the activity.";}
  else if(/kids|child|children/.test(text)){ids=[3,6,26,27];heading="Little-day favourites";advice="Keep it playful and comfortable. Easy layers and pieces that can handle a busy day are always a good starting point.";}
  else if(/minimal|simple|neutral|beige|white|black/.test(text)){ids=[21,4,17,11,15];heading="The quiet classic edit";advice="A simple colour story makes mixing pieces easy. Try one neutral base, a clean accessory and a shoe that works across outfits.";}
  else if(/colour|color|bold|bright|statement/.test(text)){ids=[22,5,10,18,19];heading="A little colour, a lot of character";advice="Pick one expressive piece and let the rest support it. You do not need everything to match perfectly for a look to feel cohesive.";}
  const budgetMatch=text.match(/(?:under|below|budget(?:\s+of)?|within)\s*₹?\s*(\d{3,5})/i)||text.match(/₹\s*(\d{3,5})/);
  let budget=budgetMatch?Number(budgetMatch[1]):null;
  let picks=ids.map(productById).filter(Boolean);
  if(budget){const affordable=picks.filter(p=>p.price<=budget);if(affordable.length)picks=affordable;else{const cheaper=products.filter(p=>p.price<=budget).sort((a,b)=>b.rating-a.rating).slice(0,3);if(cheaper.length)picks=cheaper;}}
  picks=picks.slice(0,3);
  if(!picks.length)picks=[products[0],products[8],products[17]];
  return {heading,advice,picks,budget};
}
function sendAiMessage(message) {
  const clean=message.trim();if(!clean)return;
  const chat=$("#aiChat");
  const userBubble=document.createElement("div");userBubble.className="chat-bubble user-bubble";userBubble.textContent=clean;chat.append(userBubble);
  const result=chooseStyleProducts(clean);
  const assistant=document.createElement("div");assistant.className="chat-bubble assistant-bubble";
  const intro=document.createElement("div");intro.innerHTML=`<div class="ai-result-title">${result.heading}</div><div>${result.advice}</div>${result.budget?`<p style="margin:7px 0 0;font-size:8px;color:#72806f">Keeping your ₹${result.budget.toLocaleString("en-IN")} budget in mind where possible.</p>`:""}`;
  const cards=document.createElement("div");cards.className="ai-recommendations";
  result.picks.forEach(product=>{
    const card=document.createElement("div");card.className="ai-rec-card";
    card.innerHTML=`<img src="${product.photo}" alt="${product.name}" /><strong>${product.name}</strong><small>${money(product.price)}</small><button type="button" data-ai-product="${product.id}">View piece ↗</button>`;
    safeImageFallback(card.querySelector("img"));cards.append(card);
  });
  window.styleCornerLastAiPicks = result.picks;
  const actions = document.createElement("div"); actions.className="ai-result-actions";
  actions.innerHTML = `<button type="button" data-ai-save-look>♡ Save this look</button><button type="button" data-ai-add-look>Add look to bag ↗</button>`;
  assistant.append(intro,cards,actions);chat.append(assistant);chat.scrollTop=chat.scrollHeight;
}
$("#aiForm").addEventListener("submit",event=>{event.preventDefault();sendAiMessage($("#aiPromptInput").value);$("#aiPromptInput").value="";});
$("#aiGenerateQuick").addEventListener("click",()=>sendAiMessage(`${$("#aiOccasionQuick").value} ${$("#aiVibeQuick").value} outfit under ₹${$("#aiBudgetQuick").value} ${styleProfile.style} ${styleProfile.colors}`));
$(".ai-prompts").addEventListener("click",event=>{const button=event.target.closest("[data-prompt]");if(button)sendAiMessage(button.dataset.prompt);});
$("#aiChat").addEventListener("click",event=>{if(event.target.closest("[data-ai-save-look]")){const picks=window.styleCornerLastAiPicks||[];if(!picks.length)return;const total=picks.reduce((sum,p)=>sum+p.price,0);savedOutfits.unshift({name:"Style AI recommendation",ids:picks.map(p=>p.id),total,createdAt:new Date().toISOString()});savedOutfits=savedOutfits.slice(0,8);saveStorage();renderSavedOutfits();renderWrapped();showToast("Style AI look saved to your Outfit Lab ✦");return;}if(event.target.closest("[data-ai-add-look]")){addProductsToBag(window.styleCornerLastAiPicks||[]);closeStyleAI();openDrawer("bag");return;}const button=event.target.closest("[data-ai-product]");if(!button)return;closeStyleAI();openProduct(button.dataset.aiProduct);});

// Product comparison feature (up to three pieces).
function updateCompareDock(){
  const dock=$("#compareDock");dock.classList.toggle("hidden",compareIds.length===0);$("#compareCount").textContent=compareIds.length;
}
function openCompare(){
  if(compareIds.length<2){showToast("Select at least 2 pieces to compare");return;}
  const picks=compareIds.map(productById).filter(Boolean);
  const rows=[
    ["Piece",p=>`<img class="compare-product-img" src="${p.photo}" alt="${p.name}" /><div class="compare-product-name">${p.name}</div>`],
    ["Category",p=>p.category], ["Type",p=>p.type], ["Price",p=>money(p.price)], ["MRP",p=>money(p.mrp)], ["Discount",p=>`${discountPercent(p)}% off`], ["Rating",p=>`★ ${p.rating.toFixed(1)}`], ["Available sizes",p=>p.sizes.join(", ")]
  ];
  $("#compareTableWrap").innerHTML=`<table class="compare-table"><tbody>${rows.map(([label,render])=>`<tr><th>${label}</th>${picks.map(p=>`<td>${render(p)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  $("#compareTableWrap").querySelectorAll("img").forEach(safeImageFallback);
  scrim.classList.remove("hidden");compareDialog.classList.remove("hidden");
}
function closeCompare(){compareDialog.classList.add("hidden");if(productDialog.classList.contains("hidden")&&drawer.classList.contains("hidden")&&aiDialog.classList.contains("hidden"))scrim.classList.add("hidden");}
$("#viewCompareButton").addEventListener("click",openCompare);$("#clearCompareButton").addEventListener("click",()=>{compareIds=[];updateCompareDock();renderProducts();});$("#closeCompareDialog").addEventListener("click",closeCompare);

// Navigation, keyboard shortcuts and simple newsletter demo.
$("#mobileMenuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").addEventListener("click",event=>{if(event.target.closest("a"))$("#mainNav").classList.remove("open");});
$("#searchFocusButton").addEventListener("click",()=>{$("#shop").scrollIntoView({behavior:"smooth"});setTimeout(()=>searchInput.focus(),350);});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){closeProduct();closeDrawer();closeStyleAI();closeCompare();$("#mainNav").classList.remove("open");}
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();$("#shop").scrollIntoView({behavior:"smooth"});searchInput.focus();}
});
$("#newsletterForm").addEventListener("submit",event=>{event.preventDefault();const email=$("#newsletterEmail").value.trim();if(!email)return;$("#newsletterMessage").textContent="You're on the list — thanks for stopping by! ✦";$("#newsletterEmail").value="";showToast("Thanks for joining the StyleCorner edit!");});


// -----------------------------------------------------------------------------
// STYLECORNER 2.0 — interactive add-ons. These are browser-only demo features.
// -----------------------------------------------------------------------------
function renderFilterOptions() {
  const fill = (selector, values, label) => {
    const select = $(selector); if (!select) return;
    const selected = select.value || "all";
    select.innerHTML = `<option value="all">${label}</option>` + [...new Set(values)].sort().map(value => `<option value="${value}">${value}</option>`).join("");
    if ([...select.options].some(option => option.value === selected)) select.value = selected;
  };
  fill("#brandFilter", products.map(p => p.brand), "All brands");
  fill("#colorFilter", products.flatMap(p => p.colorNames), "All colours");
  fill("#sizeFilter", products.flatMap(p => p.sizes), "All sizes");
  const suggestions = $("#productSuggestions");
  if (suggestions) suggestions.innerHTML = [...new Set(products.flatMap(p => [p.name, p.category, p.type, p.brand]))].map(value => `<option value="${value}">`).join("");
}
function togglePriceWatch(id) {
  if (priceWatchList.includes(id)) priceWatchList = priceWatchList.filter(item => item !== id);
  else priceWatchList.push(id);
  saveStorage(); updateHeader(); renderProducts(); renderPriceWatch();
  showToast(priceWatchList.includes(id) ? "Price watch added — we'll keep it on your radar." : "Removed from price watch");
}
function renderPriceWatch() {
  const host = $("#priceWatchItems"); if (!host) return;
  const watched = priceWatchList.map(productById).filter(Boolean);
  host.innerHTML = watched.length ? watched.slice(0,3).map(p => `<button class="watch-row" data-watch-product="${p.id}"><img src="${p.photo}" alt=""/><span><b>${p.name}</b><small>${money(p.price)} · ${p.stock <= 5 ? "Low stock" : "In stock"}</small></span><i>↗</i></button>`).join("") : `<div class="empty-inline">No price watches yet. Tap ◎ on any product to save it here.</div>`;
  host.querySelectorAll("img").forEach(safeImageFallback);
}
function renderCompleteLook(product) {
  const map = {
    Clothing: products.filter(p => ["Footwear","Bags","Watches","Eyewear","Jewellery","Accessories"].includes(p.type)),
    Footwear: products.filter(p => p.category === "Men" || p.category === "Women"),
    Bags: products.filter(p => ["Clothing","Footwear"].includes(p.type)),
    Watches: products.filter(p => p.category === "Men" || p.category === "Women"),
    Eyewear: products.filter(p => p.type === "Clothing" || p.type === "Footwear"),
    Jewellery: products.filter(p => p.category === "Women" || p.category === "Men"),
    Accessories: products.filter(p => p.type === "Clothing" || p.type === "Footwear")
  };
  return (map[product.type] || products.filter(p => p.id !== product.id)).filter(p => p.id !== product.id).sort((a,b) => b.rating-a.rating).slice(0,3);
}
function renderProductReviews(product) {
  const templates = [
    ["Aarohi M.","The details are lovely and it feels easy to style. Would pair it with neutral basics.","★★★★★"],
    ["Kabir S.","Good everyday pick. The product photos and description made the choice easy.","★★★★☆"],
    ["Mira R.","A versatile piece that works with more than one outfit. Nice value in this demo edit.","★★★★★"]
  ];
  return `<div class="eyebrow">COMMUNITY NOTES</div><h3>What people might say</h3><div class="review-list">${templates.slice(0,2).map((r,i)=>`<article><div class="review-person"><b>${r[0]}</b><span>${r[2]}</span></div><p>${r[1]}</p><small>Illustrative demo review · ${i===0?"Helpful style note":"Community sample"}</small></article>`).join("")}</div>`;
}
function renderTrending() {
  const host = $("#trendingProducts"); if (!host) return;
  const picks = [...products].sort((a,b) => (b.rating*10 + discountPercent(b)) - (a.rating*10 + discountPercent(a))).slice(0,8);
  host.innerHTML = picks.map(p => `<button class="trend-card" data-trend-id="${p.id}"><span class="trend-photo"><img src="${p.photo}" alt="${p.name}" loading="lazy"/><i>✦</i></span><span class="trend-meta">${p.category} · ★ ${p.rating.toFixed(1)}</span><b>${p.name}</b><strong>${money(p.price)}</strong></button>`).join("");
  host.querySelectorAll("img").forEach(safeImageFallback);
}
const lookMap = [2,9,17];
function renderShopLook() {
  const host = $("#shopLookProducts");
  host.innerHTML = lookMap.map(id => productById(id)).filter(Boolean).map(p => `<button class="look-item" data-look-product="${p.id}"><img src="${p.photo}" alt=""/><span><b>${p.name}</b><small>${money(p.price)}</small></span><i>↗</i></button>`).join("");
  host.querySelectorAll("img").forEach(safeImageFallback);
}
function chooseOutfit(occasion, mood, budget) {
  let categoryOrder = ["Women","Shoes","Bags","Accessories"];
  if (occasion === "office") categoryOrder = ["Men","Shoes","Accessories","Bags"];
  if (occasion === "college") categoryOrder = ["Men","Women","Shoes","Bags"];
  if (occasion === "festive" || occasion === "party") categoryOrder = ["Women","Accessories","Shoes","Bags"];
  if (occasion === "travel") categoryOrder = ["Men","Women","Shoes","Bags"];
  const moodWords = {minimal:/minimal|neutral|classic|white|black|beige/i, street:/street|bold|graphic|sneaker|cargo/i, classic:/classic|formal|office|smart/i, bold:/bold|bright|party|statement/i, casual:/casual|everyday|college|travel/i};
  let candidates = products.filter(p => p.category !== "Kids");
  const relevant = candidates.filter(p => moodWords[mood]?.test(`${p.name} ${p.keywords} ${p.brand}`));
  if (relevant.length >= 3) candidates = relevant;
  const top = candidates.filter(p => p.type === "Clothing").sort((a,b)=>b.rating-a.rating)[0];
  const shoe = candidates.filter(p => p.type === "Footwear").sort((a,b)=>b.rating-a.rating)[0];
  const bagOrAcc = candidates.filter(p => ["Bags","Watches","Eyewear","Jewellery","Accessories"].includes(p.type) && p.id !== top?.id && p.id !== shoe?.id).sort((a,b)=>b.rating-a.rating)[0];
  let picks = [top,shoe,bagOrAcc].filter(Boolean);
  // If the selection exceeds the budget, replace with lower-priced complementary pieces.
  if (picks.reduce((sum,p)=>sum+p.price,0) > budget) {
    const cheapTop = products.filter(p=>p.type==="Clothing" && p.category!=="Kids" && p.price<=budget*.48).sort((a,b)=>b.rating-a.rating)[0];
    const cheapShoe = products.filter(p=>p.type==="Footwear" && p.price<=budget*.35).sort((a,b)=>b.rating-a.rating)[0];
    const cheapExtra = products.filter(p=>["Bags","Watches","Eyewear","Jewellery","Accessories"].includes(p.type) && p.price<=budget*.22).sort((a,b)=>b.rating-a.rating)[0];
    picks = [cheapTop,cheapShoe,cheapExtra].filter(Boolean);
  }
  return picks.slice(0,3);
}
let currentGeneratedOutfit = [];
function renderOutfitResults(picks, occasion, mood, budget) {
  currentGeneratedOutfit = picks;
  const host = $("#outfitResult");
  if (!picks.length) {host.innerHTML = `<div class="lab-placeholder">Try increasing your budget a little to build a complete look.</div>`;return;}
  const total = picks.reduce((sum,p)=>sum+p.price,0);
  host.innerHTML = `<div class="outfit-result-head"><div><small>${occasion.toUpperCase()} / ${mood.toUpperCase()}</small><h4>Your curated combination</h4></div><strong>${money(total)}</strong></div><div class="outfit-result-products">${picks.map((p,index)=>`<div class="outfit-piece-wrap"><button class="outfit-piece" data-outfit-product="${p.id}"><img src="${p.photo}" alt="${p.name}"/><span><b>${p.name}</b><small>${p.category} · ${money(p.price)}</small></span></button><button class="swap-piece" data-swap-index="${index}">↻ Swap</button></div>`).join("")}</div><p class="outfit-advice">Style note: Let one piece lead, keep the rest balanced, and choose what feels comfortable and true to you.</p><div class="outfit-actions"><button id="saveCurrentOutfit" class="button button-dark">Save this look ♡</button><button id="addOutfitToBag" class="button button-line">Add pieces to bag ↗</button><button id="regenerateOutfit" class="text-link">Try another</button></div>${total>budget?`<small class="budget-warning">This combination is ${money(total-budget)} above your target. Swap one piece or raise the budget.</small>`:`<small class="budget-ok">Within your ${money(budget)} target ✦</small>`}`;
  host.querySelectorAll("img").forEach(safeImageFallback);
}
function renderSavedOutfits() {
  $("#savedOutfitCount").textContent = `${savedOutfits.length} saved`;
  $("#savedOutfits").innerHTML = savedOutfits.length ? savedOutfits.slice(0,4).map((look,i)=>`<button class="saved-outfit" data-saved-outfit="${i}"><span>✳</span><b>${look.name}</b><small>${look.ids.length} pieces · ${money(look.total)}</small></button>`).join("") : `<small class="empty-inline">Your saved outfit formulas will appear here.</small>`;
}
function saveCurrentOutfit() {
  if (!currentGeneratedOutfit.length) return;
  const total = currentGeneratedOutfit.reduce((sum,p)=>sum+p.price,0);
  savedOutfits.unshift({name:`${$("#labOccasion").value} ${$("#labMood").value} edit`,ids:currentGeneratedOutfit.map(p=>p.id),total,createdAt:new Date().toISOString()});
  savedOutfits = savedOutfits.slice(0,8); saveStorage(); renderSavedOutfits(); renderWrapped(); showToast("Your look has been saved ✦");
}
function updateGoal() {
  const budget = Math.max(500, Number($("#goalBudgetInput")?.value || shoppingGoal));
  shoppingGoal = budget; saveStorage();
  const total = bag.reduce((sum,row)=>sum+(productById(row.id)?.price||0),0);
  const percent = Math.min(100,Math.round(total/budget*100));
  $("#goalProgress").style.width = percent + "%";
  $("#goalSpent").textContent = `${money(total)} in your bag`;
  $("#goalPercent").textContent = `${percent}% of ${money(budget)}`;
}
function renderWrapped() {
  $("#profileSavedCount").textContent = wishlist.length;
  $("#profileRecentCount").textContent = recentlyViewed.length;
  $("#profileOutfitCount").textContent = savedOutfits.length;
  $("#wrappedSaved").textContent = String(wishlist.length).padStart(2,"0");
  $("#wrappedViews").textContent = String(recentlyViewed.length).padStart(2,"0");
  $("#wrappedLooks").textContent = String(savedOutfits.length).padStart(2,"0");
  const counts = {};
  recentlyViewed.map(productById).filter(Boolean).forEach(p=>counts[p.category]=(counts[p.category]||0)+1);
  const top = Object.entries(counts).sort((a,b)=>b[1]-a[1])[0]?.[0] || "—";
  $("#wrappedCategory").textContent = top;
}
function loadStyleProfile() {
  $("#profileStyle").value = styleProfile.style || "Casual";
  $("#profileColors").value = styleProfile.colors || "Neutrals";
  $("#profileSize").value = styleProfile.size || "M";
  $("#profileBudget").value = styleProfile.budget || 2500;
  $("#goalBudgetInput").value = shoppingGoal;
  updateGoal();
}
function addProductsToBag(picks) {
  picks.forEach(p=>bag.push({cartId:`${Date.now()}-${Math.random()}`,id:p.id,size:p.sizes[0]}));
  saveStorage(); updateHeader(); updateGoal(); showToast(`${picks.length} outfit pieces added to your demo bag`);
}
function showGiftResults() {
  const who = $("#giftRecipient").value, budget = Number($("#giftBudget").value);
  let list = products.filter(p=>p.price<=budget && p.type!=="Clothing");
  if (who === "women") list = list.filter(p=>["Women","Bags","Accessories","Shoes"].includes(p.category));
  if (who === "men") list = list.filter(p=>["Men","Accessories","Shoes","Bags"].includes(p.category));
  if (who === "kids") list = list.filter(p=>p.category==="Kids" || p.name.toLowerCase().includes("kids"));
  if (who === "friend") list = list.filter(p=>["Bags","Accessories","Shoes"].includes(p.category));
  list = list.sort((a,b)=>b.rating-a.rating).slice(0,3);
  $("#giftResults").innerHTML = `<div class="gift-results-head"><small>${$("#giftOccasion").value.toUpperCase()} / GIFT EDIT</small><h3>Thoughtful little finds.</h3></div>${list.length?list.map(p=>`<button class="gift-product" data-gift-product="${p.id}"><img src="${p.photo}" alt=""/><span><b>${p.name}</b><small>${money(p.price)} · ★ ${p.rating.toFixed(1)}</small></span><i>↗</i></button>`).join(""):`<p>No gifts fit that budget yet. Try the next budget band.`}`;
  $("#giftResults").querySelectorAll("img").forEach(safeImageFallback);
}
function renderCommunity() {
  const reviews = [
    ["Nisha P.","Love how the collection brings the whole outfit together. The styling suggestions make browsing more fun.","★★★★★","Everyday style"],
    ["Rohan K.","The product comparison is genuinely useful when I am choosing between two similar pieces.","★★★★★","Smart shopping"],
    ["Meera D.","Found a simple outfit idea for a weekend plan and saved the whole combination for later.","★★★★☆","Outfit inspiration"]
  ];
  $("#communityReviews").innerHTML = reviews.map(r=>`<article class="community-review"><div class="community-review-stars">${r[2]}</div><p>“${r[1]}”</p><div class="review-person"><b>${r[0]}</b><small>${r[3]}</small></div></article>`).join("");
}
function shopAssistantReply(prompt) {
  const text = prompt.toLowerCase();
  const budgetMatch = text.match(/(?:under|below|max|within|budget)\s*₹?\s*(\d{3,5})/) || text.match(/₹\s*(\d{3,5})/);
  const budget = budgetMatch ? Number(budgetMatch[1]) : null;
  let candidates = products.filter(p => `${p.name} ${p.category} ${p.type} ${p.keywords} ${p.brand}`.toLowerCase().includes(text.replace(/under|below|max|within|budget|₹|\d+/g,"").trim()));
  if (/sneaker|shoe|footwear|trainer|loafers/.test(text)) candidates = products.filter(p=>p.type==="Footwear");
  else if (/watch/.test(text)) candidates = products.filter(p=>p.type==="Watches");
  else if (/bag|tote|handbag/.test(text)) candidates = products.filter(p=>p.category==="Bags");
  else if (/dress|kurta|saree|shirt|jeans|clothes|clothing|top/.test(text)) candidates = products.filter(p=>p.type==="Clothing");
  else if (/glasses|sunglasses|eyewear/.test(text)) candidates = products.filter(p=>p.type==="Eyewear");
  else if (/jewel|necklace|bracelet|earring/.test(text)) candidates = products.filter(p=>p.type==="Jewellery");
  else if (/cheap|affordable|lowest|budget/.test(text)) candidates = [...products].sort((a,b)=>a.price-b.price);
  else if (/top rated|best rated|rating/.test(text)) candidates = [...products].sort((a,b)=>b.rating-a.rating);
  if (budget) candidates = candidates.filter(p=>p.price<=budget);
  candidates = candidates.sort((a,b)=>b.rating-a.rating).slice(0,4);
  if (!candidates.length) candidates = [...products].sort((a,b)=>b.rating-a.rating).slice(0,3);
  return candidates;
}
function sendShoppingAssistant(message) {
  const clean = message.trim(); if (!clean) return;
  const chat = $("#shoppingAssistantChat");
  const user = document.createElement("div"); user.className="assistant-user-message"; user.textContent=clean; chat.append(user);
  const picks = shopAssistantReply(clean);
  const reply = document.createElement("div"); reply.className="assistant-reply";
  reply.innerHTML = `<p>Here are a few pieces that match your request. You can open any product for its details.</p><div class="assistant-products">${picks.map(p=>`<button data-assistant-product="${p.id}"><img src="${p.photo}" alt=""/><span><b>${p.name}</b><small>${money(p.price)} · ★ ${p.rating.toFixed(1)}</small></span></button>`).join("")}</div>`;
  chat.append(reply); reply.querySelectorAll("img").forEach(safeImageFallback); chat.scrollTop=chat.scrollHeight;
}
function openShoppingAssistant(){ $("#shoppingAssistantPanel").classList.remove("hidden"); $("#shoppingAssistantInput").focus(); }
function closeShoppingAssistant(){ $("#shoppingAssistantPanel").classList.add("hidden"); }

// Wire new sections and micro-interactions.
renderFilterOptions(); renderTrending(); renderShopLook(); renderPriceWatch(); renderSavedOutfits(); renderCommunity(); loadStyleProfile(); renderWrapped();
$("#trendingProducts").addEventListener("click",event=>{const button=event.target.closest("[data-trend-id]");if(button)openProduct(button.dataset.trendId);});
$("#shopLookProducts").addEventListener("click",event=>{const button=event.target.closest("[data-look-product]");if(button)openProduct(button.dataset.lookProduct);});
$("#shopTheLook").addEventListener("click",event=>{const pin=event.target.closest("[data-hotspot]");if(pin)openProduct(pin.dataset.hotspot);});
$("#addShopLookButton").addEventListener("click",()=>{$("#outfitLab").scrollIntoView({behavior:"smooth"});currentGeneratedOutfit=lookMap.map(productById).filter(Boolean);renderOutfitResults(currentGeneratedOutfit,"everyday","casual",currentGeneratedOutfit.reduce((sum,p)=>sum+p.price,0));});
$("#generateOutfitButton").addEventListener("click",()=>{const occasion=$("#labOccasion").value,mood=$("#labMood").value,budget=Math.max(500,Number($("#labBudget").value||2500));const picks=chooseOutfit(occasion,mood,budget);renderOutfitResults(picks,occasion,mood,budget);});
$("#outfitResult").addEventListener("click",event=>{const swap=event.target.closest("[data-swap-index]");if(swap){const index=Number(swap.dataset.swapIndex);const current=currentGeneratedOutfit[index];const pool=products.filter(p=>p.category===current.category&&p.id!==current.id&&p.price<=Number($("#labBudget").value||2500));const replacement=pool.find(p=>!currentGeneratedOutfit.some(existing=>existing.id===p.id))||pool[0];if(replacement){currentGeneratedOutfit[index]=replacement;renderOutfitResults(currentGeneratedOutfit,$("#labOccasion").value,$("#labMood").value,Number($("#labBudget").value||2500));showToast(`${replacement.name} swapped into your look`);}else showToast("No alternative in this filter — try another mood");return;}const productButton=event.target.closest("[data-outfit-product]");if(productButton){openProduct(productButton.dataset.outfitProduct);return;}if(event.target.id==="saveCurrentOutfit")saveCurrentOutfit();if(event.target.id==="addOutfitToBag")addProductsToBag(currentGeneratedOutfit);if(event.target.id==="regenerateOutfit")$("#generateOutfitButton").click();});
$("#savedOutfits").addEventListener("click",event=>{const button=event.target.closest("[data-saved-outfit]");if(!button)return;const look=savedOutfits[Number(button.dataset.savedOutfit)];currentGeneratedOutfit=look.ids.map(productById).filter(Boolean);renderOutfitResults(currentGeneratedOutfit,"saved","your edit",look.total);$("#outfitLab").scrollIntoView({behavior:"smooth"});});
$("#styleProfileForm").addEventListener("submit",event=>{event.preventDefault();styleProfile={style:$("#profileStyle").value,colors:$("#profileColors").value,size:$("#profileSize").value,budget:Number($("#profileBudget").value||2500)};saveStorage();showToast("Your style preferences are saved ✦");});
$("#findGiftButton").addEventListener("click",showGiftResults);
$("#giftResults").addEventListener("click",event=>{const button=event.target.closest("[data-gift-product]");if(button)openProduct(button.dataset.giftProduct);});
$("#goalBudgetInput").addEventListener("change",updateGoal);
$("#showPriceWatchButton").addEventListener("click",()=>{$("#shop").scrollIntoView({behavior:"smooth"});showToast("Tap ◎ on any product to watch its price");});
$("#priceWatchItems").addEventListener("click",event=>{const button=event.target.closest("[data-watch-product]");if(button)openProduct(button.dataset.watchProduct);});
$("#refreshWrappedButton").addEventListener("click",()=>{renderWrapped();showToast("Your style story is up to date ✦");});
$("#watchThisPriceButton").addEventListener("click",()=>{if(selectedProduct)togglePriceWatch(selectedProduct.id);});
$("#giftThisProductButton").addEventListener("click",()=>{closeProduct();$("#giftFinder").scrollIntoView({behavior:"smooth"});showGiftResults();});
$("#completeLookItems").addEventListener("click",event=>{const button=event.target.closest("[data-related-id]");if(button)openProduct(button.dataset.relatedId);});
$("#dialogReviews").addEventListener("click",()=>{});
$("#shoppingAssistantButton").addEventListener("click",openShoppingAssistant); $("#shoppingAssistantOpen").addEventListener("click",openShoppingAssistant); $("#closeShoppingAssistant").addEventListener("click",closeShoppingAssistant);
$("#shoppingAssistantForm").addEventListener("submit",event=>{event.preventDefault();sendShoppingAssistant($("#shoppingAssistantInput").value);$("#shoppingAssistantInput").value="";});
$("#shoppingAssistantChat").addEventListener("click",event=>{const button=event.target.closest("[data-assistant-product]");if(button){closeShoppingAssistant();openProduct(button.dataset.assistantProduct);}});
document.querySelectorAll("[data-copy-coupon]").forEach(button=>button.addEventListener("click",()=>{const code=button.dataset.copyCoupon;appliedCoupon=code;const couponInput=$("#couponInput");if(couponInput)couponInput.value=code;showToast(`${code} copied — apply it in your bag`);}));
// Refresh the shopping goal whenever products are added or removed from the bag.
const originalUpdateHeader=updateHeader;
updateHeader=function(){originalUpdateHeader();if($("#goalBudgetInput"))updateGoal();renderWrapped();};



// Find a category-balanced outfit that stays within the customer's target budget.
function findAffordableCombination(budget, occasion="everyday", mood="casual") {
  const all = products.filter(p => p.category !== "Kids");
  const occasionWords = {
    office:/shirt|trouser|blazer|loafers|watch|belt|formal|classic|linen/i,
    college:/tee|jeans|sneaker|backpack|tote|hoodie|cargo/i,
    party:/dress|satin|bag|jewellery|earring|sunglasses|flats/i,
    festive:/saree|jewellery|earring|bracelet|sandal|bag|dress/i,
    travel:/linen|tee|jeans|sneaker|backpack|crossbody|shorts|tote/i,
    active:/running|sport|trainer|tee|cap|backpack|hoodie/i,
    everyday:/casual|everyday|tee|jeans|sneaker|shirt|tote/i
  };
  const moodWords = {
    minimal:/minimal|neutral|classic|white|black|beige|simple|clean|linen/i,
    street:/street|cargo|graphic|oversized|trainer|sneaker/i,
    bold:/bold|bright|statement|colour|color|graphic|satin/i,
    classic:/classic|formal|linen|shirt|loafers|watch/i,
    casual:/casual|everyday|tee|denim|sneaker|relaxed/i
  };
  const score = p => p.rating*10 + (p.isNew?2:0) + (occasionWords[occasion]?.test(`${p.name} ${p.keywords}`)?3:0) + (moodWords[mood]?.test(`${p.name} ${p.keywords} ${p.colorNames.join(" ")}`)?2:0);
  const clothes = all.filter(p=>p.type==="Clothing").sort((a,b)=>score(b)-score(a));
  const footwear = all.filter(p=>p.type==="Footwear").sort((a,b)=>score(b)-score(a));
  const extras = all.filter(p=>["Bags","Watches","Eyewear","Jewellery","Accessories"].includes(p.type)).sort((a,b)=>score(b)-score(a));
  let best = [], bestScore = -Infinity;
  for (const clothing of clothes) {
    for (const shoe of footwear) {
      if (clothing.id===shoe.id) continue;
      for (const extra of extras) {
        if (extra.id===clothing.id || extra.id===shoe.id) continue;
        const total = clothing.price + shoe.price + extra.price;
        if (total <= budget) {
          const candidateScore = score(clothing)+score(shoe)+score(extra) + (total/budget)*2;
          if (candidateScore > bestScore) { best=[clothing,shoe,extra]; bestScore=candidateScore; }
        }
      }
    }
  }
  if (best.length) return best;
  // A two-piece outfit is better than pretending a three-piece outfit fits.
  for (const clothing of clothes) for (const shoe of footwear) {
    const total=clothing.price+shoe.price;
    if (total<=budget) {
      const candidateScore=score(clothing)+score(shoe)+(total/budget);
      if(candidateScore>bestScore){best=[clothing,shoe];bestScore=candidateScore;}
    }
  }
  if (best.length) return best;
  return all.filter(p=>p.price<=budget).sort((a,b)=>score(b)-score(a)).slice(0,Math.min(3,all.length));
}
function chooseOutfit(occasion, mood, budget) {
  return findAffordableCombination(budget, occasion, mood);
}
function chooseStyleProducts(prompt) {
  const text = (prompt + " " + (styleProfile.style || "") + " " + (styleProfile.colors || "")).toLowerCase();
  let occasion = "everyday";
  if (/office|interview|formal|meeting|work/.test(text)) occasion = "office";
  else if (/college|campus|class|school|uni|fest/.test(text)) occasion = "college";
  else if (/party|birthday|night|date|dinner/.test(text)) occasion = "party";
  else if (/wedding|festive|festival|traditional|celebrat/.test(text)) occasion = "festive";
  else if (/travel|trip|vacation|airport|holiday/.test(text)) occasion = "travel";
  else if (/gym|run|sport|workout|active/.test(text)) occasion = "active";
  const budgetMatch = text.match(/(?:under|below|budget(?:\s+of)?|within)\s*₹?\s*(\d{3,5})/i) || text.match(/₹\s*(\d{3,5})/);
  const budget = budgetMatch ? Number(budgetMatch[1]) : Number(styleProfile.budget || 2500);
  const mood = /minimal|simple|neutral|beige|white|black/.test(text) ? "minimal" : /street|cargo|sneaker|oversized/.test(text) ? "street" : /bold|bright|statement|colour|color/.test(text) ? "bold" : /classic|formal/.test(text) ? "classic" : "casual";
  let picks = findAffordableCombination(budget, occasion, mood);
  const headingMap = {office:"Polished, without trying too hard",college:"Campus, but make it you",party:"A little main-character energy",festive:"A celebration-ready edit",travel:"Ready for the long way round",active:"Move-easy essentials",everyday:"Your easy everyday edit"};
  const adviceMap = {office:"Start with a clean base and add one smart finishing detail. Keep the fit comfortable so you can focus on your day.",college:"Build around one easy everyday piece, add comfortable footwear and choose a bag that works for your plans.",party:"Choose one piece that feels special, then let the accessories support it. You do not need everything to match perfectly.",festive:"Let the statement piece lead. Add one complementary detail and choose footwear you can comfortably enjoy the occasion in.",travel:"Go for pieces that mix and match, comfortable shoes and a practical bag. A little layering gives you options.",active:"Choose pieces designed for movement and comfort. Match your footwear to the activity and keep extras practical.",everyday:"Start with a comfortable base, add a shoe you can wear on repeat and finish with one personal detail."};
  return {heading:headingMap[occasion],advice:adviceMap[occasion],picks,budget};
}
// First render.
updateHeader();renderProducts();renderPriceWatch();renderWrapped();
