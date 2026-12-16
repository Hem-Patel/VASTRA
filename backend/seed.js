import fs from "fs/promises";
import path from "path";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/product.model.js";

dotenv.config();

const catalogTemplates = {
  shoes: {
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
    ],
    items: [
      ["Lab Court Low Sneakers", 3499, "Full-grain matte leather low-top sneakers with cushioned EVA midsole and gum rubber sole."],
      ["AeroStride Mesh Runners", 2799, "Breathable engineered knit running shoes with responsive foam heel support for daily wear."],
      ["Monolith Chunky Derby", 4299, "Polished black vegan leather derbies featuring an oversized lugged sole and stitched welt."],
      ["Heritage Canvas High-Tops", 1999, "Heavyweight 14oz organic cotton canvas high-tops with vulcanized rubber toe cap."],
      ["Velocity Trail Trainers", 3899, "All-terrain grip outsole paired with water-repellent ripstop upper and quick-lace system."],
      ["Suede Terrace Trainers", 3199, "Retro indoor court silhouette crafted from brushed cowhide suede with contrasting stripes."],
      ["CloudWalk Slip-On Mules", 1799, "Lightweight molded foam recovery clogs with contoured arch support and ventilated side ports."],
      ["Apex High-Top Basketball", 4599, "Padded ankle collar, perforated leather vamp, and high-traction herringbone rubber sole."],
      ["Oxford Brogue Dress Shoes", 3999, "Classic wingtip perforation detailing with hand-burnished tan finish and leather lining."],
      ["Minimalist Knit Sock Runners", 2499, "Seamless stretch-knit upper that hugs the foot with ultra-lightweight shock absorption."],
      ["Chelsea Lug-Sole Boots", 4899, "Elasticated side gussets with pull-tabs and chunky weatherproof TPR commando sole."],
      ["Retro 80s Jogger Sneakers", 2699, "Nylon and suede panelled retro runners with dual-density midsole cushioning."],
      ["Penny Loafer Classics", 3599, "Hand-stitched moccasin toe loafers in rich espresso leather with cushioned insole."],
      ["Carbon Plate Marathon Pro", 5999, "Featherweight racing shoe built for speed with energy-return midsole geometry."],
      ["Skate Pro Vulcanized Low", 2299, "Reinforced ollie zone suede upper with grippy waffle tread and padded tongue."],
      ["Strappy Leather Sandals", 1699, "Crisscross vegetable-tanned straps with adjustable buckle and cork-latex footbed."],
      ["Alpine Hiking Boots", 5299, "Ankle-stabilizing waterproof nubuck boots with deep multi-directional traction lugs."],
      ["Monochrome Triple-White Low", 2999, "Crisp all-white tumbled leather everyday sneaker with tonal stitching and subtle branding."],
      ["Espadrille Summer Flats", 1499, "Breathable woven linen upper set on a traditional braided jute sole with rubber base."],
      ["Studio Platform Sneakers", 3399, "Elevated 40mm platform cupsole paired with soft organic canvas upper."],
    ],
  },
  "t-shirts": {
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
    ],
    items: [
      ["Heavyweight 260GSM Boxy Tee", 1199, "Drop-shoulder oversized crewneck t-shirt crafted from 100% combed ring-spun cotton."],
      ["Archive Studio Graphic Tee", 1399, "Relaxed-fit off-white tee featuring minimalist back screenprint and ribbed collar."],
      ["Supima Everyday Crewneck", 999, "Ultra-soft breathable Supima cotton t-shirt with a tailored regular fit."],
      ["Vintage Acid-Wash Tee", 1299, "Enzyme-washed charcoal jersey with distressed collar ribbing and relaxed drape."],
      ["Waffle Knit Long-Sleeve Tee", 1499, "Textured thermal cotton waffle weave ideal for layering across seasons."],
      ["Striped Breton Sailor Tee", 1149, "Yarn-dyed navy and ecru horizontal stripes in midweight organic cotton."],
      ["Mock-Neck Essential Tee", 1099, "Elevated high-ribbed collar silhouette in dense 240GSM interlock cotton."],
      ["Pique Polo Collar Tee", 1599, "Breathable honeycomb cotton pique polo with two-button placket and split hem."],
      ["Pocket Utility Heavy Tee", 1199, "Garment-dyed sage green tee finished with a reinforced chest patch pocket."],
      ["Raglan Baseball Contrast Tee", 1049, "Three-quarter contrast sleeves with curved shirttail hem in soft cotton jersey."],
      ["V-Neck Slim Layering Tee", 899, "Clean shallow V-neck cut designed for seamless layering under jackets and suits."],
      ["Typography Back-Print Tee", 1349, "Bold architectural spec-sheet print on back with subtle chest emblem."],
      ["Bamboo-Cotton Silk-Touch Tee", 1249, "Moisture-wicking eco-blend fabric with natural odor resistance and cool feel."],
      ["Cropped Box-Fit Street Tee", 1199, "Modern boxy torso with slightly cropped waist length for high-waisted denim."],
      ["Henley 3-Button Ribbed Tee", 1399, "Textured slub cotton henley with corozo nut buttons and fitted cuffs."],
      ["Tie-Dye Earth Tone Tee", 1299, "Hand-dyed terracotta and sand spiral pattern on heavyweight cotton."],
      ["Athletic Dry-Fit Training Tee", 949, "Four-way stretch micro-mesh performance fabric with flatlock anti-chafe seams."],
      ["Embroidered Crest Pocket Tee", 1299, "Tone-on-tone chain-stitched monogram above chest pocket on ivory jersey."],
      ["Raw-Edge Rolled Hem Tee", 1099, "Casual sun-faded olive tee featuring unfinished rolled cuffs and hem."],
      ["3-Pack Core Essential Tees", 2199, "Value bundle of black, white, and heather grey 220GSM everyday crewnecks."],
    ],
  },
  jeans: {
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=800&q=80",
    ],
    items: [
      ["90s Loose Carpenter Denim", 2899, "Rigid 13.5oz indigo cotton denim with utility side pockets and wide straight-leg cut."],
      ["Selvedge Straight-Fit Jeans", 3499, "Raw dark-wash selvedge denim with classic five-pocket styling and copper rivets."],
      ["Washed Slate Baggy Jeans", 2599, "Enzyme-washed faded black denim featuring a relaxed thigh and clean hem stack."],
      ["Slim Tapered Stretch Jeans", 2299, "99% organic cotton with 1% elastane for all-day comfort and sharp ankle taper."],
      ["Vintage Light-Wash Mom Jeans", 2499, "High-rise waist with relaxed hip and tapered leg in nostalgic sky-blue wash."],
      ["Distressed Knee Ripped Denim", 2699, "Hand-abraded knee blowouts with reinforced backing on mid-blue vintage denim."],
      ["Ecru Off-White Straight Jeans", 2799, "Unbleached natural bull denim with contrast tobacco stitching and brass hardware."],
      ["Wide-Leg Pleated Denim", 2999, "Tailored front pleats meet heavyweight 14oz drape denim for an editorial silhouette."],
      ["Classic Bootcut Flare Jeans", 2599, "Fitted through the knee with a subtle flare opening built to sit over boots."],
      ["Black Rinse Stay-Dark Jeans", 2399, "Deep sulfur-dyed jet black denim engineered to resist fading wash after wash."],
      ["Cargo Multi-Pocket Denim", 3199, "Bellows thigh cargo pockets with snap flaps on washed olive-tinted denim."],
      ["Cropped Raw-Hem Ankle Jeans", 2199, "Ankle-grazing straight cut with frayed raw hem and mid-rise waistband."],
      ["Double-Knee Workwear Jeans", 3299, "Reinforced double-layer front panels with triple-needle stitched seams."],
      ["Acid-Grey Skinny Fit Jeans", 2099, "Super-stretch charcoal wash denim with sculpted fit from hip to ankle."],
      ["Patchwork Indigo Artisan Jeans", 3699, "Contrast tonal sashiko-inspired denim panels for a one-of-a-kind streetwear look."],
      ["High-Waist Wide Palazzo Denim", 2799, "Fluid wide-leg silhouette crafted from soft-drape 11oz lyocell-cotton denim."],
      ["Whiskered Mid-Indigo Regular", 2299, "Natural hand-sanded hip whiskers and honeycombs on timeless straight-fit jeans."],
      ["Drawstring Relaxed Denim", 1999, "Elasticated waist with internal cotton drawcord for effortless lounge-to-street wear."],
      ["Coated Wax-Finish Black Jeans", 2999, "Subtle leather-like sheen coating on slim-fit stretch black denim."],
      ["70s Patch-Pocket Flare Denim", 2899, "Retro front patch pockets and high rise in warm stonewashed blue denim."],
    ],
  },
  jackets: {
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=800&q=80",
    ],
    items: [
      ["Heavyweight Boxy Work Jacket", 4499, "Water-resistant cotton twill chore jacket with corduroy collar and antique brass zip."],
      ["Technical Windbreaker Shell", 3799, "Lightweight ripstop nylon hooded shell with sealed seams and adjustable drawcord hem."],
      ["Cropped Varsity Bomber", 4999, "Wool-blend body with faux-leather sleeves, quilted satin lining, and striped ribs."],
      ["Vintage Trucker Denim Jacket", 3299, "14oz stonewashed indigo denim jacket with shank buttons and adjustable waist tabs."],
      ["Quilted Puffer Down Jacket", 5499, "High-loft recycled insulation baffle jacket with fleece-lined handwarmer pockets."],
      ["Faux-Leather Moto Biker Jacket", 5999, "Asymmetric zip front, snap lapels, and zippered cuffs in supple matte vegan leather."],
      ["Sherpa Fleece Zip-Up Jacket", 3499, "Plush high-pile borg fleece with contrast nylon chest pocket and stand collar."],
      ["Coach Nylon Snap Jacket", 2899, "Classic street coach jacket with matte snap closure, jersey lining, and elastic cuffs."],
      ["Tailored Wool Overcoat", 6999, "Mid-length structured Melton wool blend coat with notched lapels and horn buttons."],
      ["Utility 4-Pocket Field Jacket", 4699, "M-65 inspired olive cotton canvas jacket with concealed hood and waist cinch."],
      ["Corduroy Harrington Jacket", 3899, "8-wale plush cotton corduroy with double-button funnel neck and tartan lining."],
      ["Colorblock Retro Track Jacket", 2999, "Crisp crinkle-nylon 90s windcheater with raglan sleeves and embroidered chest logo."],
      ["Suede Aviator Flight Jacket", 5799, "Brushed tan faux-suede bomber with shearling-style collar and ribbed hem."],
      ["Packable Rain Anorak", 2699, "Half-zip waterproof pullover with kangaroo pouch pocket that packs into itself."],
      ["Oversized Flannel Shacket", 2499, "Heavy brushed plaid cotton overshirt with quilted lining for crisp evenings."],
      ["Cropped Denim Moto Jacket", 3599, "Boxy cropped silhouette in washed black denim with silver hardware."],
      ["Lightweight Linen Blazer Jacket", 4199, "Unstructured breathable summer layer with patch pockets and relaxed shoulders."],
      ["Padded Gilet Utility Vest", 2799, "Sleeveless insulated layering vest with multi-compartment front zip pockets."],
      ["Trench Belted Gabardine Coat", 6499, "Double-breasted water-repellent khaki trench with storm shield and waist belt."],
      ["Reversible Quilted Liner Coat", 4299, "Onion-quilted ripstop on one side and smooth matte nylon on the reverse."],
    ],
  },
  suits: {
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80",
    ],
    items: [
      ["Relaxed Double-Breasted Suit", 8999, "Modern unstructured charcoal blazer and pleated trouser set in viscose-wool blend."],
      ["Minimalist Linen Summer Suit", 7499, "Lightweight sand-beige two-piece suit with notch lapels and tapered trousers."],
      ["Midnight Navy Tailored Suit", 9499, "Sharp slim-tailored two-button suit crafted from wrinkle-resistant Super 110s wool blend."],
      ["Classic Jet-Black Tuxedo Set", 10999, "Satin peak lapels, single-button closure, and satin-striped formal trousers."],
      ["Textured Grey Windowpane Suit", 8499, "Subtle check pattern on breathable wool-rich suiting with half-canvas construction."],
      ["Espresso Brown Corduroy Suit", 7999, "Fine-wale velvet-soft cotton corduroy suit for smart-casual evening events."],
      ["Olive Drab Utility Tailored Suit", 7699, "Contemporary earthy green two-piece set with patch pockets and relaxed drape."],
      ["3-Piece Waistcoat Formal Suit", 11499, "Includes tailored jacket, five-button matching vest, and flat-front trousers."],
      ["Pinstripe Banker Double Suit", 9299, "Chalk-stripe navy tailoring with structured shoulders and wide-leg pleated trousers."],
      ["Ivory Cream Reception Suit", 8799, "Crisp off-white formal ensemble ideal for daytime celebrations and weddings."],
      ["Stretch Travel Commuter Suit", 6999, "Crease-proof four-way stretch performance fabric with hidden zip security pocket."],
      ["Pastel Sage Green Linen Suit", 7299, "Airy European flax linen blend with breathable Bemberg lining."],
      ["Burgundy Velvet Dinner Suit", 9999, "Plush wine-red cotton velvet jacket paired with tailored black wool trousers."],
      ["Cropped Boxy Blazer & Trouser", 7899, "Avant-garde cropped jacket silhouette paired with high-waisted wide trousers."],
      ["Prince of Wales Check Suit", 8899, "Heritage glen plaid weave in grey and black with ticket pocket detail."],
      ["Stone Grey Seersucker Suit", 6799, "Puckered breathable cotton seersucker built to stay cool in humid weather."],
      ["Shawl-Collar Dinner Suit", 10499, "Sleek rounded shawl lapel tuxedo in deep midnight blue."],
      ["Camel Tan Wool-Blend Suit", 8599, "Warm camel tone two-piece suit with horn buttons and soft shoulder padding."],
      ["Mandarin Collar Bandhgala Suit", 9499, "Modern Indian-inspired structured stand-collar jacket with matching tapered trousers."],
      ["Slate Blue Slim Business Suit", 7999, "Versatile everyday office suit in wrinkle-resistant poly-viscose-wool."],
    ],
  },
  glasses: {
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80",
    ],
    items: [
      ["Acetate Square Frame Sunglasses", 1899, "Handcrafted tortoiseshell cellulose acetate frames with UV400 polarized lenses."],
      ["Titanium Rimless Lab Frames", 2499, "Featherweight brushed silver titanium optical frames with anti-glare blue-light lenses."],
      ["Retro Oval Tint Sunglasses", 1699, "Slim matte-black bio-acetate frames paired with warm amber sun lenses."],
      ["Classic Aviator Metal Shades", 1999, "Double-bridge gold-tone stainless steel aviators with gradient G-15 green lenses."],
      ["Wayfarer Bold Black Sunglasses", 1799, "Iconic thick-rimmed glossy black frames with five-barrel metal hinges."],
      ["Clear Crystal Blue-Light Glasses", 1499, "Transparent acetate frames fitted with zero-power digital screen filter lenses."],
      ["Clubmaster Browline Frames", 2199, "Half-rim tortoiseshell browline with gold wire lower rim and polarized lenses."],
      ["90s Narrow Rectangular Shades", 1599, "Sleek low-profile black frames with dark smoke UV400 protection lenses."],
      ["Round Panto Keyhole Frames", 1899, "Vintage-inspired keyhole bridge frames in warm honey-amber acetate."],
      ["Geometric Octagon Wire Shades", 2099, "Thin brushed gunmetal octagonal frames with subtle mirror-flash lenses."],
      ["Sport Wrap-Around Shield Shades", 2299, "Aerodynamic polycarbonate single-lens shield with rubberized nose grip."],
      ["Cat-Eye Sculpted Acetate Shades", 1799, "Sharp upswept silhouette in deep burgundy acetate with dark gradient tint."],
      ["Clip-On Magnetic Sun & Optical", 2699, "Everyday prescription-ready optical frame with snap-on polarized sun clip."],
      ["Matte Olive Navigator Frames", 1949, "Squared aviator profile in matte olive metal with brown polarized lenses."],
      ["Champagne Gold Wire Optical", 2199, "Ultra-thin hypoallergenic beta-titanium round frames for all-day comfort."],
      ["Thick-Rim Architectural Shades", 2399, "8mm beveled Japanese acetate statement frames in jet black."],
      ["Foldable Pocket Travel Shades", 1899, "Collapsible hinge design that folds flat into a compact leather pouch."],
      ["Yellow Night-Driving Tint Frames", 1599, "Contrast-enhancing pale yellow lenses in lightweight matte-black frames."],
      ["Gradient Rose-Gold Aviators", 1999, "Slender rose-gold metal frames with soft blush-to-smoke gradient lenses."],
      ["Eco-Wood Temple Bamboo Shades", 1699, "Sustainable natural bamboo arms paired with matte black polarized front."],
    ],
  },
  bags: {
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    ],
    items: [
      ["Ballistic Nylon Crossbody Sling", 2199, "Weatherproof 1680D nylon everyday sling bag with magnetic buckle and padded sleeve."],
      ["Heavy Canvas Utility Tote", 1599, "Structured 18oz unbleached cotton canvas tote with reinforced webbing straps."],
      ["Commuter 16-Inch Tech Backpack", 3499, "Water-resistant matte pack with suspended laptop compartment and luggage pass-through."],
      ["Weekender Duffel Travel Bag", 4299, "Spacious 40L cabin-approved duffel with dedicated bottom shoe compartment."],
      ["Minimalist Vegan Leather Tote", 2799, "Structured pebbled black tote with magnetic snap top and detachable zip pouch."],
      ["Tactical Chest Rig Waist Pack", 1799, "Compact ripstop belt bag with dual zippered compartments and quick-release strap."],
      ["Roll-Top Waterproof Courier Bag", 3699, "Tarpaulin-lined cycling backpack with expandable roll-top and reflective trim."],
      ["Suede & Leather Messenger Bag", 3999, "Classic flap satchel with brass buckles, padded 15-inch sleeve, and shoulder pad."],
      ["Structured Mini Crossbody Box", 2399, "Compact architectural camera-style bag with adjustable wide jacquard strap."],
      ["Drawstring Nylon Gym Sackpack", 1199, "Lightweight water-repellent cinch bag with exterior zippered valuables pocket."],
      ["Laptop Briefcase Portfolio", 2999, "Slim executive document and laptop carry with trolley sleeve and YKK zippers."],
      ["Quilted Puffer Cloud Tote", 2299, "Soft padded nylon shoulder bag with oversized plush handles and interior pockets."],
      ["Vintage Waxed Canvas Rucksack", 3899, "Heritage flap backpack with genuine leather straps and antiqued brass hardware."],
      ["Modular Tech Organizer Pouch", 1299, "Accordion-style cable, charger, and hard-drive travel case in ballistic nylon."],
      ["Convertible Tote-to-Backpack", 3199, "Tuck-away shoulder straps let you switch between hand tote and backpack in seconds."],
      ["Saddle Flap Shoulder Bag", 2599, "Curved minimalist silhouette in smooth matte tan vegan leather."],
      ["Insulated Lunch & Bottle Tote", 1399, "Thermal foil-lined everyday carry bag with leakproof base and side bottle holder."],
      ["Clear Stadium Mesh Crossbody", 1499, "Transparent TPU and black webbing sling with front quick-access pocket."],
      ["Leather Dopp Kit Toiletry Bag", 1699, "Water-resistant lined grooming organizer with wide-mouth frame opening."],
      ["Foldable Packable Daypack", 1299, "Ultra-light 20L ripstop backpack that folds into its own palm-sized pocket."],
    ],
  },
};

