# AmaGolpo — Screenplay & Ultra-Detailed Storyboard

## Episode: ১৮ বছর পর স্বামী নিজেই স্ত্রীর সঙ্গে ছবি তুলতে চাইল! কিন্তু ছবির পেছনে কী লিখেছিল?

**Format:** 2D code-based animation for Remotion  
**Canvas:** 1920×1080, 16:9  
**Visual direction:** `FIXED STYLE.zip`-এর established visual language  
**Narration:** আগের final Bengali narration script-ই একমাত্র master audio  
**Structure:** Screenplay + shot-by-shot storyboard; কোনো timestamp/timecode নেই  
**Scene count:** ২৯টি narrative scene; প্রতিটি scene-এর in/out নির্ধারিত হবে নির্দিষ্ট narration phrase দিয়ে, ঘড়ির সময় দিয়ে নয়।

---

# 1. Production brief

এই ভিডিওতে মূল আবেগ হলো **জামিলার আঠারো বছরের অভিমান এবং হারুনের দারিদ্র্যজনিত সংকোচের সত্য প্রকাশ**। গল্পের বড় কোনো বাহ্যিক ঘটনা নেই। তাই অভিনয়, মুখের সূক্ষ্ম পরিবর্তন, হাতের ছোট gesture, পুরনো জিনিসের continuity এবং ছবির পেছনের লেখার reveal-ই ভিডিওকে ধরে রাখবে।

ভিডিওটি যেন শুধু কয়েকটি static illustration-এর slideshow না হয়। প্রতিটি দৃশ্যে ছোট কিন্তু অর্থপূর্ণ movement থাকবে: চোখের দৃষ্টি বদল, হাতের আঙুল নড়া, শাড়ির আঁচল সামান্য দোলা, ফ্যানের ধীর ঘোরা, উঠানের পাতায় বাতাস, camera push-in/pull-out, background depth movement। তবে movement কখনো narration-এর বক্তব্যের চেয়ে বেশি attention নেবে না।

## Non-negotiable direction

1. **Narration is the master timeline.** Final voiceover file-ই scene timing নির্ধারণ করবে। এই storyboard-এর কোনো scene fixed duration দিয়ে বানাবে না।
2. প্রতিটি scene কেবল তার `Narration IN` phrase শুরু হলে শুরু হবে এবং `Narration OUT` phrase শেষ হলে scene বদলাবে। Audio edit পরে পরিবর্তিত হলে phrase-match অনুযায়ী scene boundary আপডেট করতে হবে।
3. Narrator যে কাজ বা ঘটনা বলছে, শুধু সেটাই দেখাবে। পরের ঘটনার visual আগেভাগে দেখানো যাবে না। বিশেষ করে ছবির পেছনের চিঠি তার narration শুরু হওয়ার আগে reveal করা যাবে না।
4. কোনো নতুন সংলাপ, ঘটনা, চরিত্রের অতিরিক্ত backstory বা অতিরিক্ত dramatic action যোগ করবে না। Storyboard-এর silent acting narration-কে support করবে, গল্প বদলাবে না।
5. Dialogue-এর সময় সংশ্লিষ্ট character-এর মুখ ও body acting lip-sync-এর সঙ্গে মিলবে। Voiceover চললে চরিত্র অকারণে camera-র দিকে তাকিয়ে থাকবে না; তারা কাজ করবে, ভাববে, শুনবে বা পরস্পরের দিকে তাকাবে।
6. সব character-এর feet floor/ground-এ সঠিকভাবে contact করবে। বসা, দাঁড়ানো, হাঁটা, ছবি ধরা, কলম দিয়ে লেখা—প্রতিটি action-এ হাতের grip ও object contact সঠিক হবে।
7. Screen direction ও character position continuity বজায় থাকবে। একই scene-এর মধ্যে Jamila/Harun-এর screen-left/right অবস্থান কারণ ছাড়া পাল্টাবে না।
8. কোনো চরিত্র, background, prop বা scene `FIXED STYLE.zip` থেকে copy/reuse করবে না। ZIP থেকে শুধু visual language, line quality, palette logic, character expressiveness এবং animation discipline নেবে। এই episode-এর সব asset নতুন করে design করতে হবে।
9. কোনো AI-generated image/background ব্যবহার করবে না। Reference photo দেখে নিজের SVG/React/Canvas shapes, layered textures, lighting ও props code দিয়ে তৈরি করবে।
10. Speech bubble থাকলে শুধু গুরুত্বপূর্ণ in-scene dialogue-এ ছোট, face-safe bubble ব্যবহার করবে; long narration বা চিঠির পুরো লেখা bubble-এ ঢোকাবে না। Bubble globally disable করা যাবে।

---

# 2. FIXED STYLE implementation guide

ZIP-এর preview ও source structure দেখে এই visual rules ধরে কাজ করবে:

## Line & shape language

- গাঢ় plum/ink outline; মূল outline color: `#2b1d33`। Character face, hair, clothing edges, windows, furniture ও props-এ consistent outline thickness রাখবে।
- Character design হবে clean, rounded, approachable 2D storybook vector. Head সামান্য বড়, body simplified কিন্তু believable proportion-এ।
- চোখ expressive ও পরিষ্কার; eyebrow, eyelid, pupil direction, mouth shape দিয়ে emotion পড়তে হবে। শুধু মুখের expression বদলালেই হবে না, shoulder, neck, হাত ও torso-ও emotion support করবে।
- Face-এ subtle warm shadow, cheek blush/highlight থাকবে। অতিরিক্ত glossy 3D shine নয়।
- Silhouette পরিষ্কার থাকবে; জামিলা-হারুনের পোশাক, hair/head covering, body shape আলাদা করে চিনতে পারা যাবে।

## Palette

| ব্যবহার | Color |
|---|---|
| Main ink/outline | `#2b1d33` |
| Warm paper | `#fbf3e4` |
| Cream highlight | `#fffaf0` |
| Mustard accent | `#e3a83b` |
| Teal accent | `#2f7f7a` |
| Rose/red accent | `#d9503f` |
| Plum fabric/accent | `#a14f63` |
| Leaf green | `#4f8a4a` |

এই palette হুবহু সব জায়গায় ব্যবহার করতে হবে না; episode-specific palette হবে **warm terracotta, muted teal, mustard, leafy green, dusty rose, cream, deep plum ink**। Scene mood অনুযায়ী saturation সামান্য বদলাবে।

## Background treatment

- 2D layered depth: foreground plants/doorframe/furniture, midground character action, background architecture/yard/sky।
- Mud wall, limewash, old wood, corrugated tin, woven bamboo, cotton fabric, printed sari, paper এবং glass-এর surface আলাদা texture pattern দিয়ে বোঝাবে।
- Texture হবে restrained: thin hatching, grain strokes, uneven edge, subtle tonal patches। Texture যেন face বা মূল action থেকে attention না নেয়।
- Floor perspective, cast shadow, contact shadow, object shadow স্পষ্ট থাকবে। Character যেন মাটি থেকে ভাসে না।
- Light-এর warm direction নির্দিষ্ট রাখবে। Courtyard-এ open daylight; ঘরের ভেতরে জানালা/দরজার দিক থেকে warm light; রাতের দৃশ্যে কুপি/বাল্বের local light কিন্তু face readable থাকবে।

## Motion language

- Idle animation: breathing, tiny head settling, natural blink, gaze shift, subtle cloth sway। একই সময়ে সব চরিত্রের blink বা body bob একসঙ্গে হবে না।
- Emotion beat: reaction-এর আগে ছোট anticipation; তারপর brow/eye/mouth change; এরপর gesture settle।
- Camera motion: motivated slow push-in, restrained pan, clean cut, match cut। অকারণে zoom-in/zoom-out নয়।
- Photo shutter moment-এ একবার brief flash/white exposure; পুরো frame দীর্ঘসময় সাদা করবে না।

---

# 3. New asset mandate — এই episode-এর জন্য সবকিছু নতুন

## New characters

### জামিলা — present-day
- বয়স আনুমানিক ৩৮–৪০। গড়ন মাঝারি, উচ্চতা মাঝারি। উষ্ণ মাঝারি-বাদামি skin tone।
- মুখ: নরম oval face, বড় expressive চোখ, বাম গালে ছোট beauty mark (continuity marker), স্বাভাবিক ভ্রু।
- চুল: কালো চুল নিচু খোঁপায় বাঁধা; ঘরের কাজে কয়েকটি loose strand থাকতে পারে।
- পোশাক: muted teal বা deep teal cotton sari, ছোট terracotta/maroon print, warm cream border; matching blouse। ঘরের কাজে আঁচল কাঁধে গুঁজে রাখা; ছবি তোলার সময় পরিষ্কার করে আঁচল গুছিয়ে নেবে।
- Accessories: ছোট নাকফুল, পাতলা কাঁচের চুড়ি, ছোট কানের দুল। অতিরিক্ত গয়না নয়।
- Performance: অভিমানী হলেও চিৎকারপ্রবণ নয়; কষ্ট গোপন করে হাসে, প্রশ্ন করার সময় চোখ স্থির রাখে, চিঠি পড়ার সময় হাত কাঁপে।

