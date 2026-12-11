export const COMPANY = "FlowPoint Drainage";
export const TAGLINE = "Blocked drain? Fixed today.";
export const PHONE_DISPLAY = "0000 000 0000";
export const PHONE_HREF = "tel:00000000000";

export const NAV = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#team", label: "The team" },
  { href: "#areas", label: "Areas" },
  { href: "#reviews", label: "Reviews" },
];

export const SERVICES = [
  { title: "CCTV drain surveys", price: "from £XX", copy: "A preliminary survey. The camera goes down the pipe and you see what is really going on." },
  { title: "Drainage plans and reports", price: "from £XX", copy: "Written up with defect codes, footage and a plan of the run. Useful for insurers, buyers and landlords." },
  { title: "Sonde and trace", price: "from £XX", copy: "A transmitter on the camera lets us find where the pipe runs and how deep it is, without digging." },
  { title: "Jetting", price: "from £XX", copy: "A jet of water strips grease, scale and silt off the pipe wall. Good for the stubborn stuff." },
  { title: "Manhole repairs", price: "£XX to £XX", copy: "Cracked benching, broken covers and failed frames. Repaired so the chamber does its job again." },
  { title: "Damp and drainage investigations", price: "from £XX", copy: "Damp that will not go away is often a drain problem. We look at the drains and tell you if that is the cause." },
];

export const STEPS = [
  { title: "You ring us", copy: "Tell us what is happening and your postcode. We will say whether a survey, an unblock or a quick look makes sense.", note: "or fill in the sheet below." },
  { title: "We come out", copy: "The camera goes down the drain and finds the cause. You can see the footage on the screen as it goes.", note: "" },
  { title: "Price, then work", copy: "If something needs fixing, you get the price before any work starts. No guessing.", note: "price before spanners" },
  { title: "Report and plan", copy: "Findings written up with defect codes and footage. A drainage plan too, where it helps.", note: "" },
];

export const TOWNS = [
  { name: "Your town", pc: "Zone 1", lat: 51.337, lon: -0.113, hq: true },
  { name: "Northside", pc: "Zone 2", lat: 51.323, lon: -0.095 },
  { name: "Eastgate", pc: "Zone 3", lat: 51.362, lon: -0.099 },
  { name: "Southfield", pc: "Zone 2", lat: 51.349, lon: -0.103 },
  { name: "Westbrook", pc: "Zone 4", lat: 51.32, lon: -0.138 },
  { name: "Riverside", pc: "Zone 5", lat: 51.357, lon: -0.15 },
  { name: "Hillcrest", pc: "Zone 3", lat: 51.346, lon: -0.075 },
  { name: "Lakeview", pc: "Zone 6", lat: 51.317, lon: -0.057 },
  { name: "Parkside", pc: "Zone 1", lat: 51.331, lon: -0.098 },
  { name: "Marshfield", pc: "Zone 6", lat: 51.281, lon: -0.079 },
];

// Demo rule: district numbers 1 to 9 count as covered. Anything else is "outside".
export const POSTCODE_AREAS: { match: RegExp; place: string }[] = [
  { match: /^[A-Z]{1,2}[1-3]$/, place: "Your town" },
  { match: /^[A-Z]{1,2}[4-6]$/, place: "Northside" },
  { match: /^[A-Z]{1,2}[7-9]$/, place: "Southfield" },
];

export const DRAIN_PARTS = [
  {
    id: "gully", name: "Gully", x: 101, y: 326,
    what: "The grated pot outside, by the wall. It takes water from your kitchen sink, washing machine and rain pipes.",
    wrong: "Grease, leaves and silt build up. It smells, then it overflows. Dry traps let drain smells back up too.",
    fix: "We jet it, pull out the muck, clean the trap and check the grating is not cracked.",
    note: "Pour fat down here and I will find you.",
  },
  {
    id: "stack", name: "Soil stack", x: 470, y: 140,
    what: "The big vertical pipe that carries toilet and bathroom waste down to the drain. It vents out through the roof.",
    wrong: "Wipes jam it. Old cast iron cracks. Gurgling toilets mean the vent or the stack is not clear.",
    fix: "We rod or jet it from the top or bottom, CCTV the run, repair joints, or replace the section.",
    note: "Gurgling is a cry for help.",
  },
  {
    id: "rodding", name: "Rodding eye", x: 585, y: 326,
    what: "A capped pipe that comes up to ground level. It lets us push rods or a jetting hose in without digging.",
    wrong: "Seized caps. Or nobody knows where it is because it was paved over in 1998.",
    fix: "We find it, free the cap and jet through. If your drain has none, we can fit one.",
    note: "Know where yours is. Saves a fortune.",
  },
  {
    id: "chamber", name: "Inspection chamber", x: 660, y: 326,
    what: "A box in the ground where the drain changes direction. Lift the cover and you can see the water flowing.",
    wrong: "Full and not moving means the blockage is further down. Empty means it is upstream. Covers crack and benching breaks up.",
    fix: "We use it to work out where the blockage is, then jet or rod from there. We repair the benching if it has gone.",
    note: "Always lift the lid. Tells us everything.",
  },
  {
    id: "clay", name: "Victorian clay pipe", x: 745, y: 411,
    what: "Short lengths of clay pipe, about 600mm each, joined with mortar or putty. Lots of houses built before the 1950s still have them.",
    wrong: "Roots get in at the joints (we call that RFJ). Joints slip. Pipes crack and sometimes collapse.",
    fix: "CCTV survey first. Then we cut the roots, patch repair a section, or line the whole run with no dig.",
    note: "Clay is tough. It is the joints that give up.",
  },
  {
    id: "sewer", name: "Sewer connection", x: 846, y: 427,
    what: "Where your drain joins the public sewer under the road. Since 2011 the water company usually owns the part outside your boundary.",
    wrong: "Blockages, collapsed connections, roots and rats. People often pay for a fix that is the water company's job.",
    fix: "We survey it and tell you whose it is. ",
    note: "Not your pipe? We will say so.",
  },
];