const CACHE_FILE = path.resolve("./image-cache.json");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const loadCache = async () => {
  try {
    const raw = await fs.readFile(CACHE_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return {};
  }
};

const saveCache = async (cache) => {
  await fs.writeFile(CACHE_FILE, JSON.stringify(cache, null, 2), "utf-8");
};

// Maps each product's name + description to a focused Unsplash style query (33 buckets total)
const getStyleQuery = (category, name, description) => {
  const text = `${name} ${description}`.toLowerCase();

  if (category === "shoes") {
    if (text.includes("boot")) return "leather boots footwear";
    if (text.includes("loafer") || text.includes("derby") || text.includes("oxford"))
      return "leather dress shoes loafers";
    if (text.includes("sandal") || text.includes("mule") || text.includes("espadrille"))
      return "summer sandals mules shoes";
    if (text.includes("runner") || text.includes("running") || text.includes("marathon") || text.includes("trail"))
      return "running sneakers athletic shoes";
    return "minimalist fashion sneakers";
  }

  if (category === "t-shirts") {
    if (text.includes("polo")) return "cotton polo shirt fashion";
    if (text.includes("long-sleeve") || text.includes("henley") || text.includes("raglan"))
      return "long sleeve casual t-shirt";
    if (text.includes("graphic") || text.includes("print") || text.includes("tie-dye"))
      return "streetwear graphic t-shirt";
    if (text.includes("boxy") || text.includes("oversized") || text.includes("cropped") || text.includes("acid-wash"))
      return "oversized streetwear t-shirt";
    return "minimalist cotton crewneck t-shirt";
  }

  if (category === "jeans") {
    if (text.includes("black") || text.includes("charcoal") || text.includes("slate"))
      return "black denim jeans fashion";
    if (text.includes("baggy") || text.includes("wide") || text.includes("cargo") || text.includes("carpenter") || text.includes("relaxed"))
      return "baggy wide leg denim jeans";
    if (text.includes("light-wash") || text.includes("ripped") || text.includes("ecru") || text.includes("flare"))
      return "vintage light wash jeans";
    return "blue selvedge denim jeans";
  }

  if (category === "jackets") {
    if (text.includes("leather") || text.includes("moto") || text.includes("aviator"))
      return "leather biker jacket fashion";
    if (text.includes("denim") || text.includes("trucker"))
      return "denim trucker jacket";
    if (text.includes("puffer") || text.includes("quilted") || text.includes("gilet") || text.includes("vest"))
      return "puffer down winter jacket";
    if (text.includes("overcoat") || text.includes("trench") || text.includes("blazer"))
      return "tailored wool trench coat";
    if (text.includes("bomber") || text.includes("sherpa") || text.includes("corduroy") || text.includes("flannel"))
      return "bomber fleece jacket fashion";
    return "windbreaker workwear jacket";
  }

  if (category === "suits") {
    if (text.includes("tuxedo") || text.includes("dinner") || text.includes("velvet") || text.includes("waistcoat"))
      return "black tuxedo formal suit";
    if (text.includes("linen") || text.includes("ivory") || text.includes("camel") || text.includes("seersucker"))
      return "beige linen summer suit";
    if (text.includes("navy") || text.includes("pinstripe") || text.includes("slate blue") || text.includes("commuter"))
      return "navy blue tailored suit";
    return "grey tailored menswear suit";
  }

  if (category === "glasses") {
    if (text.includes("aviator") || text.includes("navigator"))
      return "aviator sunglasses";
    if (text.includes("optical") || text.includes("blue-light") || text.includes("rimless"))
      return "minimalist optical eyeglasses";
    if (text.includes("round") || text.includes("oval") || text.includes("cat-eye") || text.includes("octagon") || text.includes("yellow"))
      return "retro round sunglasses";
    return "black fashion sunglasses";
  }

  if (category === "bags") {
    if (text.includes("backpack") || text.includes("rucksack") || text.includes("daypack") || text.includes("sackpack") || text.includes("courier"))
      return "minimalist backpack bag";
    if (text.includes("tote")) return "canvas leather tote bag";
    if (text.includes("duffel") || text.includes("dopp") || text.includes("pouch"))
      return "travel duffel leather bag";
    if (text.includes("messenger") || text.includes("briefcase"))
      return "leather messenger briefcase bag";
    return "crossbody sling shoulder bag";
  }

  return category;
};

const fetchUnsplashPool = async (query) => {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=20&orientation=portrait`;
  const res = await fetch(url, {
    headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` },
  });

  if (!res.ok) {
    console.warn(`Unsplash returned ${res.status} for "${query}"`);
    return [];
  }

  const data = await res.json();
  return (data.results || []).map((photo) => photo.urls?.regular).filter(Boolean);
};

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");

    if (!process.env.UNSPLASH_ACCESS_KEY) {
      console.warn(
        "UNSPLASH_ACCESS_KEY not found in .env — falling back to default category images."
      );
    }

    await Product.deleteMany({});
    console.log("Cleared existing products...");

    const cache = await loadCache();
    const usedUrls = new Set(Object.values(cache));
    const bucketPools = new Map();
    const productsToInsert = [];

    for (const [category, data] of Object.entries(catalogTemplates)) {
      for (let index = 0; index < data.items.length; index++) {
        const [name, price, description] = data.items[index];
        const cacheKey = `${category}::${name}`;
        let image = cache[cacheKey];

        if (!image && process.env.UNSPLASH_ACCESS_KEY) {
          const query = getStyleQuery(category, name, description);

          if (!bucketPools.has(query)) {
            console.log(`Fetching Unsplash photos for: "${query}"`);
            const pool = await fetchUnsplashPool(query);
            bucketPools.set(query, pool);
            await sleep(300);
          }

          const pool = bucketPools.get(query) || [];
          const nextUnused = pool.find((url) => !usedUrls.has(url));

          if (nextUnused) {
            image = nextUnused;
            cache[cacheKey] = image;
            usedUrls.add(image);
          }
        }

        if (!image) {
          image = data.images[index % data.images.length];
        }

        productsToInsert.push({
          name,
          description,
          price,
          category,
          image,
          isFeatured: index < 2,
        });
      }
    }

    await saveCache(cache);
    await Product.insertMany(productsToInsert);
    console.log(
      `Successfully seeded ${productsToInsert.length} products (20 per category)!`
    );
    process.exit(0);
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
};

seedProducts();