### হারুন — present-day
- বয়স আনুমানিক ৪০–৪৩। সামান্য slim/মাঝারি গড়ন। উষ্ণ গাঢ়-মাঝারি বাদামি skin tone।
- মুখ: লম্বাটে-oval, ছোট গোঁফ, চোখের নিচে হালকা ক্লান্তির রেখা, কপালের পাশে অল্প grey hair।
- চুল: short side-part, একটু uneven hairline।
- দৈনন্দিন পোশাক: faded olive/earth-brown cotton shirt, blue-brown checked lungi, পুরনো sandal। দোকানে কাজের কারণে হাতের তালুতে subtle roughness/ধুলোর দাগ।
- Anniversary pose-এর পোশাক: নতুন কিন্তু সাধারণ cream/mustard-toned cotton panjabi, পরিষ্কার dark lungi বা simple pajama, পুরনো চামড়ার sandal পরিষ্কার করা। পোশাক দামি হবে না; পরিষ্কার ও যত্নে রাখা।
- Performance: সাধারণত চোখ নামিয়ে কথা বলে; লজ্জা পেলে collar/পাঞ্জাবির কিনারা ঠিক করে; Jamila-র দিকে তাকাতে একটু সময় নেয়। মুখে প্রেমিকসুলভ exaggerated smile নয়।

### জামিলা — wedding flashback version
- বর্তমান জামিলার মুখের same identity features; বয়স ২০–২২। গালে একই ছোট beauty mark, একই চোখ/নাকের shape।
- পোশাক: গাঢ় maroon-red sari with cream/gold narrow border, simple red blouse, modest wedding jewellery, মাথায় light ghomta/আঁচল।
- Expression: নতুন বউয়ের লাজুক হাসি, পরে হারুনের দূরে সরে দাঁড়ানোয় ছোট্ট হতাশা।

### হারুন — wedding flashback version
- বর্তমান হারুনের একই face structure, কিন্তু বয়স ২৩–২৫; চুল কালো ও ঘন, গোঁফ খুব পাতলা বা নেই।
- পোশাক: পুরনো off-white/cream panjabi, collar/কনুইয়ে সামান্য worn texture, সাধারণ sandal। পোশাক পরিষ্কার কিন্তু নতুন নয়।
- Expression: বউয়ের প্রতি বিরূপতা নয়; নিজের পোশাকের দিকে তাকিয়ে সংকুচিত, কাঁধ সামান্য গুটানো, photographer-এর সামনে অস্বস্তি।

### নিপা — present-day college-age daughter
- বয়স ১৮–১৯। Jamila-র চোখ ও cheek shape-এর subtle resemblance; কিন্তু মুখের গড়ন একটু সরু, expression প্রাণবন্ত।
- পোশাক: mustard/soft teal salwar-kameez, cream dupatta, simple flat sandals, canvas college bag। No modern western fashion stereotype; locally plausible everyday college outfit।
- Prop: mid-range smartphone, slim notebook/college event leaflet, canvas bag।
- Performance: বাবা-মাকে নিয়ে ছবি তুলতে চায়; teasing but affectionate।

### ছোট নিপা — childhood version
- বয়স ৫–৬। Present Nipa-র face identity বজায় থাকবে।
- পোশাক: simple printed frock বা salwar set; school admission scene-এ modest local school uniform (light shirt, dark skirt/pant, small bag)।

### রওশন আপা — প্রতিবেশী
- বয়স আনুমানিক ৪৫। গ্রামীণ প্রতিবেশী, friendly, observant।
- পোশাক: rust/leaf patterned cotton sari, মাথায় স্বাভাবিক আঁচল, হাতে বাজারের ছোট কাপড়ের ব্যাগ।
- Character function: Jamila-র ছবির অপ্রতুলতা লক্ষ্য করে প্রশ্ন করে; তাকে antagonist বানানো যাবে না।

### বিয়ের দিনের photographer
- বয়স আনুমানিক ৩০–৩৫; modest shirt, dark trousers, কাঁধে পুরনো কিন্তু working analog/early digital camera strap।
- শুধুই wedding flashback-এ থাকবে; সংলাপের সময় camera-র দিকে action করবে।

## New locations

1. **হারুন-জামিলার বর্তমান বাড়ির উঠান:** central open courtyard, এক পাশে টিনের ছাউনি দেওয়া veranda, অন্য পাশে limewashed brick/mud wall, ছোট wooden door, কলস/পানি রাখার জায়গা, পেছনে banana plant ও নিম/সুপারি গাছ, hanging washing line।
2. **বিয়ের বাড়ির উঠান:** একই গ্রামীণ অঞ্চলের আলাদা বাড়ি; wedding cloth canopy, marigold/গাঁদা garland, bamboo poles, temporary seating, ছোট photo corner। বর্তমান বাড়ির উঠানের copy নয়।
3. **পুরনো হাসপাতালের maternity ward:** modest district/upazila hospital; pale green wall, iron cot, thin mattress, metal bedside table, curtain rail, old wall fan, hand-written ward board; clean but simple।
4. **হারুনের মুদি দোকান:** narrow rural bazaar shop; wooden shelves, jars, biscuit tins, rice/lentil sacks, oil bottles, hanging sachets, hanging weighing scale, small counter, ledger and cash tin। ZIP-এর existing bazaar/tea-stall background reuse করবে না।
5. **ঘরের ভেতর—living/sleeping room:** limewash wall, dark wooden trunk/wardrobe, woven mat, low bed, folded bedding, kerosene lamp/low watt bulb, wall calendar।
6. **রান্নাঘর:** clay/brick stove, metal pot, spice containers, hanging ladle, woven tray, smoke-darkened wall. এটা only for the bag/diary discovery scene-এর background perspective, রান্নার নতুন ঘটনা তৈরি করবে না।
7. **স্থানীয় photo-print counter:** very small print shop, photo paper envelope, compact printer, glass counter, sample frames on wall। বড় modern studio নয়।

## New hero props

- wedding invitation card (aged paper, folded corners, Bengali print; no real wedding names beyond fictional family)
- old cloth bag (faded indigo/olive cotton, hand-stitched repair)
- small pocket diary (brown paper/cloth cover, worn spine)
- old off-white panjabi and ordinary sandal (visualize financial insecurity)
- current new simple panjabi for anniversary
- small mishti packet wrapped in brown paper or simple printed paper
- phone used by Nipa as camera
- photo print envelope
- one 4×6 style printed family portrait (Jamila and Harun)
- blue-black ballpoint pen
- photo frame, simple dark wood with thin cream inner border
- two or three solo Jamila-Nipa photos for the wall/album, all newly drawn
- one final family photo of Jamila, Harun and Nipa

**Continuity rule:** photo print, envelope, handwritten back, pen and final frame are one continuous object chain. Photo’s front image, clothes, pose and background must be identical in every later appearance. The writing on the reverse must match the narration verbatim, written in clear Bengali. Prefer vector text overlay/real typed SVG paths for legibility; do not generate garbled pseudo-text.

---

## Frame coordinate convention

- Canvas: 1920×1080; origin `(0,0)` top-left।
- Character position বলতে **feet anchor** বোঝাবে, মাথার কেন্দ্র নয়। Main ground/contact baseline সাধারণত `y=900–930`; set অনুযায়ী সামান্য পরিবর্তন করা যাবে।
- Wide shot-এ character height সাধারণত `420–500 px`; medium two-shot-এ `520–650 px`; close-up-এ torso/face crop হবে। Scale যেন door/table/bed-এর তুলনায় believable থাকে।
- Shot blocking-এ দেওয়া `x` position আনুমানিক; final layout-এ body silhouette, prop reach, eye-line ও negative space দেখে সামান্য adjust করা যাবে। কিন্তু একই scene-এর screen-left/right continuity বদলানো যাবে না।
- Face, hands, phone, photo, pen এবং written line safe frame-এর মধ্যে থাকবে।

### Key stage anchors

| Location | Main character anchor | Supporting anchor | Notes |
|---|---|---|---|
| Present courtyard two-shot | Jamila `(650,915)` | Harun `(1240,915)` | Door/veranda right-rear; foliage left-rear |
| Courtyard with Nipa photographing | Jamila `(760,915)`, Harun `(1110,915)` | Nipa `(1580,915)` | Nipa phone foreground-right; parents centered |
| Home interior two-shot | Jamila `(700,920)` | Harun `(1210,920)` | Wall photo area behind; window light from screen-left |
| Wedding group | Young Jamila `(850,915)` | Young Harun `(1110,915)`, photographer `(360,915)` | Garland canopy back; relatives as soft silhouettes |
| Hospital | Jamila seated `(650,850)` | Harun standing `(1170,900)` | Baby in Harun’s arms |
| Photo print counter | Harun `(1050,920)` | shopkeeper silhouette `(1530,920)` | Counter foreground; photo envelope visible |

---

# 4. Screenplay & storyboard

প্রতিটি scene-এর audio in/out নির্দিষ্ট narration line দিয়ে বাঁধা। Narration phrase যদি voiceover-এ pause নিয়ে পড়ে, visual সেই pause-এর মধ্যে একই action/hold চালিয়ে যাবে; pause-এ নতুন ঘটনা শুরু করবে না।

## Scene 01 — Anniversary request: opening hook

**Narration IN:** “আঠারো বছর সংসার করার পর আমার স্বামী প্রথমবার নিজে থেইকা কইল...”  
**Narration OUT:** “...আজ দুজনের একটা ছবি তুলি।”