export const DEFECTS = [
  { dist: "0.0", code: "MH", text: "Start of survey, inspection chamber 1", grade: "-", kind: "clear" },
  { dist: "3.4", code: "JDL", text: "Joint displaced, large", grade: "3", kind: "displaced" },
  { dist: "7.9", code: "RFJ", text: "Roots, fine, at joint", grade: "3", kind: "roots" },
  { dist: "11.2", code: "DER", text: "Deposits, encrusted, medium", grade: "2", kind: "deposits" },
  { dist: "14.6", code: "FC", text: "Fracture, circumferential", grade: "4", kind: "fracture" },
  { dist: "18.3", code: "MH", text: "Finish, inspection chamber 2", grade: "-", kind: "clear" },
] as const;

export const FINDS = [
  { id: "fatberg", title: "Wet wipes, fat and a hair bobble", caption: "The packet said flushable. The packet was wrong.", where: "Example find", span: "md:col-span-7", rot: -1.5 },
  { id: "car", title: "A toy car", caption: "Red. Soil stack. Someone would like it back.", where: "Example find", span: "md:col-span-5", rot: 2 },
  { id: "tile", title: "One roof tile", caption: "Eighteen inches down a drain. Nobody could explain it. We stopped asking.", where: "Example find", span: "md:col-span-4", rot: 1.2 },
  { id: "fork", title: "A fork", caption: "Cutlery goes down more drains than you would think.", where: "Example find", span: "md:col-span-3", rot: -2.5 },
  { id: "roots", title: "Willow root", caption: "Came in through a joint you could not get a pound coin into. Respect.", where: "Example find", span: "md:col-span-5", rot: 1.6 },
  { id: "sock", title: "A whole sock", caption: "Just the one. Its pair was in the washing machine. We checked.", where: "Example find", span: "md:col-span-12 md:max-w-md md:mx-auto", rot: -1 },
];

export const TEAM = [
  { name: "On site", meta: "CCTV surveys · Your local area", label: "Main kit:", tool: "Push camera and sonde", line: "Footage you can follow, shown as it goes.", variant: 0 },
  { name: "On the tools", meta: "Unblocking · Jetting · Manhole repairs", label: "Main kit:", tool: "Jetting hose", line: "Clears it, then checks it with the camera.", variant: 1 },
  { name: "On the report", meta: "Plans · Reports · Investigations", label: "Main kit:", tool: "Defect codes and a laptop", line: "What was found, where, and what to do about it.", variant: 2 },
];

export const NOTES = [
  { job: "1", style: "hand", rot: -2, text: "Add a real customer review here" },
  { job: "2", style: "type", rot: 1, text: "Add a real customer review here" },
  { job: "3", style: "hand", rot: -1, text: "Add a real customer review here", funny: true },
];

export const PROBLEMS = [
  "Blocked sink or toilet",
  "Blocked or slow main drain",
  "Smell from a drain",
  "Water backing up",
  "CCTV drain survey",
  "Drainage plan or report",
  "Manhole repair",
  "Damp or drainage investigation",
  "Something else",
];

export const FAQS = [
  { q: "How much does it cost?", a: "Prices start from £XX and depend on the job. This is a demo, so every figure is a placeholder. A real firm would give you a fixed price before any work starts." },
  { q: "Which areas do you cover?", a: "Your local area and the towns around it. Use the postcode checker on this page to see if a postcode is covered. Not sure? Just ask." },
  { q: "Do you give a CCTV report?", a: "Yes. A survey comes with a written report, defect codes and the footage. A drainage plan can be added where it helps." },
  { q: "Are you insured?", a: "This is a demo company, so there are no real insurance details here. A real firm would show its policy and give you a copy on request." },
  { q: "Will you dig up my garden?", a: "Not as a first step. The camera and the sonde show what is wrong and where, so any digging is limited to the spot that needs it." },
  { q: "Is it my drain or the water company's?", a: "If it is inside your boundary, it is usually yours. Outside it, it is usually the water company's. The survey shows which, and the report gives you something to send them." },
];
