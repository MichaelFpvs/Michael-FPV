/* ============================================================
   SITE CONTENT — the single place to edit text, projects & media.
   MEDIA: every video/poster used on the site is registered in `media`
   below. To use your own footage, drop the files into assets/video and
   assets/img and edit the matching entry (file name without extension).
     video : assets/video/<file>.mp4          (1080p H.264 landscape / 1080x1920 vertical)
     mobile: assets/video/<file>-mobile.mp4   (optional 720p version; set mobile:false to skip)
     poster: assets/img/<file>.webp + <file>-640.webp
   Then rebuild SEO pages:  python3 tools/build_pages.py  (see README)
   ============================================================ */
window.SITE = {
  brand: 'MichaelFPV',
  tagline: 'FPV & Aerial Film',
  // Cloudflare Stream hero. If your embed code shows a customer-XXXX.cloudflarestream.com host, put that host here.
  stream: { id: 'b464967c63267883fa387b31bd2a77a1', host: 'videodelivery.net' },
  url: 'https://www.example.com',          // <-- your real domain (no trailing slash), then rebuild
  email: 'mishayshchenko@icloud.com',
  phone: '+1 (980) 397-9127',
  location: 'Based in Charlotte, NC · Pilot teams across all 50 states',
  hours: 'Mon–Sun · 6am–12am',
  where: { eyebrow: 'Where we work', title: 'Based in Charlotte. <em>Working everywhere.</em>', text: 'MichaelFPV is based in Charlotte, NC, and works across the Carolinas every week. Multiple teams of pilots are available in all 50 states, so a shoot in another city or on the other side of the country has the same planning, the same look and one point of contact.', points: ['Based in Charlotte, NC','Teams of pilots in all 50 states','Several locations, one brief, one look'], clip: 'where' },
  telegram: '',                             // your Telegram username without the @, e.g. 'michaelfpv'. Leave empty to hide the chat button
  gaId: '',                                 // Google Analytics 4 ID, e.g. 'G-XXXXXXXXXX' (loads after page load)
  formEndpoint: 'https://formspree.io/f/xvkrrjln',   // Formspree: each request is emailed to you
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/p/Ddl5id2Fa0i/' }   // swap for your profile link (instagram.com/yourname) when you can
  ],

  /* ---- homepage numbers & trust badges — PLACEHOLDERS, replace with your real figures ---- */
  stats: [
    { n: 3,  suffix: '+', label: 'Years filming professionally' },
    { n: 50, suffix: '',  label: 'States available' }
  ],
  badges: [
    { t: 'FAA Part 107', s: 'Licensed commercial pilot' },
    { t: 'Fully insured', s: 'Commercial liability cover' }
  ],
  reach: 'Based in Charlotte, NC. Multiple teams of pilots are available, so large or multi-location shoots can run in more than one state at once.',
  proof: ['FAA Part 107 licensed', 'Fully insured', '3+ years professional filming', 'Charlotte, NC · all 50 states'],
  includes: ['Licensed, insured pilot', 'Graded 4K master', 'Cutdowns in 16:9 and 9:16', 'Music licensing guidance', 'Two rounds of revisions'],
  ways: [
    { n:'01', t:'Single shoot',     d:'One location, one film. The simplest way to try aerial or FPV for a launch, a listing or an event.', best:'Best for: first projects', svc:'fpv' },
    { n:'02', t:'Property package', d:'Photos, a cinematic film and social cuts for each listing, one package per listing or in volume.', best:'Best for: agents and developers', svc:'real-estate' },
    { n:'03', t:'Monthly content',  d:'A recurring shoot day and a steady run of vertical and landscape edits for your channels.', best:'Best for: brands and creators', svc:'social' },
    { n:'04', t:'Full production',  d:'Concept, crew, flights, edit, grade and sound. One film, from first brief to final delivery.', best:'Best for: campaigns', svc:'commercial' }
  ],

  /* ---- central media registry ---- */
  media: {
    hero:   { file:'fpv-drone-sunset-mountain-flight',      orient:'h', mobile:true, title:'FPV drone flight over mountains at sunset', alt:'Sunset glowing behind layered mountain ridges seen from an FPV drone' },
    canyon: { file:'fpv-drone-canyon-run-red-rock', orient:'h', mobile:true, title:'FPV drone canyon run at golden hour',        alt:'Red rock canyon at golden hour filmed with an FPV drone' },
    wedding:{ file:'cinematic-drone-coastline-golden-hour', stream:'e335a636d56f7401a831853cf6985bec', silent:true, orient:'h', mobile:true, title:'Wedding drone film', alt:'Aerial wedding film shot by drone' },
    where:  { file:'fpv-drone-sunset-mountain-flight', orient:'h', mobile:true, title:'Where we are based and where we work', alt:'Aerial view of the landscape where we film' },   // placeholder: add your 'stream' id here when the video is ready
    btsfly: { file:'aerial-forest-fog-blue-ridge', stream:'3945b3cf934da15c02868be01f66adee', orient:'h', mobile:true, silent:true, title:'Real estate fly-through, behind the scenes', alt:'Behind the scenes of a real estate fly-through' },
    btsbc:  { file:'aerial-forest-fog-blue-ridge', stream:'270c29da50ceb1cd201fea151173ae47', orient:'h', mobile:true, silent:true, title:'Broadcast, behind the scenes', alt:'Behind the scenes of a broadcast shoot' },
    btscom: { file:'aerial-forest-fog-blue-ridge', stream:'40373012ce2895611eaf1297de430454', orient:'h', mobile:true, silent:true, title:'Commercial, behind the scenes', alt:'Behind the scenes of a commercial shoot' },
    svcre:  { file:'aerial-forest-fog-blue-ridge', stream:'ed6481a0d2a3682f4cad279591bb9b1c', orient:'h', mobile:true, silent:true, title:'Real estate fly-through', alt:'Real estate drone fly-through' },
    gnd1:   { file:'aerial-forest-fog-blue-ridge', stream:'ad454c1d21314671f599528e79d7536f', orient:'h', mobile:true, silent:true, title:'Ground video, shot on camera', alt:'Ground video shot on camera' },
    gnd2:   { file:'aerial-forest-fog-blue-ridge', stream:'35f9285062dc1c6aa9fcb5be7deca0c7', orient:'h', mobile:true, silent:true, title:'Ground video, shot on camera', alt:'Ground video shot on camera' },
    jackbts:{ file:'aerial-forest-fog-blue-ridge', stream:'f10f72dd9f748f94f9b6ee1a7af8f81e', orient:'h', mobile:true, silent:true, title:'Jack filming, behind the scenes', alt:'Behind the scenes of Jack filming' },
    btsre:  { file:'aerial-forest-fog-blue-ridge', stream:'fbf2eaaceb0ec89bc91197a5e6183605', orient:'h', mobile:true, silent:true, title:'Real estate shoot, behind the scenes', alt:'Aerial drone shooting on a real estate job' },
    btswed: { file:'event-drone-videography-festival-lights', stream:'b6c739e49c6f626c4d7e42243fc5362b', orient:'h', mobile:true, silent:true, title:'Wedding shoot, behind the scenes', alt:'Behind the scenes on a wedding shoot' },
    production: { file:'aerial-forest-fog-blue-ridge', stream:'0c1a498124be76f7b3d2c776c8828d6a', orient:'h', mobile:true, silent:true, title:'Production', alt:'Production shoot' },
    btsv:   { file:'vertical-fpv-canyon-reel', stream:'31e5d4c259cf339b61572eab4fdd5f40', orient:'v', mobile:true, silent:true, title:'On set, shot vertical', alt:'Behind the scenes with MichaelFPV' },
    how:    { file:'how-we-work-pilot-controller', stream:'63077ea4f54a71479e341d80f3b90218', orient:'v', mobile:true, silent:true, title:'How we work: the pilot at the controls', alt:'Pilot flying an FPV drone with a radio controller in blue light' },   // add 'stream' id here to play the video; until then the still shows
    coast:  { file:'cinematic-drone-coastline-golden-hour', orient:'h', mobile:true, title:'Cinematic drone footage of a coastline',    alt:'Aerial view of a rocky coastline and ocean at golden hour' },
    city:   { file:'drone-city-skyline-night-flight',       orient:'h', mobile:true, title:'Night drone flight through a city skyline', alt:'City skyline at night with lit windows, filmed by drone' },
    forest: { file:'aerial-forest-fog-blue-ridge',          orient:'h', mobile:true, title:'Aerial footage of foggy forested ridgelines', alt:'Misty forested ridgelines at sunrise in the Blue Ridge Mountains' },
    estate: { file:'real-estate-drone-twilight-estate',     orient:'h', mobile:true, title:'Real estate drone video at twilight',       alt:'Luxury property and skyline at twilight, real estate drone video' },
    event:  { file:'event-drone-videography-festival-lights', orient:'h', mobile:true, title:'Event drone videography at a festival',   alt:'Stage lights and beams at a live music festival, filmed from above' },
    alpine: { file:'aerial-cinematography-alpine-mountains',orient:'h', mobile:true, title:'Aerial cinematography of alpine mountains',  alt:'Snow-covered alpine peaks above the tree line, aerial cinematography' },
    'v-canyon': { twin:'canyon', file:'vertical-fpv-canyon-reel',          orient:'v', mobile:false, title:'Vertical FPV canyon reel',                 alt:'Vertical 9:16 FPV reel through a red rock canyon' },
    'v-city':   { twin:'city', file:'vertical-city-night-reel',          orient:'v', mobile:false, title:'Vertical night city drone reel',           alt:'Vertical 9:16 drone reel of a glowing city at night' },
    'v-coast':  { twin:'coast', file:'vertical-coastline-reel',           orient:'v', mobile:false, title:'Vertical coastline drone reel',            alt:'Vertical 9:16 aerial reel of a coastline at dusk' },
    'v-forest': { twin:'forest', file:'vertical-forest-mist-reel',         orient:'v', mobile:false, title:'Vertical misty forest drone reel',         alt:'Vertical 9:16 aerial reel over misty forest ridges' },
    'v-estate': { twin:'estate', file:'vertical-real-estate-twilight-reel',orient:'v', mobile:false, title:'Vertical real estate twilight reel',       alt:'Vertical 9:16 real estate drone reel at twilight' },
    'v-event':  { twin:'event', file:'vertical-festival-lights-reel',     orient:'v', mobile:false, title:'Vertical festival lights reel',            alt:'Vertical 9:16 event drone reel with stage beams' }
  },

  categories: [
    { key: 'commercial',  label: 'Commercial' },
    { key: 'broadcast',   label: 'Broadcast' },
    { key: 'real-estate', label: 'Real Estate Fly-Through' },
    { key: 'weddings',    label: 'Weddings' },
    
    { key: 'fpv',         label: 'FPV Drone' },
    { key: 'events',      label: 'Events' },
    { key: 'cinematic',   label: 'Cinematic' },
    { key: 'aerial',      label: 'Aerial Videography' }
  ],

  /* ---- Portfolio projects. `embed` (optional): a YouTube/Vimeo embed URL
         to show instead of the local video on the project page. ---- */
  projects: [
    { slug:'canyon-run', title:'Canyon Run', cat:'fpv', location:'Red Rock Canyon, NV', year:2026, clip:'canyon', shape:'wide', featured:true,
      blurb:'One continuous FPV line through a slot canyon at golden hour.',
      description:'A single unbroken flight threading a desert canyon — 90 seconds, no cuts, no stabilization tricks. Built to open a brand film for an outdoor apparel launch.',
      details:{ Client:'Outdoor apparel brand', Duration:'1:30', Aircraft:'5" FPV freestyle quad', Camera:'Cinewhoop-class 4K action cam', Delivery:'4K ProRes + social cutdowns', Crew:'Pilot, spotter, producer' } },
    { slug:'harbor-lights', title:'Harbor Lights', cat:'cinematic', location:'Big Sur, CA', year:2026, clip:'coast', shape:'tall', featured:true,
      blurb:'Dusk over the Pacific, shot in one golden-hour window.',
      description:'A slow, patient study of coastline light. Planned around tide tables and a ten-minute sun window, graded for a muted teal-and-amber palette.',
      details:{ Client:'Tourism board', Duration:'2:10', Aircraft:'Cinema drone, 1" sensor', Camera:'4K 10-bit D-Log', Delivery:'4K master + 9:16 cut', Crew:'Pilot, camera op' } },
    { slug:'midnight-grid', title:'Midnight Grid', cat:'commercial', location:'Charlotte, NC', year:2025, clip:'city', shape:'wide', featured:true,
      blurb:'A skyline after dark, for a real-estate developer.',
      description:'Night flights between towers for a mixed-use development reveal — lit windows, moving traffic, and one long reveal ending on the client’s building.',
      details:{ Client:'Real-estate developer', Duration:'1:05', Aircraft:'Low-light cinewhoop + cinema drone', Camera:'4K, ISO 3200 clean', Delivery:'4K + web loop', Crew:'Pilot, VO, producer' } },
    { slug:'the-hollow', title:'The Hollow', cat:'cinematic', location:'Blue Ridge, NC', year:2025, clip:'forest', shape:'square',
      blurb:'Fog, ridgelines, and one very quiet morning.',
      description:'A personal film shot over three mornings in the Blue Ridge. Minimal movement, maximum atmosphere.',
      details:{ Client:'Personal project', Duration:'3:20', Aircraft:'Cinema drone', Camera:'4K 10-bit', Delivery:'4K master', Crew:'Pilot' } },
    { slug:'hillcrest-residence', title:'Hillcrest Residence', cat:'real-estate', location:'Lake Norman, NC', year:2026, clip:'estate', shape:'tall', featured:true,
      blurb:'Twilight flythrough of a lakefront estate.',
      description:'A $6M listing deserves more than a lap around the roof. Exterior orbit, interior-to-exterior FPV reveal, and a twilight hero shot that sold the lifestyle.',
      details:{ Client:'Luxury brokerage', Duration:'1:45', Aircraft:'FPV + cinema drone', Camera:'4K HDR', Delivery:'4K + MLS cut + 30s social', Crew:'Pilot, agent liaison' } },
    { slug:'afterglow-festival', title:'Afterglow Festival', cat:'events', location:'Austin, TX', year:2025, clip:'event', shape:'wide',
      blurb:'Main-stage energy, shot from inside the crowd and above it.',
      description:'Two nights, three drones, one 3-minute sizzle. Safe, permitted flights over a 12,000-person festival with live-cut turnaround.',
      details:{ Client:'Festival promoter', Duration:'3:00', Aircraft:'Two FPV + one cinema drone', Camera:'4K 60p', Delivery:'Same-night teaser, 5-day final', Crew:'3 pilots, DIT, editor' } },
    { slug:'summit-line', title:'Summit Line', cat:'aerial', location:'Rocky Mountains, CO', year:2025, clip:'alpine', shape:'wide',
      blurb:'High-altitude aerials above the tree line.',
      description:'Altitude changes everything — wind, battery, light. A week of scouting for a handful of perfect minutes above 12,000 ft.',
      details:{ Client:'Outdoor media', Duration:'2:40', Aircraft:'Cinema drone', Camera:'4K 10-bit D-Log', Delivery:'4K master', Crew:'Pilot, guide' } },
    { slug:'tower-dive', title:'Tower Dive', cat:'fpv', location:'Downtown Atlanta, GA', year:2026, clip:'city', shape:'tall',
      blurb:'A top-to-bottom dive along a 50-story façade.',
      description:'Permitted, rehearsed, and flown in a single take — a vertical FPV dive that became the centerpiece of a hotel campaign.',
      details:{ Client:'Hospitality group', Duration:'0:45', Aircraft:'5" FPV', Camera:'4K action cam', Delivery:'4K + vertical', Crew:'Pilot, safety lead' } },
    { slug:'ridge-estate', title:'Ridge Estate', cat:'real-estate', location:'Asheville, NC', year:2025, clip:'hero', shape:'square',
      blurb:'Mountain-view property film built around the sunset.',
      description:'A property film that leads with the view — slow aerial reveals, a gliding approach, and an interior FPV pass timed to the golden hour.',
      details:{ Client:'Boutique agency', Duration:'1:30', Aircraft:'Cinema drone + FPV', Camera:'4K HDR', Delivery:'4K + reels', Crew:'Pilot, stylist' } },
    { slug:'launch-night', title:'Launch Night', cat:'commercial', location:'Nashville, TN', year:2026, clip:'event', shape:'tall',
      blurb:'Product launch coverage with indoor FPV.',
      description:'A tight indoor FPV sequence weaving through a product launch, delivered the same night for social.',
      details:{ Client:'Consumer tech', Duration:'0:60', Aircraft:'Indoor-safe cinewhoop', Camera:'4K 60p', Delivery:'Same-night 9:16 + 16:9', Crew:'Pilot, producer' } },
    { slug:'dune-chase', title:'Dune Chase', cat:'fpv', location:'Mojave, CA', year:2026, clip:'canyon', shape:'square',
      blurb:'FPV chase cam on a vintage 4x4.',
      description:'High-speed tracking of a vehicle across dunes — proximity flying, dirt-level passes and a long rising reveal.',
      details:{ Client:'Automotive creator', Duration:'1:15', Aircraft:'5" FPV + 7" long-range', Camera:'4K action cam', Delivery:'4K + shorts', Crew:'Pilot, driver, spotter' } },
    { slug:'tidewater', title:'Tidewater', cat:'aerial', location:'Outer Banks, NC', year:2025, clip:'coast', shape:'wide',
      blurb:'Coastal aerials for a resort brand refresh.',
      description:'Sun, surf, and a lot of patient waiting. Shot across four days to catch every kind of light the coast has to offer.',
      details:{ Client:'Resort group', Duration:'1:50', Aircraft:'Cinema drone', Camera:'4K 10-bit', Delivery:'4K + stills', Crew:'Pilot, camera op' } },
    { slug:'live-feature-broadcast', title:'Live Feature', cat:'broadcast', location:'Charlotte, NC', year:2026, clip:'city', shape:'wide', featured:true,
      blurb:'Broadcast-ready aerials for a regional news feature.',
      description:'Clean, stable, broadcast-spec aerials delivered to the newsroom on a tight deadline, with the shots framed for a graphics-safe lower third.',
      details:{ Client:'Regional broadcaster', Duration:'0:45', Aircraft:'Cinema drone', Camera:'4K, broadcast-safe colour', Delivery:'ProRes + live-ready clips', Crew:'Pilot, camera op' } },
    { slug:'forever-golden-hour', title:'Forever, Golden Hour', cat:'weddings', location:'Charleston, SC', year:2026, clip:'wedding', shape:'tall', featured:true,
      blurb:'A coastal wedding, filmed from above and from the aisle.',
      description:'Discreet, quiet flights that capture the venue and the day without interrupting it. Sweeping reveals, the ceremony from above and a sunset finish.',
      details:{ Client:'Private couple', Duration:'3:00', Aircraft:'Sub-250 g cinewhoop + cinema drone', Camera:'4K 10-bit', Delivery:'Highlight film + raw selects', Crew:'Pilot, second shooter' } },
    { slug:'brand-set-production', title:'Brand Set', cat:'production', location:'Atlanta, GA', year:2026, clip:'event', shape:'wide', featured:true,
      blurb:'A full production day with a crew, from storyboard to grade.',
      description:'Concept, crew, aerial and ground coverage, edit and grade as one coordinated production, with pilots on set alongside the camera department.',
      details:{ Client:'National brand', Duration:'1:30', Aircraft:'FPV + cinema drone', Camera:'4K cinema cameras', Delivery:'Hero film + social cuts', Crew:'Pilot team, DP, producer' } },
    /* ---- vertical (9:16) social-first projects ---- */
    { slug:'city-sprint-reel', title:'City Sprint', cat:'fpv', format:'vertical', location:'Atlanta, GA', year:2026, clip:'v-city', featured:true,
      blurb:'A 20-second vertical FPV sprint through downtown streets.',
      description:'Shot natively in 9:16 — not cropped from a landscape master. Close-proximity FPV lines through downtown built for Reels, Shorts and TikTok.',
      details:{ Client:'Hospitality group', Duration:'0:20', Aircraft:'Cinewhoop', Camera:'4K, native 9:16', Delivery:'9:16 master + captions', Crew:'Pilot, producer' } },
    { slug:'coastline-reel', title:'Coastline', cat:'aerial', format:'vertical', location:'Outer Banks, NC', year:2026, clip:'v-coast',
      blurb:'Vertical aerial reveal for a resort brand.',
      description:'A rising vertical reveal from the waterline to the horizon — framed for the phone from the first take.',
      details:{ Client:'Resort group', Duration:'0:15', Aircraft:'Cinema drone', Camera:'4K, native 9:16', Delivery:'9:16 master', Crew:'Pilot' } },
    { slug:'open-house-reel', title:'Open House', cat:'real-estate', format:'vertical', location:'Lake Norman, NC', year:2026, clip:'v-estate',
      blurb:'A listing teaser designed for the feed.',
      description:'Fast, vertical property teasers that drive inquiries — exterior reveal, FPV pass and a twilight finish in under 30 seconds.',
      details:{ Client:'Luxury brokerage', Duration:'0:28', Aircraft:'FPV + cinema drone', Camera:'4K, native 9:16', Delivery:'9:16 + MLS cut', Crew:'Pilot, agent liaison' } },
    { slug:'festival-recap-reel', title:'Festival Recap', cat:'events', format:'vertical', location:'Austin, TX', year:2025, clip:'v-event',
      blurb:'Same-night vertical recap of a 12,000-person festival.',
      description:'Delivered before the crowd left the parking lot — a punchy vertical recap cut on site.',
      details:{ Client:'Festival promoter', Duration:'0:30', Aircraft:'FPV', Camera:'4K 60p, native 9:16', Delivery:'Same-night 9:16', Crew:'Pilot, editor' } },
    { slug:'misty-trail-reel', title:'Misty Trail', cat:'cinematic', format:'vertical', location:'Blue Ridge, NC', year:2025, clip:'v-forest',
      blurb:'Quiet vertical cinematography above the fog line.',
      description:'A slow vertical study of fog and ridgelines — proof that vertical can be cinematic, not just fast.',
      details:{ Client:'Outdoor media', Duration:'0:40', Aircraft:'Cinema drone', Camera:'4K 10-bit, native 9:16', Delivery:'9:16 master', Crew:'Pilot' } },
    { slug:'canyon-shorts', title:'Canyon Shorts', cat:'commercial', format:'vertical', location:'Red Rock Canyon, NV', year:2026, clip:'v-canyon',
      blurb:'Vertical cutdowns for an apparel launch.',
      description:'A set of vertical cutdowns from the Canyon Run shoot, framed individually for social rather than cropped.',
      details:{ Client:'Outdoor apparel brand', Duration:'0:15 ×6', Aircraft:'5" FPV', Camera:'4K, native 9:16', Delivery:'6 × 9:16 cutdowns', Crew:'Pilot, spotter' } }
  ],

  /* ---- FAQ (also output as FAQPage schema) ---- */
  faq: [
    ['What is FPV drone videography?','FPV (first-person view) drones are flown with goggles, so the pilot sees what the camera sees. That lets us slip through tight gaps, follow fast subjects and travel along buildings, with camera moves a regular aerial drone just cannot make.'],
    ['What is Part 107?','It is the FAA licence you need to fly a drone for work in the US. Our pilots hold it, which means every shoot is legal, planned around airspace and fully insured.'],
    ['Where are you available?','MichaelFPV is based in Charlotte, NC, and teams of pilots are available in all 50 states. Tell us the location and we will confirm availability and logistics.'],
    ['How long does a shoot take?','Most shoots are done in a day. Real estate and social projects are usually delivered in 48 to 72 hours, bigger productions are scheduled per project, and same-night teasers are possible for events.'],
    ['How much does it cost?','Every project is different, so there is no price list. Tell us what you need and we will send you a quote.'],
    ['Do you shoot vertical video?','Yes. We shoot native 9:16 and frame it on set for the phone, rather than cropping a landscape master.'],
    ['Can you cover several locations at once?','Yes. Multiple teams of pilots are available, so shoots in different cities or states can run on the same day with one point of contact and a consistent look.']
  ],
  faqHome: [0, 1, 2, 3, 4, 5],

  /* ---- Services ---- */
  services: [
    { slug:'fpv', n:'01', title:'Ground Video and Photos', clip:'canyon', short:'The story on the ground, in video and stills.',
      desc:'A second shooter on the ground for the parts a drone cannot reach: interviews, details, people, products and the moments in between. We shoot video and photos together with the aerials so everything matches in look and delivery.',
      receive:['Ground video and photos, shot together with the aerials','Edited and color graded to match','Edited photo set, ready to publish','Cutdowns in 16:9 and 9:16'] },
    { slug:'aerial', n:'02', title:'Cinematic Aerial Videography', clip:'alpine', short:'Slow, wide and deliberate.',
      desc:'Large-sensor cinema drones for reveals, orbits and push-ins. Each shoot is planned around light and weather, then graded to sit with your brand.',
      receive:['Shoot day planned around light and weather','4K 10-bit footage, graded','Optional licensed music and sound','Every format you need'] },
    { slug:'real-estate', n:'03', title:'Real Estate Fly-Through', clip:'svcre', short:'Show the lifestyle, not just the lot.',
      desc:'Exterior orbits, twilight hero shots and interior-to-exterior FPV reveals. Delivered fast, in the cuts agents actually use.',
      receive:['Aerial photos and a property film','Twilight and golden-hour options','MLS-ready and social cuts','Typical turnaround of 48 to 72 hours'] },
    { slug:'commercial', n:'04', title:'Commercial and Broadcast', clip:'btsbc', short:'Brand films and newsroom-ready aerials.',
      desc:'Concept, shoot and post for brands that want more than footage, and stable, clean, broadcast-spec aerials for news, sport and live programming. We bring in a crew when the idea needs one, keep a single creative thread from brief to delivery and hand over the formats your desk expects.',
      receive:['Concept, shot list and storyboard','Broadcast-safe colour and framing, ProRes masters','Fast-turnaround delivery to your desk','Edit, grade, sound, graphics and usage licensing','Pilot teams for multi-location coverage'] },
    { slug:'weddings', n:'06', title:'Weddings', clip:'wedding', short:'The day from above, without the fuss.',
      desc:'Quiet, compact aircraft that capture the venue, the ceremony and the golden hour without interrupting a single moment.',
      receive:['Venue scout and flight plan','Sub-250 g aircraft for close, quiet coverage','Highlight film and raw selects','Second pilot available for larger days'] },
    { slug:'events', n:'07', title:'Event Videography', clip:'event', short:'The scale of the room, from above.',
      desc:'Festivals, launches, weddings and sport. Permitted, safe flights over and around crowds, with same-night teasers when the moment cannot wait.',
      receive:['Licensed pilots on event day','Same-night teaser on request','Highlight film within days','Selects on request'] },
    { slug:'social', n:'08', title:'Social Content', clip:'forest', vertical:['v-city'], short:'Vertical video that earns the scroll.',
      desc:'Monthly shoot-and-edit packages built for Reels, Shorts and TikTok. One look, one cadence, nothing for you to manage.',
      receive:['Monthly shoot and edit','Native 9:16 framing','Hooks, captions and format-aware edits','Content calendar support'] },
    { slug:'custom', n:'09', title:'Production', clip:'production', short:'Full productions, start to finish.',
      desc:'Music videos, film sequences, product reveals and one-take stunts. Pilot teams, camera crew and post under one roof, with a single point of contact from first brief to final grade.',
      receive:['Creative and technical planning','Custom rigs when needed','Permits, insurance and safety handled','Full post-production'] }
  ],

  /* ---- BTS ---- */
  bts: {
    clips: [
      { title:'Real estate fly-through', tag:'Real estate', clip:'btsfly', caption:'Behind the scenes of a real estate fly-through. We walk the property first and plan one continuous path, from the street, through the front door, room to room and out the back, so the whole home feels like a single smooth move. The pilot flies it by hand in goggles while a spotter watches the aircraft and everyone around it. We usually fly several passes, then pick the cleanest one for the edit.' },
      { title:'Broadcast', tag:'Broadcast', clip:'btsbc', caption:'Behind the scenes of a broadcast shoot. Broadcast work is about speed and reliability: we arrive with batteries charged and the shot list agreed, get the aircraft in the air quickly and deliver clean, stable footage that a newsroom or production team can cut straight into a story. Safety briefings, airspace checks and clear communication with the crew happen before the first flight.' },
      { title:'Commercial', tag:'Commercial', clip:'btscom', caption:'Behind the scenes of a commercial shoot flown on a DJI. For brand and business films we plan every shot around the story the client wants to tell: the product, the location and the message. We fly smooth, stable aerials to establish the scene, then switch aircraft when the shot needs more energy, so one day on site covers both the big picture and the details.' },
      { title:'Real estate, aerial shooting', tag:'Real estate', clip:'btsre', caption:'Aerial drone shooting on a real estate job. Exterior shots show the property, the lot and the neighborhood from the angles buyers care about, taken at the best time of day for the light. We check the airspace, the wind and the surroundings before takeoff, then fly a set of planned moves so the footage cuts together cleanly with the interior fly-through.' },
      { title:'Ground video and photos', tag:'Ground', clip:'jackbts', caption:'Behind the scenes of Jack filming on the ground. While the pilots fly, Jack shoots the video and photos that a drone cannot: the people, the details and the moments in between. He works alongside the aerial team so everything matches in look and delivery.' },
      { title:'Weddings', tag:'Weddings', clip:'btswed', caption:'How we film a wedding day from the air, quietly. We use small, quiet aircraft, keep a respectful distance from guests and fly only at moments that suit the day, such as the venue reveal, the ceremony setting and golden hour. We agree the plan with the couple and the venue beforehand so nothing gets in the way of the day itself.' }
    ],
    chapters: [
      { n:'01', t:'Scout', d:'Walk the location. Map the light, wind, obstacles and the line.' },
      { n:'02', t:'Plan', d:'Shot list, safety brief, permits, insurance, and weather windows.' },
      { n:'03', t:'Fly', d:'Rehearse, then roll. Pilot, spotter and camera op working as one.' },
      { n:'04', t:'Grade', d:'Edit, color, sound — where raw footage becomes a film.' },
      { n:'05', t:'Deliver', d:'Every format you need, organized and ready to publish.' }
    ],
    /* Fleet, smallest to largest. Specs are approximate: edit to match what you actually fly. */
    /* Five aircraft. Picture: assets/img/drones/<img>.webp (transparent PNG-style cut-out, shown on the orange panel). */
    fleet: [
      { n:'01', name:'2.5" Gimbal Drone', cls:'Broadcast', img:'broadcast', tag:'Steady, clean and fast to deploy',
        d:'Our broadcast aircraft. A ducted 2.5-inch quad with a stabilised gimbal camera, built for clean, steady pictures close to people and subjects. It is quick to set up and safe to fly where a bigger aircraft cannot go.',
        use:['Broadcast','Gimbal camera','Close to subjects'] },
      { n:'02', name:'5" FPV', cls:'Chases · Commercial', img:'chase', tag:'The one for speed',
        d:'The workhorse for chase shots and commercial work. Fast, agile and powerful, it follows cars, bikes and people, dives down buildings and keeps up with anything moving.',
        use:['Chase shots','Commercial','Fast action'] },
      { n:'03', name:'2" FPV Cinewhoop', cls:'Fly-throughs', img:'flythru', tag:'Built to go through the door',
        d:'A small, ducted 2-inch cinewhoop that flies through doorways, hallways and tight spaces like it lives there. It is the aircraft behind our real estate and interior fly-throughs.',
        use:['Fly-throughs','Real estate','Interiors'] },
      { n:'04', name:'DJI Mini 5 Pro', cls:'Smooth aerial', img:'mini', tag:'1-inch sensor, under 250 g',
        d:'For calm, smooth aerial shots. Its 1-inch sensor gives a clean, detailed image, and it is light enough to fly in places where larger aircraft are harder to get approved. Ideal for establishing shots and wide reveals.',
        use:['Smooth aerials','Establishing shots','Wide reveals'] },
      { n:'05', name:'2.5" Cinewhoop', cls:'Close, smooth moves', img:'cinewhoop', tag:'Ducted, protected, steady',
        d:'A ducted 2.5-inch cinewhoop with full prop guards. Slow, floating moves around buildings, vehicles and crowds, with the guards keeping people and the aircraft protected.',
        use:['Close moves','Around people','Events'] }
    ],
    kitPics: [
      { img:'goggles', name:'DJI goggles', cls:'Goggles', d:'Low-latency HD video straight from the aircraft, so we see the shot the way the camera does.' },
      { img:'radio', name:'ELRS FPV radio', cls:'Radio', d:'Our controller. Set up per aircraft, with failsafes checked before every flight.' },
      { img:'gopro', name:'GoPro HERO13 Black', cls:'Camera', d:'4K at 120 fps, vertical or horizontal. Available for next-day shoots when you need something fast.' },
      { img:'gopro13', name:'GoPro HERO13 Black, front view', cls:'Camera', d:'The same HERO13 Black with its front screen, used for quick setups, mounts and second angles.' },
      { img:'fx3', name:'Sony FX3', cls:'Cinema camera', d:'Our cinema camera for ground video and photos, when the shoot needs a full-frame cinema image.' },
      { img:'lens2470', name:'24-70 lens', cls:'Lens', d:'Our everyday zoom for ground video and photos: wide enough for the room, tight enough for the details.' },
      { img:'lens70200', name:'70-200 lens', cls:'Lens', d:'A long zoom for the ceremony, speeches and portraits, so we stay back and never get in the way.' },
      { img:'gimbal', name:'DJI RS 4 Pro gimbal', cls:'Gimbal', d:'A professional stabiliser for smooth, cinematic ground video, walking shots and weddings.' },
      { img:'naked', name:'Naked GoPro 13 Black', cls:'Camera', d:'A stripped-down, lightweight GoPro 13 for our smaller FPV aircraft, where every gram counts.' },
      { img:'battery', name:'Professional batteries', cls:'Power', d:'We use professional, high-quality batteries that specialise in powering any drone we fly, rotated, logged and stored safely.' }
    ],
    kit: [
      ['GoPro HERO13 Black','4K at 120 fps, vertical or horizontal. Available for next-day shoots when you need something fast.'],
      ['Digital HD goggles','Low-latency feed, so we see the shot the way the camera does.'],
      ['Radio controller','Set up per aircraft, with failsafes checked before every flight.'],
      ['ND filter kit','Keeps motion looking like film in any light.'],
      ['Field monitor','Exposure and focus checked on location, not later.'],
      ['Batteries and charging','Rotated, logged and stored safely.'],
      ['Spotter kit','Radios, hi-vis and a second set of eyes on every flight.']
    ],
    day: [
      ['05:30','Wake up, load vehicles, check weather & wind.'],
      ['06:15','Site arrival. Safety briefing and airspace check.'],
      ['07:00','Test flights, camera settings and exposure checks.'],
      ['07:40','Golden hour — main shots.'],
      ['10:00','Coverage, B-roll and alternate angles.'],
      ['13:00','Data backup, battery rotation, quick review.'],
      ['19:10','Blue hour finale.'],
      ['21:00','Ingest, back up twice, start the edit.']
    ]
  }
};
/* Showing six services for now. The rest stay in SITE.servicesMore; move them back into SITE.services to re-enable. */
(function (S) {
  var keep = ['commercial', 'real-estate', 'weddings', 'fpv'];
  S.servicesMore = S.services.filter(function (s) { return keep.indexOf(s.slug) < 0; });
  S.services = keep.map(function (k) { return S.services.filter(function (s) { return s.slug === k; })[0]; })
    .map(function (s, i) { s.n = '0' + (i + 1); return s; });
})(window.SITE);

/* every film without its own stream plays one of the three delivered streams, looping */
(function () {
  var S = window.SITE, ids = ['632f4b93d0f44f20961b22fc8104f67e']   /* the wedding film (e335…) is for weddings only, 0c1a… for production only */, i = 0;
  Object.keys(S.media).forEach(function (k) { var m = S.media[k]; if (m.stream || k === 'how' || k === 'where' || k === 'canyon' || k === 'coast') return; m.stream = ids[i++ % ids.length]; });
})();

/* portfolio shows five categories, in this order */
(function () {
  var S = window.SITE, keep = ['commercial', 'real-estate', 'weddings', 'production', 'fpv'];
  S.categoriesAll = S.categories;
  S.categories = keep.map(function (k) { return S.categories.filter(function (c) { return c.key === k; })[0]; }).filter(Boolean);
})();