**Screenplay:** বর্তমান বাড়ির উঠানে জামিলা ঘরের কাজ শেষ করে দাঁড়িয়ে আছে। হারুন একটু দূরে এসে থামে। সে স্বাভাবিকের চেয়ে বেশি দ্বিধাগ্রস্ত, তারপর কোমল গলায় ছবি তোলার প্রস্তাব দেয়।

**Frame & blocking:** 1920×1080 wide establishing shot। জামিলা screen-left third-এ, হাতে folded কাপড়/আঁচল ঠিক করছে। হারুন screen-right third-এ, veranda-র কাছ থেকে courtyard-এর দিকে এক পা এগিয়ে আসে। মাঝখানে open space থাকবে, দুজনের দূরত্ব visually meaningful।

**Camera:** শুরুতে stable wide; Harun কথা শুরু করলে very slow push to medium two-shot।

**Expression/action:** Harun-এর চোখ প্রথমে নিচে, তারপর Jamila-র দিকে ওঠে; এক হাত পাঞ্জাবি/শার্টের পাশে সামান্য fidget। Jamila কথা শুনে থামে, চোখ বড় হয়, ঠোঁটে অনিশ্চিত হাসি।

**Set details:** নতুন উঠান; warm afternoon light; tin roof edge, veranda post, bamboo laundry line, পেছনে সবুজ পাতা। কোনো উৎসবের decoration নয়।

**Sync rule:** Harun-এর mouth movement শুধু quote-এর সময়ে। “জামিলা” বলার সময় তার gaze সরাসরি Jamila-র দিকে যাবে।

**Transition:** Jamila-র surprised expression-এ soft cut to closer reaction।

## Scene 02 — হাসি, অভিমান ও ছবির পেছনের রহস্যের setup

**Narration IN:** “কথাটা শুনে আমি প্রথমে হাসছিলাম...”  
**Narration OUT:** “...জমে থাকা অভিমান আর ধরে রাখতে পারলাম না।”

**Screenplay:** Jamila হালকা হাসে, কিন্তু তার চোখে পুরনো অভিমান ভেসে ওঠে। Harun পাশে দাঁড়িয়ে থাকে। Photo back বা message এখনো দেখানো যাবে না।

**Frame & blocking:** Jamila close-up foreground-left; Harun soft-focus background-right, কিন্তু silhouette readable।

**Camera:** Jamila-র চোখ থেকে মুখে slow push।

**Action:** তার হাসি অল্প সময় থাকে, তারপর ঠোঁট বন্ধ হয়; সে Harun-এর দিকে তাকায়, আবার চোখ নামায়।

**Visual restraint:** no flashback montage yet; কোনো letter/photo close-up নয়। এই অংশে শুধুই তার reaction।

**Transition:** Jamila-র চোখের line-of-sight থেকে present family establishing shot-এ cut।

## Scene 03 — পরিবার পরিচয় ও অর্থনৈতিক বাস্তবতা

**Narration IN:** “আমার নাম জামিলা। আমার স্বামী হারুন...”  
**Narration OUT:** “...অভাবের মধ্যেও আমরা মোটামুটি ভালোই ছিলাম।”

**Screenplay:** Jamila-র voiceover-এর সঙ্গে পরিবারের দৈনন্দিন জীবন establish হবে। Harun সকালে দোকানে যাওয়ার প্রস্তুতি নেয়; Nipa পড়ার খাতা/college bag গুছায়; Jamila ঘরের কাজ করে। “বাজারে একটা ছোট দোকানে কাজ করে” phrase-এ Harun-এর দোকানের insert দেখাবে; এটি আলাদা subplot নয়, তার পেশা প্রতিষ্ঠার visual।

**Frame & blocking:** শুরুতে medium-wide interior-to-courtyard composition। Jamila midground-left, Harun foreground-right sandal পরছে, Nipa background doorway-তে bag কাঁধে নিচ্ছে। Narration যখন বলে “হারুন বাজারে একটা ছোট দোকানে কাজ করে”, একই scene-এর মধ্যে নতুন নিত্যপণ্যের দোকানে Harun-কে counter-এর পেছনে shelf গুছাতে দেখিয়ে একটি brief insert দেবে; “সংসারে খুব বেশি টাকা-পয়সা...” line শুরু হলে বাড়ির family composition-এ ফিরে আসবে।

**Camera:** slow lateral pan through doorway, যেন একই পরিবারের ছোট বাসা ও সম্পর্ক বোঝা যায়।

**Props:** modest cloth bag, steel glass, wall calendar, woven basket, simple shelf; কোনো flashy household item নয়।

**Environment:** limewashed wall-এ uneven texture, tin roof interior support, veranda shadow।

**Animation:** Harun sandal strap ঠিক করে, Nipa bag strap টানে, Jamila কাপড় গুছায়। তিনজনের movements আলাদা timing-এ।

**Transition:** wall-এ রাখা পুরনো বিয়ের invitation card/প্রথম memory object-এর visual match cut থেকে wedding courtyard।

## Scene 04 — বিয়ের দিনের ছবি না তোলা

**Narration IN:** “আমাদের বিয়ের দিনের কথা এখনো মনে আছে।”  
**Narration OUT:** “...দুজনে একটা ছবি তুলি।”

**Screenplay:** Flashback। গ্রামীণ বাড়ির উঠানে ছোট বিয়ের আয়োজন। Photographer camera ready করে Harun-কে Jamila-র পাশে দাঁড়াতে বলে।

**Frame & blocking:** 16:9 wide wedding tableau। Young Jamila center-left, young Harun center-right কিন্তু দুজনের মাঝে ছোট gap। Photographer foreground-left, camera সামান্য নিচু angle-এ ধরা। পেছনে আত্মীয়রা blurred, recognizable but non-speaking।

**Camera:** establish wide; photographer কথা বললে medium তিন-শট; camera lens-এর দিকে brief rack focus।

**Set:** bamboo pole-এ marigold/গাঁদা garland, simple cotton canopy, মাটির উঠান, woven mora, tin-roof house, আলপনা-like simple floor pattern (অতিরিক্ত ornate নয়)।

**Character acting:** Jamila shy smile নিয়ে দাঁড়ায়। Harun নিজের panjabi-র সামনের অংশ ও sandal-এর দিকে তাকায়, তারপর এক পা পিছিয়ে/শরীর সামান্য ঘুরিয়ে রাখে। সে Jamila-কে reject করছে এমন expression নয়; নিজের appearance নিয়ে সংকোচ।

**Lip-sync:** Photographer-এর line-এ photographer মুখ নড়াবে; Harun-এর refusal-এর line-এ Harun lip-sync করবে।

**Transition:** Harun-এর নিচে তাকানো থেকে তার panjabi-র fabric detail-এর close-up; একই texture থেকে early-marriage scene-এ match cut।

## Scene 05 — বিয়ের কয়েক মাস পর প্রথম অনুরোধ

**Narration IN:** “বিয়ের কয়েক মাস পর একদিন হারুনরে বললাম...”  
**Narration OUT:** “...আমি তো রোজই তোমার সামনে আছি।”

**Screenplay:** Newly married couple-এর modest home interior। Jamila স্বামীর দিকে নরমভাবে ছবি তোলার কথা তোলে; Harun কাজ থেকে ফেরার পর হাসতে হাসতে তা এড়িয়ে যায়।

**Frame & blocking:** দুইজন একই low wooden table-এর দুই পাশে। Jamila screen-left বসে, Harun screen-right; তার পাশে দোকানের ছোট কাপড়ের থলে।

**Camera:** over-the-shoulder from Jamila to Harun, then reverse to Jamila-এর restrained reaction।

**Performance:** Jamila-র গলায় hopeful smile; Harun হাসে, কথাটা হালকা করে উড়িয়ে দেয়, কিন্তু তার মুখে খারাপ ব্যবহার নয়।

**Props:** ছোট hand mirror, steel plate, folded gamchha, cloth shopping bag।

**Sync:** “ছবি তোলার ব্যবস্থা কইরো” বলার সময় Jamila সরাসরি তাকাবে; Harun-এর “আমি তো রোজই...” line-এ Harun-এর mouth sync হবে।

**Transition:** Harun-এর হাত table থেকে উঠলে cut to hospital bed rail-এর vertical line।

## Scene 06 — নিপার জন্মের পর হাসপাতাল

**Narration IN:** “আমাদের মেয়ে নিপা হওয়ার পর একদিন হাসপাতালে...”  
**Narration OUT:** “...সেই পরে আর আসল না।”

**Screenplay:** Modest maternity ward। নবজাতক Nipa হারুনের কোলে। জামিলা বিছানায় হেলান দিয়ে বসে আছে; সে হারুনের কোলে থাকা মেয়ের দিকে তাকিয়ে প্রথম ছবি তোলার প্রস্তাব দেয়। হারুন শিশুর মাথা ও ঘাড় সাবধানে support করে; তারপর বাড়ি ফেরার কথা বলে।

**Frame & blocking:** Jamila bed-এর center-left seated anchor `(650,850)`, Harun bed-এর পাশে right third `(1170,900)`; newborn bundle Harun-এর দুই বাহুতে, এক হাত মাথার পেছনে এবং অন্য হাত শরীরের নিচে support করছে।

**Camera:** medium shot থেকে newborn-এর tiny hand-এ gentle push, তারপর parents-এর face two-shot।

**Set:** pale mint wall, old wall fan, iron bed, thin cotton sheet, steel bedside table, simple curtain। কোনো modern private hospital look নয়।

**Performance/safety:** baby-র head/neck support physically correct; blanket proper wrap। Jamila tired but happy; Harun caring, কিন্তু ছবির কথায় অনীহা/বিষয় এড়িয়ে যাওয়া।

**Transition:** newborn-এর হাত থেকে ছোট Nipa-র school bag-এর strap-এ match cut।

## Scene 07 — স্কুলে ভর্তি হওয়ার সময় তিনজনের ছবি না হওয়া

**Narration IN:** “নিপা যখন স্কুলে ভর্তি হইল...”  
**Narration OUT:** “...দোকানের কাজের কথা বলে চলে গেল।”

**Screenplay:** School admission day। ছোট Nipa নতুন school bag ও simple uniform পরে উঠানে দাঁড়িয়ে। Jamila তিনজনের ছবি চাইছে; Harun দোকানের দিকে বেরিয়ে যাচ্ছে।

**Frame & blocking:** Nipa center, Jamila left; Harun right edge-এ দোকানের ব্যাগ হাতে। Jamila-র হাত Nipa-র কাঁধে।

**Camera:** eye-level medium-wide; Harun বেরিয়ে গেলে camera Jamila ও Nipa-র দিকে hold করবে।

**Action:** Harun sandal পরে door-cross করে; Jamila কথা শেষ করে, তার হাত সামান্য নিচে নেমে যায়; Nipa বাবার দিকে তাকিয়ে থাকে।

**Transition:** Nipa-র ছোট হাত Jamila-র হাত ধরে থাকা অবস্থায় dissolve/match montage-এ যাবে।

## Scene 08 — ঈদ ও জন্মদিনের একা মা-মেয়ে ছবি

**Narration IN:** “এভাবে কত ঈদ গেল, কত জন্মদিন গেল...”  
**Narration OUT:** “...স্বামীর সঙ্গে আমার একটাও ভালো ছবি ছিল না।”

**Screenplay:** কয়েকটি concise visual memory, একই composition নয়। Eid outfit-এ Jamila ও Nipa ছবি তোলে; অন্য সময়ে cake/মিষ্টির ছোট plate-এর পাশে মা-মেয়ে ছবি; আরেকটি সময়ে school certificate হাতে Nipa। Harun কোনো ছবিতে নেই।

**Frame design:** তিনটি আলাদা framed-photo moment; each frame আলাদা location/wardrobe variation. Main full frame remains animated; no slideshow. Match cuts use smartphone/compact-camera flash or photo edge wipe।

**Color:** memory scenes slightly warm/soft, but same fixed style।

**Continuity:** Jamila-এর sari print ও Nipa-র age visibly progresses subtly; photo framing changes। Harun-কে background-এ লুকিয়ে রাখা নয়; তিনি এই মুহূর্তগুলোতে নেই।

**Transition:** একটি framed mother-daughter photo থেকে Roushan Apa সেটি হাতে ধরে দেখছে এমন shot-এ cut।

## Scene 09 — রওশন আপার প্রশ্ন

**Narration IN:** “একবার পাশের বাড়ির রওশন আপা ছবি দেখে বলছিলেন...”  
**Narration OUT:** “...নিজের বুকের ভেতর কেমন জানি লাগছিল।”

**Screenplay:** রওশন আপা Jamila-র ঘরের দেয়ালে/অ্যালবামে থাকা মা-মেয়ের ছবি দেখে প্রশ্ন করে। Jamila হেসে উত্তর দেয়, কিন্তু রওশন চলে গেলে সেই হাসি মিলিয়ে যায়।

**Frame & blocking:** Roushan left foreground, photo album হাতে; Jamila right midground, seated. Album open, visible pages contain mother-daughter images only।

**Camera:** OTS from Roushan to album; then close-up Jamila smiling; after Roushan exits, slow push-in on Jamila’s fading smile।

**Gesture:** Roushan একটি photo-র দিকে finger point করে, page damage করবে না। Jamila হালকা shrug/smile।

**Transition:** Jamila-র চোখ নিচে নামলে night interior-এর warm lamp glow-তে cut।

## Scene 10 — রাতে হারুনকে সরাসরি প্রশ্ন

**Narration IN:** “মাঝেমধ্যে মনে হইত...”  
**Narration OUT:** “...আমার জীবনের কিছু স্মৃতি তোমার সঙ্গে রাখতে চাই।”

**Screenplay:** রাত। Jamila বিছানার এক পাশে বসে হারুনকে নিজের কষ্ট জানায়। Harun প্রথমে প্রতিরক্ষামূলক/বিষয় এড়ানো ভঙ্গিতে উত্তর দেয়; Jamila পরিষ্কার করে, সে ভালোবাসার প্রমাণ নয়, স্মৃতি চায়।

**Frame & blocking:** bed/low table দুই পাশে couple; Jamila screen-left, Harun screen-right। Between them একটি ছোট empty wall space যেন অনুপস্থিত ছবির জায়গা।

**Lighting:** single warm bulb + faint cool window fill; চোখ ও মুখ পুরোপুরি readable।

**Camera:** two-shot, Harun-এর reply-এ medium close-up, Jamila-র উত্তর-এ close-up; কোনো overdramatic camera shake নয়।

**Acting:** Harun ভ্রু সামান্য কুঁচকে, হাতের আঙুল দিয়ে lungi/shirt edge ঘষে; Jamila-র চোখে দুঃখ কিন্তু গলা স্থির।

**Lip-sync:** quote line-গুলো যথাযথ character-এর মুখে।

**Transition:** Harun কোনো উত্তর না দিয়ে দৃষ্টি সরালে lamp-এর light থেকে পরের quiet montage-এ dissolve।

## Scene 11 — জামিলা আর ছবি চাইত না

**Narration IN:** “সে কোনো উত্তর দিল না।”  
**Narration OUT:** “এভাবে আরও কয়েক বছর কেটে গেল।”

**Screenplay:** সময়ের passage, কিন্তু গল্পে উল্লেখ না করা নতুন ঘটনা যোগ নয়। Jamila photo album বন্ধ করে তাকের ভেতর রাখে; দেয়ালে শুধু মা-মেয়ের পুরনো ছবি থাকে; Harun নিজের কাজে ব্যস্ত।

**Frame & blocking:** static composition with foreground shelf, Jamila midground, Harun far background doorway crossing।

**Camera:** controlled visual montage through same camera axis: closed album, empty photo space, Jamila দৈনন্দিন কাজে ফিরে যায়।

**Animation:** pages gently close; dust motes in warm light; Harun background দিয়ে বেরিয়ে যায়।

**Transition:** college bag/leaflet enters foreground as Nipa steps into frame।

## Scene 12 — কলেজে যাওয়ার আগে নিপার প্রস্তাব

**Narration IN:** “নিপা তখন কলেজে পড়ে...”  
**Narration OUT:** “...আজ তোমাদের একটা ছবি তুলব।”

**Screenplay:** বর্তমান সময়ে college-age Nipa অনুষ্ঠানে যাওয়ার প্রস্তুতি নিচ্ছে। সে Jamila-কে বলে Harun-কে ডাকতে; আজ বাবা-মায়ের ছবি তুলবে।

**Frame & blocking:** Nipa center-left with canvas bag and folded event leaflet; Jamila right midground, dupatta/আঁচল ঠিক করছে। Harun ঘরের অন্য পাশ থেকে আসবে।

**Camera:** medium three-shot; Nipa কথা বলার সময় Jamila-র দিকে turn; Jamila মাথা নেড়ে Harun-কে ডাকে।

**Expression:** Nipa cheerful but earnest; Jamila smile চাপা রাখে।

**Props:** college bag, notebook, plain phone (এখনো ছবি তোলার জন্য তোলা হয়নি)।

**Transition:** Jamila-র ডাকের direction ধরে Harun frame-এ প্রবেশ।

## Scene 13 — নিপার প্রশ্নে হারুনের প্রতিশ্রুতি

**Narration IN:** “আমি হারুনকে ডাকলাম...”  
**Narration OUT:** “...একদিন তুলমু মা। কথা দিলাম।”

**Screenplay:** Harun প্রথমে অজুহাত দেয়। Nipa জিজ্ঞেস করে সে কি আম্মার সঙ্গে ছবি তুলতে পছন্দ করে না। Harun মেয়ের মুখের দিকে তাকিয়ে কিছুক্ষণ চুপ, তারপর promise করে।

**Frame & blocking:** Nipa foreground-right, Harun center, Jamila একটু পেছনে left।

**Camera:** Nipa থেকে Harun-এর close-up; Harun-এর gaze Nipa-র চোখে থামে; তারপর Jamila soft-focus background-এ reaction দেয়।

**Action:** Harun-এর প্রথম refusal-এ সে body slightly turns away; Nipa কথা বললে থেমে যায়; promise-এর সময় shoulder relax হয়।

**Sync:** Harun-এর “একদিন তুলমু মা” line শেষ না হওয়া পর্যন্ত cut করবে না।

**Transition:** Harun/Nipa-র held eye contact থেকে রাতের low-lit room-এর lamp-এ cut।

## Scene 14 — পুরনো ব্যাগ, দাওয়াতের কার্ড ও ডায়েরি

**Narration IN:** “সেদিন রাতে আমি রান্নাঘরে ছিলাম...”  
**Narration OUT:** “...এগুলা ফালাইতে মন চায় না।”

**Screenplay:** Jamila রান্নাঘরে। পাশে ঘরে Harun পুরনো কাপড়ের ব্যাগ খুলে। ব্যাগের ভিতরে পুরনো জামা, wedding invitation card, ছোট diary। Jamila জিজ্ঞেস করে; Harun diary বন্ধ করে।

**Frame & blocking:** doorway composition; kitchen foreground-left (Jamila partially visible), room midground-right (Harun on floor/low bed)।

**Camera:** slow push past doorframe, then insert shots of each object. Diary page open হবে না; তার লেখা দর্শক দেখবে না।

**Props:** patched indigo/olive cloth bag, creased wedding card, worn diary, folded old panjabi।

**Acting:** Harun জিনিসগুলো যত্ন করে তুলে রাখে; Jamila curious but not suspicious; Harun diary বন্ধ করে bag-এর পাশে রাখে।

**Continuity:** Diary cover, invitation card pattern এবং bag design পরে আরেকবারও দেখালে identical থাকতে হবে।

**Transition:** diary বন্ধ হওয়ার soundless visual match to wall calendar/page edge, next anniversary morning।

## Scene 15 — আঠারো বছরের বিবাহবার্ষিকীর সকাল

**Narration IN:** “কয়েক দিন পর আমাদের বিয়ের আঠারো বছর পূর্ণ হইল...”  
**Narration OUT:** “...আজ একটু তাড়াতাড়ি ফিরমু।”

**Screenplay:** Harun দোকানে যাওয়ার আগে জামিলাকে জানায় আজ তাড়াতাড়ি ফিরবে। Jamila স্বাভাবিক ঘরের কাজ করতে করতে তার দিকে তাকায়।

**Frame & blocking:** doorway two-shot. Harun foreground-right bag হাতে, Jamila interior-left হাতে কাপড়/থালা।

**Camera:** static medium; dialogue শেষে Harun doorframe পার হয়ে বেরিয়ে যায়; Jamila তার দিকে তাকিয়ে থাকে।

**Background:** সকালে courtyard light, wall calendar indistinct (কোনো readable date text দরকার নেই), clean everyday texture।

**Transition:** door swing/doorway থেকে বাজারের shop shutter/সন্ধ্যার warm light-এ match cut; কোনো নতুন event add নয়।

## Scene 16 — হারুন মিষ্টি ও নতুন পাঞ্জাবি নিয়ে ফেরে

**Narration IN:** “বিকেলে সে বাড়ি ফিরল...”  
**Narration OUT:** “...নিপারে কইছি, আমাদের একটা ছবি তুলে দিতে।”

**Screenplay:** Harun হাতে ছোট mishti packet ও folded new panjabi নিয়ে বাড়ি আসে। Jamila প্রশ্ন করে। Harun একটু থেমে তার সঙ্গে ছবি তোলার কথা বলে।

**Frame & blocking:** Harun entrance threshold-এ center-right; Jamila left foreground থেকে ঘুরে তাকায়। Packet এক হাতে, neatly folded panjabi অন্য হাতে।

**Camera:** first prop reveal close-up, then medium two-shot।

**Acting:** Harun-এর মুখে nervous but sincere smile; Jamila প্রথমে হাসে, তারপর বিশ্বাস করতে না পেরে থেমে যায়।

**Prop continuity:** mishti packet brown paper/printed wrapper-এ; panjabi cream-mustard cotton, subtle woven vertical motif; পরে wardrobe scene-এ identical।

**Transition:** panjabi unfold করার movement থেকে Jamila-র sari আঁচল গুছানোর movement-এ match cut।

## Scene 17 — ছবি তোলার প্রস্তুতি

**Narration IN:** “আমি বিশ্বাসই করতে পারছিলাম না।”  
**Narration OUT:** “...আমি হেসে তার পাশে দাঁড়ালাম।”

**Screenplay:** Nipa phone camera নিয়ে উঠানে জায়গা ঠিক করে। Harun নতুন panjabi পরে আসে। Jamila শাড়ি পরে আসে। প্রথমে দুজনের মধ্যে সামান্য gap; Harun মজা করে বলে এত দূরে কেন। Jamila কাছে আসে।

**Frame & blocking:** camera phone-এর POV-তে brief composition; তারপর normal 3/4 angle। Jamila screen-left, Harun screen-right, দুজন midground; Nipa foreground-right, phone দুই হাতে।

**Set:** same courtyard as Scene 01, কিন্তু camera opposite side থেকে; door, veranda post, neem/banana plants consistent positions।

**Acting:** Nipa screen framing করছে; thumb shutter-এর কাছে; Harun posture straight করে, Jamila শাড়ির আঁচল smooth করে। Harun-এর dialogue-এর সময় gentle smile, Jamila হাসে এবং তার পাশে এসে দাঁড়ায়।

**Camera:** shot begins at medium-wide, Nipa phone POV briefly shows focus frame around parents, then cut back to parents।

**No error:** Nipa phone-টি এক হাতে না ধরে দুই হাতে stable grip; Jamila/Harun-এর হাত-পা একে অপরের body-র মধ্যে ঢুকবে না; তাদের height/scale consistent।

**Transition:** Nipa-র shutter finger movement-এর exact beat-এ camera flash cut।

## Scene 18 — কয়েকটি ছবি তোলা

**Narration IN:** “নিপা কয়েকটা ছবি তুলল...”  
**Narration OUT:** “...হারুন আমার দিকে তাকাইয়া ছিল।”

**Screenplay:** Nipa কয়েকটি shot নেয়। প্রথম ছবিতে দুজন সামনে তাকিয়ে হাসে; দ্বিতীয় ছবিতে Harun Jamila-র দিকে তাকায়, Jamila তা টের পেয়ে হালকা হাসে।

**Frame design:** First shutter: straight-on couple portrait; second shutter: subtle candid frame with Harun looking at Jamila।

**Camera:** two separate shutter compositions, each with brief single flash; second shot freeze-frame হবে না, print preview/phone screen-এ স্থির ছবি হিসেবে দেখা যাবে।

**Character continuity:** Jamila-এর sari, Harun-এর anniversary panjabi, position, background light—সব photo preview ও later print-এ identical।

**Action:** shutter sound খুব low; face expression naturally settle করবে; flash-এর পরে exposure immediately returns।

**Transition:** photo preview থেকে print counter-এর glossy paper surface match cut।

## Scene 19 — ছবি ছাপিয়ে আনা

**Narration IN:** “ছবি তোলার পর হারুন বলল...”  
**Narration OUT:** “...খামের ভিতরে আমাদের একসঙ্গে তোলা ছবিটা ছিল।”

**Screenplay:** প্রথম অংশে Harun বলে ছবি ছাপিয়ে আনবে। পরদিন local photo-print counter থেকে ছবির খাম নেয় এবং বাড়ি ফেরে।

**Frame & blocking:** প্রথমে courtyard-এ Harun ও Jamila; পরে small photo-print counter-এ Harun, counter-এর ওপারে দোকানদার শুধু generic background extra হিসেবে silhouette (কোনো নতুন dialogue নয়)।

**Camera:** dialogue শেষে clean cut; print shop-এ medium side view; close-up envelope-এর edge ও ছবির corner বের হওয়া। তারপর home return-এর দরজার দিকে tracking।

**Set:** compact local print shop, wood/glass counter, modest printer, photo sample strips, faded wall paint।

**No reveal:** photo-এর পেছনের লেখা এখনো নেই; ছবির front image ছাড়া অন্য লেখা দেখাবে না।

**Transition:** envelope থেকে Harun-এর হাত; সে photo বের করে table-এ রাখে।

## Scene 20 — ছবির পেছনে লিখছে হারুন

**Narration IN:** “কিন্তু ছবিটা আমার হাতে দেওয়ার আগে...”  
**Narration OUT:** “তারপর আমার হাতে দিয়ে বলল, ‘পড়ো।’”

**Screenplay:** বাড়ির ভেতর Harun ছবিটা উল্টে পেছনে কলম দিয়ে লিখে। সে লেখা শেষ করে Jamila-র হাতে দেয় এবং পড়তে বলে।

**Frame & blocking:** top-down insert shot of photo and pen; তারপর over-the-shoulder from Jamila; Harun-এর হাত photo এগিয়ে দেয়।

**Camera:** top-down close-up, pen-এর tip contact স্পষ্ট; লেখা শুরু হয় কিন্তু camera খুব tight/partial framing-এ, পুরো message আগে দেখা যাবে না। “পড়ো” বলার সময় দুইজনের medium close-up।

**Prop physics:** photo paper rigid কিন্তু হাতে সামান্য bend; Harun-এর pen grip thumb-index correct; writing hand-এর wrist table-এ supported; কোনো extra hand/finger নয়।

**Sync:** line “উল্টা পিঠে কলম দিয়ে...” বলার সময় photo সত্যিই flip হবে; “লিখে” বলার সময় pen strokes চলবে; “পড়ো” line-এ Harun photo Jamila-র দিকে সম্পূর্ণভাবে এগিয়ে দেবে।

**Transition:** Jamila photo গ্রহণ করে flip করে—camera photo-এর reverse side-এ settle।

## Scene 21 — চিঠির প্রথম অংশ: বিয়ের দিনের লজ্জা

**Narration IN:** “জামিলা, বিয়ের দিন তোর পাশে দাঁড়াইতে আমার লজ্জা লাগছিল...”  
**Narration OUT:** “...ছেঁড়া স্যান্ডেলগুলা খুব বেমানান লাগতেছিল।”

**Screenplay:** Jamila photo-এর পেছনের লেখা পড়ে। সেই লেখা শুনতে শুনতে wedding flashback-এর short visual memory overlay হবে।

**Frame & blocking:** foreground এ photo reverse side-এর লেখার অংশ; background/soft overlay-তে wedding-day young Harun নিজের panjabi ও sandal-এর দিকে তাকাচ্ছে, young Jamila পাশে দাঁড়িয়ে।

**Camera:** slow push on the writing; match dissolve to young Harun-এর downward glance; return to present Jamila-র চোখে।

**Text rule:** Bengali handwritten text exact narration অনুযায়ী ধাপে ধাপে reveal হবে। একসঙ্গে পুরো letter দেখাবে না। Letter ink dark blue-black, handwriting realistic but legible।

**Emotion:** Jamila-র মুখে বিস্ময়, দুঃখ ও নতুন উপলব্ধি; চোখ ভিজতে শুরু করবে কিন্তু কাঁদা শুরু করবে না।

**Transition:** “বেমানান লাগতেছিল” শেষ হলে wedding flashback-এর Harun-এর sandal detail থেকে next line-এর memory beat।

## Scene 22 — একদিন ভালো কাপড় পরে ছবি তোলার অপেক্ষা

**Narration IN:** “আমি ভাবছিলাম, একদিন নিজের পায়ে দাঁড়ামু...”  
**Narration OUT:** “...আঠারোটা বছর পার কইরা দিলাম।”

**Screenplay:** Letter narration-এর সঙ্গে wedding image-এর উপর symbolic time passage। Harun-এর একদিন ভালো পোশাক পরে পাশে দাঁড়ানোর ইচ্ছা বোঝাতে wedding-day Harun-এর downcast face থেকে বর্তমান Harun-এর new panjabi-তে match cut; মাঝখানে বছর পেরোনোর অনুভূতি।

**Visual:** wedding canopy fade হয়ে যায়, courtyard-এর একই framing-এ seasons/lighting shift হয়; wall calendar pages subtly turn; Jamila ও Harun-এর facial age ধীরে বর্তমান বয়সে পৌঁছায়। কোনো explicit year number/title card নয়।

**Camera:** controlled match-cut montage; no fast spinning calendar cliché।

**Emotion:** সময় চলে যাওয়ার মৃদু বিষণ্ণতা। Jamila এখন লেখা পড়তে পড়তে বুঝতে শুরু করে কেন Harun দেরি করেছে।

**Transition:** present-day Harun-এর hands থেকে handwritten paragraph-এর পরের লাইনে cut।

## Scene 23 — ভুল বোঝাবুঝি এবং ভালোবাসার সত্য

**Narration IN:** “তুই কতবার ছবি তুলতে চাইছিস...”  
**Narration OUT:** “...লাগে পাশে একজন আপন মানুষ।”

**Screenplay:** Letter-এর এই অংশে present-day Jamila photo হাতে ধরে; তার মনে wedding ও আগের প্রত্যাখ্যানের স্মৃতি flash করে। তারপর নতুন panjabi পরা Harun-এর present-day expression-এ ফিরে আসে।

**Frame & blocking:** Jamila foreground-left photo ধরে; Harun background-right, slightly lowered head।

**Camera:** letter close-up → Jamila চোখের close-up → Harun-এর lowered eyes → photo-এর front image।

**Action:** Jamila photo-এর edge-এ thumb বুলায়; Harun হাত দুটো সামনে জড়ো করে রাখে।

**Text rule:** Letter text line-by-line reveal; text যেন photo-এর মূল portrait ঢেকে না দেয়; লেখা readable রাখবে।

**Transition:** photo-এর face area থেকে Jamila ও Harun-এর real faces-এ match cut।

## Scene 24 — “টাকার অভাব ছিল, ভালোবাসার অভাব ছিল না”

**Narration IN:** “এই ছবিটা রাখিস। আমার জীবনে টাকার অভাব ছিল...”  
**Narration OUT:** “...মাফ কইরা দিস।”

**Screenplay:** Letter-এর শেষ অংশ। Present moment-এর সঙ্গে খুব অল্প, script-supported memory: Harun-এর পুরনো panjabi, working hands, Jamila-র তার পাশে দীর্ঘদিন থাকা—কোনো নতুন বড় ঘটনা invent করবে না। এরপর Harun-এর apology-র শব্দে তার মাথা নিচু হয়।

**Camera:** photo back-এর শেষ লাইন → Harun-এর মুখ/হাত → Jamila-র trembling thumb → দুইজনের মধ্যে photo।

**Emotion:** Harun-এর face shame + affection; Jamila-র eyes fill with tears, lower lip tremble।

**No melodrama:** বুক চাপড়ানো, collapse, অতিরিক্ত কাঁপুনি বা hysterical crying নয়।

**Transition:** লেখা পড়া শেষ হলে Jamila-র হাত একটু নিচে নামে; Harun তার প্রতিক্রিয়ার দিকে তাকায়।

## Scene 25 — জামিলার কান্না ও প্রশ্ন

**Narration IN:** “লেখাগুলা পড়ার পর আমি আর কথা বলতে পারলাম না...”  
**Narration OUT:** “...আঠারো বছর আগে কইতে পারতা না?”

**Screenplay:** Jamila কথা বলতে পারে না, চোখের পানি পড়ে। Harun জিজ্ঞেস করে কী হয়েছে; Jamila প্রশ্ন করে কেন সে এত বছর আগে বলেনি।

**Frame & blocking:** medium two-shot, তারপর Jamila close-up। Harun center-right, Jamila center-left; photo দুজনের মাঝখানে।

**Camera:** very slow push-in; dialogue-এর সময় speaker framing; cuts শুধুমাত্র line boundary-তে।

**Lip-sync:** Harun-এর প্রশ্ন, Jamila-র উত্তর ঠিক ওই চরিত্রের মুখে। Narrator-এর voiceover চললে speaker-এর mouth closed/neutral থাকতে পারে যদি line-এ তার সংলাপ না থাকে।

**Acting:** Jamila কাঁদলেও নিজের কথা পরিষ্কার বলে; Harun মাথা নিচু করে, jaw tight, চোখের পাতা নামায়।

**Transition:** Harun-এর মাথা নিচু হওয়ার movement থেকে পরের উত্তর।

## Scene 26 — হারুনের নিজের লজ্জা স্বীকার

**Narration IN:** “সে মাথা নিচু করে বলল...”  
**Narration OUT:** “...নিজের লজ্জাটারে কখনো মুখে আনতে পারি নাই।”

**Screenplay:** Harun নিজের সংকোচ স্বীকার করে। Jamila ছবিটা বুকে চেপে ধরে; তারপর বলে সে ভেবেছিল Harun তাকে পছন্দ করে না।

**Frame & blocking:** Harun-এর close-up থেকে hands two-shot; photo Jamila-র chest-এর কাছে, কোনোভাবে body-র ভিতরে intersect করবে না।

**Camera:** Harun face close-up; then Jamila reaction; শেষে হাতের দিকে controlled tilt।

**Performance:** Harun-এর চোখ Jamila-র দিকে উঠতে সময় নেয়; Jamila তার কথা বলার আগে ছোট breath নেয়।

**Transition:** Jamila-র photo বুকে চেপে ধরার frame থেকে Harun-এর হাত বাড়ানোর frame।

## Scene 27 — হাত ধরা ও ভুল বোঝাবুঝি ভাঙা

**Narration IN:** “আমি ছবিটা বুকে চেপে ধরলাম...”  
**Narration OUT:** “...আমি নিজেরে নিয়াই কত ছোট ভাবতাম।”

**Screenplay:** Jamila তার পুরনো ধারণা জানায়। Harun তার হাত ধরে এবং নিজের insecurity ব্যাখ্যা করে।

**Frame & blocking:** seated/standing close two-shot; Jamila left, Harun right; Harun-এর right hand Jamila-র left hand-এর ওপর naturally rests।

**Camera:** hand close-up then tilt to their faces; medium two-shot শেষ হবে।

**Physical accuracy:** হাতের পাঁচটি finger shape clear; thumb placement correct; grip gentle, no hand melting/intersection।

**Emotion:** Jamila-র চোখে কষ্ট মিশ্রিত স্বস্তি; Harun-এর মুখে লজ্জা থেকে relief।

**Transition:** তাদের হাত একসঙ্গে frame-এর নিচে থাকলে wall-এর empty spot-এর দিকে pan।

## Scene 28 — ছবিটা দেয়ালে টাঙানো ও নিপার প্রতিক্রিয়া

**Narration IN:** “সেদিন রাতে ছবিটা আমরা ঘরের দেয়ালে টাঙাইলাম...”  
**Narration OUT:** “...আমরা তিনজনই হেসে উঠলাম।”

**Screenplay:** নতুন family photo wooden frame-এ বসিয়ে Jamila/Harun দেয়ালে টাঙায়। Nipa ছবি দেখে মজা করে; তিনজনের হাসি ভাগ হয়।

**Frame & blocking:** Jamila step-stool/low stool-এ দাঁড়িয়ে frame ঠিক করছে; Harun নিচে steady support দিচ্ছে; Nipa doorway-তে দাঁড়িয়ে দেখছে। তারপর তিনজন একই ছবির নিচে।

**Camera:** wide interior; close-up frame-এর চার কোণা wall-এর hook-এ বসে; pull back to reveal family।

**Set details:** নতুন ঘর—warm limewashed wall, কাঠের shelf, woven mat, steel trunk, window grill, modest light। দেয়ালে আগে মা-মেয়ের ছবি; নতুন couple portrait তাদের পাশে থাকবে।

**Action safety:** Jamila step-stool-এ balance ঠিক রাখবে, Harun হাত দিয়ে stool support করবে। Frame hanging-এ দুই হাত ও hook-এর physical interaction সঠিক।

**Transition:** frame-এর glass reflection-এ room light ঝলক; reflection থেকে next Eid outdoor light।

## Scene 29 — পরের ঈদ, তিনজনের ছবি ও final emotional image

**Narration IN:** “এখনো হারুন ছবি তুলতে খুব একটা পছন্দ করে না...”  
**Narration OUT:** “...ছবির পেছনে লেখা সেই কথাগুলা।”

**Screenplay:** পরের ঈদে তিনজন উঠানে/বাড়ির সামনে একসঙ্গে দাঁড়িয়ে ছবি তোলে। Harun আর আপত্তি করে না। শেষ voiceover-এ তাদের নতুন family photo দেয়ালে টাঙানো, নিচে তিনজন একসঙ্গে বসে আছে; camera ধীরে pull back করে।

**Frame & blocking:** Eid setting simple—clean sari, Harun-এর tidy panjabi, Nipa-র salwar-kameez। Nipa এবার তিনজনকে selfie frame-এ নেয় বা phone-এর timer set করে পাশে এসে দাঁড়ায়; script-এ বলা “তিনজন একসঙ্গে ছবি তুলছিলাম”—সেটাই দেখাবে।

**Camera:** family grouping medium-wide; phone shutter-এর এক flash; match cut to printed family photo on wall. শেষের narration-এর সময় photo-তে slow push, তারপর soft hold।

**Final composition:** photo frame-এর মধ্যে Jamila ও Harun কাছাকাছি, Nipa পাশে; ছবির বাইরে real family-এর subtle silhouette/room context দেখা যেতে পারে কিন্তু অতিরিক্ত নতুন scene নয়।

**Closing emotion:** শান্ত, warm, fulfilled; sadness নয়। Ending held on the photo; fade out only after final spoken sentence finishes।

---

## Scene-by-scene blocking quick map

নিচের coordinate হলো approximate foot-anchor / staging target। Close-up shot-এ character face center camera crop অনুযায়ী আলাদা হবে; wide/medium staging-এ এই map অনুসরণ করবে।

| Scene | Primary placement | Supporting placement / staging |
|---|---|---|
| 01 | Jamila `(650,915)` | Harun `(1240,915)` |
| 02 | Jamila close-up face center `(650,390)` | Harun soft background `(1280,380)` |
| 03 | Jamila `(600,900)`, Harun `(1040,920)` | Nipa `(1510,900)`; shop insert-এ Harun counter পিছনে `(1100,920)` |
| 04 | Young Jamila `(850,915)` | Young Harun `(1110,915)`, photographer `(360,915)` |
| 05 | Jamila `(690,875)` | Harun `(1240,875)` |
| 06 | Jamila seated `(650,850)` | Harun `(1170,900)`; newborn Harun-এর দুই বাহুতে |
| 07 | Small Nipa `(950,900)` | Jamila `(650,900)`, Harun exit `(1450,900)` |
| 08 | Jamila + Nipa paired portrait center `(960,900)` | প্রতিটি montage memory-তে age/outfit বদলাবে; Harun absent |
| 09 | Roushan `(430,870)` | Jamila `(1180,900)` |
| 10 | Jamila `(700,900)` | Harun `(1210,900)` |
| 11 | Jamila `(700,900)` | Harun far doorway `(1450,900)` |
| 12 | Nipa `(730,900)` | Jamila `(1280,900)`; Harun enters from rear-right |
| 13 | Nipa `(1500,900)` | Harun `(1050,900)`, Jamila `(650,900)` |
| 14 | Jamila kitchen threshold `(420,900)` | Harun room `(1250,900)` |
| 15 | Harun doorway `(1240,900)` | Jamila interior `(650,900)` |
| 16 | Harun entrance `(1200,900)` | Jamila foreground `(650,900)` |
| 17 | Jamila `(760,915)`, Harun `(1110,915)` | Nipa phone foreground `(1580,890)` |
| 18 | Parents at Scene 17 anchors | Nipa `(1580,900)`; two distinct portrait captures |
| 19 | Harun courtyard `(1110,915)` | Print counter: Harun `(1050,920)`, shopkeeper silhouette `(1530,920)` |
| 20 | Jamila `(700,900)` | Harun `(1200,900)`; top-down insert for writing |
| 21 | Young Jamila `(850,915)` | Young Harun `(1110,915)`; photo reverse foreground |
| 22 | Wedding pair keep Scene 21 anchors | Present-day Jamila photo foreground; match-cut only |
| 23 | Jamila `(700,900)` | Harun `(1210,900)` |
| 24 | Jamila `(700,900)` | Harun `(1210,900)`; photo between them |
| 25 | Jamila `(700,900)` | Harun `(1210,900)` |
| 26 | Harun close-up centered `(1210,420)` | Jamila reaction background-left `(700,420)` |
| 27 | Jamila `(760,900)` | Harun `(1160,900)`; hand contact center frame |
| 28 | Jamila stool `(930,820)` | Harun supports stool `(780,920)`, Nipa doorway `(1500,900)` |
| 29 | Jamila `(650,915)`, Harun `(1000,915)` | Nipa `(1350,915)`; family portrait centered |

---

# 5. Continuity & synchronization matrix

এই টেবিলটি editor/agent-এর জন্য quick control sheet। এটি timestamp নয়; scene trigger হবে audio phrase দিয়ে।

| Asset / বিষয় | প্রথম উপস্থিতি | পরে কোথায় ফিরবে | Continuity requirement |
|---|---|---|---|
| Present Jamila teal printed sari | Scene 01/03 | Scene 16–29 | একই sari design; ঘরের কাজ/portrait অনুযায়ী আঁচল position বদলাতে পারে |
| Harun daily faded shirt + checked lungi | Scene 03 | Scene 10, 14, 15 | exact colors/pattern same |
| Harun new anniversary panjabi | Scene 16 | Scene 17–20, photo print | identical color, collar, buttons, hem pattern |
| Wedding Jamila red-maroon sari | Scene 04 | Scene 21–24 memory inserts | same sari, border, jewelry |
| Wedding Harun old off-white panjabi | Scene 04 | Scene 21–22 memory inserts | same worn patches/fit |
| Nipa current college outfit | Scene 12 | Scene 13, 17–18, 28–29 | consistent face, hairstyle, bag, outfit across same day |
| Wedding invitation card | Scene 14 | scene 14 insert only | exact fold/wear pattern |
| Old cloth bag | Scene 14 | same scene | stitching/cloth patch stable |
| Diary | Scene 14 | not opened or text-revealed elsewhere | keep diary closed after Harun closes it |
| Anniversary photo (front) | Scene 18 phone preview | Scene 19–29 | exact pose, face, background, clothing, crop identical |
| Anniversary photo (back) | Scene 20 | Scene 21–27 | exact handwritten letter, no spelling variation |
| Photo frame | Scene 28 | Scene 29 | exact frame style, photo orientation and wall placement |

---

# 6. Exact letter text — text overlay master

ছবির পেছনে নিচের লেখা হুবহু ব্যবহার করবে। Narrator যে বাক্য পড়ছে, সেই বাক্য/লাইনই দৃশ্যমান হবে। আগে বা পরে আসা লাইন আগেভাগে reveal করা যাবে না।

> জামিলা, বিয়ের দিন তোর পাশে দাঁড়াইতে আমার লজ্জা লাগছিল। তোর সাজানো মুখের পাশে আমার পুরনো পাঞ্জাবি আর ছেঁড়া স্যান্ডেলগুলা খুব বেমানান লাগতেছিল।
>
> আমি ভাবছিলাম, একদিন নিজের পায়ে দাঁড়ামু, ভালো একটা কাপড় কিনমু, তারপর তোর সঙ্গে সুন্দর একটা ছবি তুলমু।
>
> কিন্তু সেই একদিনের অপেক্ষায় আঠারোটা বছর পার কইরা দিলাম।
>
> তুই কতবার ছবি তুলতে চাইছিস, আমি কতবার ফিরাইয়া দিছি, তার হিসাব নাই। কখনো বুঝাইতে পারি নাই, তোর পাশে দাঁড়াইতে আমার লজ্জা লাগত নিজের অবস্থার জন্য, তোর জন্য না।
>
> আজ বুঝি, সুন্দর ছবি তোলার জন্য দামি কাপড় লাগে না। লাগে পাশে একজন আপন মানুষ।
>
> এই ছবিটা রাখিস। আমার জীবনে টাকার অভাব ছিল, ভালো জামার অভাব ছিল, কিন্তু তোর ভালোবাসার অভাব কখনো ছিল না।
>
> আর একটা কথা, এতদিন তুই আমার পাশে ছিলি। আমি শুধু ছবিতে তোর পাশে দাঁড়াইতে দেরি কইরা ফেলছি। মাফ কইরা দিস।

**Typography:** Handwritten Bangla. Use a legible hand-drawn font or vector pen-stroke animation, not AI-generated text. Pen progress must follow spoken words/phrases. For readability, show only the currently read portion in close-up; do not force all text into a tiny 4×6 photo area. The physical object can be a slightly larger printed photo so the reverse side has plausible writing space.

---

# 7. Background & prop visual reference research

এই reference image-গুলো **research reference only**। সরাসরি image asset হিসেবে video-তে বসাবে না, তাদের composition trace/copy করবে না। এগুলো দেখে নিজের original SVG/React design বানাবে। প্রতিটি final design করার আগে agent আরও 2–3টি close visual reference search করবে এবং material/detail দেখে নেবে।

### Rural courtyard / home construction
- [Jago News — গ্রামীণ মাটির ঘর ও উঠানের reference photo](https://www.jagonews24.com/country/news/867945): টিনের চাল, মাটির উঠান, গাছের ছায়া ও ঘরের cluster-এর material reference।
- [The Courtyard in Rural Homesteads of Bangladesh — research paper](https://www.tandfonline.com/doi/full/10.1179/0305547712Z.0000000005): গ্রামীণ বাড়ির open courtyard ও dwelling units-এর arrangement বোঝার জন্য।
- [Rural housing layout handbook](https://www.preventionweb.net/files/8420_handbookcompleteb.pdf?startDownload=true#page=74): উঠান ঘিরে ঘর, veranda, গাছ, raised earthen plinth-এর reference।

### মুদি দোকান ও bazaar materials
- [SDF — Rural shop interior photo gallery](https://sdf.org.bd/galleries/reli-project-gallery): কাঠের shelf, everyday goods, jar, bottle ও ছোট দোকানের clutter density।
- [Dhaka Post — grocery stall reference](https://www.dhakapost.com/economy/190741): মসলা, তেল, grain, basket, packet ও shelf arrangement।

### Clothing / rural people
- [ActionAid — Bangladeshi rural farming couple](https://www.actionaid.org.uk/blog/2024/06/21/lseven-steps-writing-will): sari, shirt/lungi, modest homestead পোশাকের reference।
- [People for People — rural elderly couple on porch](https://people-4-people.net/volunteer_reactions/): simple sari, shirt, lungi, porch materials, relaxed posture।
- [UN Women — rural Bangladeshi shopkeeper](https://asiapacific.unwomen.org/en/news-and-events/stories/2018/02/sita-rani-gour): ছোট দোকান, sari drape ও দোকানের everyday details।

### Wedding environment
- [The Daily Star — Bangladeshi village wedding visual reference](https://www.thedailystar.net/arts-entertainment/tv/final-episode-ujan-ganger-naiya-atn-bangla-1214515): red sari/white panjabi/garland/relatives gathering-এর cultural reference। এই episode-এর wedding design হবে আরও modest এবং সম্পূর্ণ original।

### Photo / letter object handling
- [Old Trunk — archival photos and handwritten letters reference](https://ouroldtrunk.com/chat/): পুরনো কাগজ, ফিকে ছবি, কাঠ/কাপড়ের বাক্স ও handwritten object aging-এর prop reference মাত্র; বাংলাদেশি বাড়ির সেট হিসেবে কপি করবে না।

---

# 8. Sound & edit guidance

- Narration থাকবে পুরো mix-এর foreground-এ। Background music warm, understated, dialogue/narration-এর নিচে থাকবে।
- SFX খুব low level: morning bird, distant village ambience, ceiling fan, paper rustle, pen on photo paper, phone shutter, frame hook, soft footsteps। কোনো SFX narration-এর শব্দ ঢেকে দেবে না।
- Scene change-এর জন্য music hit বা loud whoosh ব্যবহার করবে না। Letter reveal ও final photo moment-এ music সামান্য swell করতে পারে, কিন্তু voiceover untouched থাকবে।
- Character line-এর lip-sync narration audio-তে থাকা exact spoken line-এর phoneme/viseme beat অনুসরণ করবে। Narrator যখন character-এর কথা quote করছে, সেই character-ই on-screen line বলবে; narrator voice আলাদা track।
- Long text letter read-এ sentence-level visual reveal; narrator বাক্য শেষ করার আগেই next line দেখাবে না।
- Flashback transition-এর জন্য soft color-temperature shift বা memory edge transition ব্যবহার করা যায়; opaque blur/white flash দিয়ে visual detail নষ্ট করবে না।

---

# 9. Animation QA — release blocker checklist

## Narration sync
- [ ] প্রতিটি scene-এর first frame ঠিক `Narration IN` phrase-এর সঙ্গে শুরু হয়েছে।
- [ ] Scene change কেবল `Narration OUT` phrase-এর পরে হয়েছে।
- [ ] Narrator যে object/action উল্লেখ করছে, সেই object/action একই সময়ে দৃশ্যে আছে।
- [ ] কোনো scene পরের ঘটনা আগেভাগে দেখায় না; বিশেষ করে letter-এর লেখা reveal সঠিক phrase-এ হয়।
- [ ] Spoken dialogue-এ mouth sync এবং speaker identity সঠিক।

## Character & prop continuity
- [ ] Harun-এর wedding version ও present version একই মানুষ হিসেবে চেনা যায়।
- [ ] Jamila-এর wedding version ও present version facial identity বজায় রাখে।
- [ ] Nipa newborn/child/college-age version একই face identity family resemblance রাখে।
- [ ] Anniversary photo-এর front image প্রতিবার identical।
- [ ] Photo reverse-এর handwriting, pen position ও reveal order consistent।
- [ ] Panjabi, sari, bag, diary, invitation, photo frame ও phone design scene-জুড়ে বদলে যায়নি।

## Movement / anatomy / staging
- [ ] Character হঠাৎ spawn/despawn করে না; entrance/exit path দৃশ্যমান।
- [ ] হাঁটার সময় foot plant, weight shift ও pelvis/shoulder counter-motion আছে।
- [ ] হাত ও prop contact correct; photo, phone, pen বা frame হাতে ভাসছে না।
- [ ] Jamila/Harun একে অপরের শরীরের মধ্যে ঢুকে যাচ্ছে না; frame-এর মধ্যে চরিত্র overlap করলে তা intentional এবং perspective-সঠিক।
- [ ] চোখের দৃষ্টি dialogue partner বা object-এ; অকারণে camera-তে নয়।
- [ ] idle pose robotic/static নয়; breathing, blink, gaze shift staggered।
- [ ] একই চরিত্রের scale ও floor depth scene-এর মধ্যে consistent।

## Visual polish
- [ ] 16:9 safe composition; faces, hands, important props crop হয়নি।
- [ ] Letter text Bengali spelling check করা হয়েছে; garbled text নেই।
- [ ] Background detail নতুন এবং episode-specific; ZIP-এর existing scene/prop copy হয়নি।
- [ ] Warm shadow/contact shadow আছে; character ground থেকে ভাসছে না।
- [ ] No AI-generated image; সব visual code-based original drawing।
- [ ] No generic reused crowd/house/kitchen/shop scene; every shot background has its own designed details।

**Release rule:** Narration sync, character anatomy/prop contact বা scene continuity-তে কোনো critical error থাকলে render release করা যাবে না।

---

# 10. Agent execution order

1. এই storyboard ও final narration text পাশাপাশি load করো। Narration audio-কে master ধরে phrase-boundary list তৈরি করো; কোনো wall-clock timestamp invent করো না।
2. নতুন character model sheet বানাও: Jamila (present/wedding), Harun (present/wedding), Nipa (newborn/child/college), Roushan Apa, wedding photographer। Front, 3/4, side view এবং প্রয়োজনীয় expression sheet দাও।
3. Character design lock করার পর নতুন location design করো: home courtyard, interior, kitchen, wedding courtyard, maternity ward, photo-print counter, grocery shop only where required by backstory opening নয় (script-এ বর্তমান Harun দোকানে কাজ করে বলা আছে; shop-এর brief establishing shot-ই যথেষ্ট)।
4. Prop sheet তৈরি করো: panjabi, sari fabric, cloth bag, diary, invitation card, photo print, envelope, pen, frame, phone, mishti packet।
5. Scene build করার আগে reference photo দেখে material/color/structure note নাও। Reference copy নয়; code-drawn original adaptation।
6. Scene একে একে narration anchor অনুযায়ী animate করো। প্রথমে rough blocking, তারপর facial performance, then motion, camera, lighting, texture।
7. Letter reveal ও photo continuity আলাদা QA pass-এ যাচাই করো।
8. Low-resolution animatic render করো; voiceover-এর সঙ্গে পুরো episode শুনে দেখো কোনো line-এর visual আগে/পরে চলে যাচ্ছে কি না।
9. QA checklist-এর সব blocker pass না করলে final render নয়।

**Final visual promise:** FIXED STYLE-এর recognizable bold-outline, warm, expressive 2D storybook look থাকবে; কিন্তু এই episode-এর জামিলা, হারুন, নিপা, বাড়ি, উঠান, wedding set, hospital, phone, panjabi, sari, photo print, diary, bag, frame—সবই নতুন original design হবে। একই style মানে একই asset নয়।
