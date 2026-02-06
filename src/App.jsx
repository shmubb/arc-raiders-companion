import { useState, useMemo, useRef, useEffect, useCallback } from "react";

// ═══════════════════════════════════════════════════════
// COMPLETE DATABASE — ARC Raiders v3.2 (16 Jan 2026)
// ═══════════════════════════════════════════════════════

const ITEMS = [
  // ── SAFE TO SELL OR RECYCLE (38 items) ──
  { name: "Alarm Clock", sell: 1000, rvi: -14, cat: "recycle", rarity: 3 },
  { name: "Broken Guidance System", sell: 2000, rvi: 0, cat: "recycle", rarity: 3 },
  { name: "Broken Handheld Radio", sell: 2000, rvi: -5, cat: "recycle", rarity: 3 },
  { name: "Coolant", sell: 1000, rvi: -25, cat: "recycle", rarity: 3 },
  { name: "Diving Goggles", sell: 640, rvi: -6, cat: "recycle", rarity: 3 },
  { name: "Expired Respirator", sell: 640, rvi: -6, cat: "recycle", rarity: 3 },
  { name: "Headphones", sell: 1000, rvi: -15, cat: "recycle", rarity: 3 },
  { name: "Industrial Charger", sell: 1000, rvi: -12, cat: "recycle", rarity: 3 },
  { name: "Polluted Air Filter", sell: 1000, rvi: -10, cat: "recycle", rarity: 3 },
  { name: "Radio", sell: 1000, rvi: 0, cat: "recycle", rarity: 3 },
  { name: "Radio Relay", sell: 3000, rvi: -33, cat: "recycle", rarity: 3 },
  { name: "Remote Control", sell: 1000, rvi: -8, cat: "recycle", rarity: 3 },
  { name: "Sample Cleaner", sell: 3000, rvi: -11, cat: "recycle", rarity: 3 },
  { name: "Speaker Component", sell: 500, rvi: -46, cat: "recycle", rarity: 5 },
  { name: "Thermostat", sell: 1000, rvi: -15, cat: "recycle", rarity: 3 },
  { name: "Unusable Weapon", sell: 2000, rvi: -2.5, cat: "recycle", rarity: 3 },
  { name: "Barricade Kit", sell: 640, rvi: -25, cat: "recycle", rarity: 3 },
  { name: "Burned ARC Circuitry", sell: 640, rvi: -25, cat: "recycle", rarity: 3 },
  { name: "Camera Lens", sell: 640, rvi: -25, cat: "recycle", rarity: 5 },
  { name: "Crumpled Plastic Bottle", sell: 270, rvi: -11, cat: "recycle", rarity: 3 },
  { name: "Damaged Arc Powercell", sell: 293, rvi: -32, cat: "recycle", rarity: 5 },
  { name: "Deflated Football", sell: 1000, rvi: -10, cat: "recycle", rarity: 3 },
  { name: "Degraded ARC Rubber", sell: 640, rvi: -14, cat: "recycle", rarity: 3 },
  { name: "Dried-Out ARC Resin", sell: 640, rvi: -16, cat: "recycle", rarity: 3 },
  { name: "Flame Spray", sell: 2000, rvi: -50, cat: "recycle", rarity: 1 },
  { name: "Household Cleaner", sell: 640, rvi: -14, cat: "recycle", rarity: 5 },
  { name: "Number Plate", sell: 270, rvi: 181, cat: "recycle", rarity: 3 },
  { name: "Ruined Baton", sell: 640, rvi: -6, cat: "recycle", rarity: 3 },
  { name: "Ruined Handcuffs", sell: 640, rvi: -25, cat: "recycle", rarity: 3 },
  { name: "Rusty ARC Steel", sell: 640, rvi: -25, cat: "recycle", rarity: 3 },
  { name: "Rusted Bolts", sell: 640, rvi: -6, cat: "recycle", rarity: 3 },
  { name: "Spotter Relay", sell: 2000, rvi: -26, cat: "recycle", rarity: 3 },

  // ── EXPEDITION PROJECT 1 (variant 1) ──
  { name: "Metal Parts", sell: 75, rvi: -25, cat: "expedition", phase: 1, qty: 150, rarity: 15, stackSize: 50 },
  { name: "Rubber Parts", sell: 50, rvi: -25, cat: "expedition", phase: 1, qty: 200, rarity: 15, stackSize: 50 },
  { name: "Durable Cloth", sell: 640, rvi: -53, cat: "expedition", phase: 1, qty: 35, rarity: 10 },
  { name: "Wires", sell: 200, rvi: -50, cat: "expedition", phase: 2, qty: 30, rarity: 15 },
  { name: "Light Bulb", sell: 2000, rvi: -25, cat: "expedition", phase: 2, qty: 5, rarity: 3 },
  { name: "Battery", sell: 250, rvi: -40, cat: "expedition", phase: 2, qty: 30, rarity: 15 },
  { name: "Humidifier", sell: 1000, rvi: 0, cat: "expedition", phase: 3, qty: 5, rarity: 3 },
  { name: "Advanced Electrical Components", sell: 1750, rvi: -52, cat: "expedition", phase: 3, qty: 5, rarity: 5 },
  { name: "Arc Alloy", sell: 200, rvi: -25, cat: "expedition", phase: 1, qty: 80, rarity: 15 },
  { name: "Steel Spring", sell: 300, rvi: -25, cat: "expedition", phase: 1, qty: 15, rarity: 15 },
  { name: "Electrical Components", sell: 640, rvi: -48, cat: "expedition", phase: 2, qty: 30, rarity: 10 },
  { name: "Cooling Fan", sell: 2000, rvi: -18, cat: "expedition", phase: 2, qty: 5, rarity: 3 },
  { name: "Sensors", sell: 500, rvi: -45, cat: "expedition", phase: 3, qty: 20, rarity: 3 },
  { name: "Exodus Modules", sell: 2750, rvi: -42, cat: "expedition", phase: 3, qty: 1, rarity: 3 },
  { name: "Magnetic Accelerator", sell: 6000, rvi: -50, cat: "expedition", phase: 4, qty: 3, rarity: 3 },
  { name: "Leaper Pulse Unit", sell: 5000, rvi: -18, cat: "expedition", phase: 5, qty: 3, rarity: 3 },

  // ── EXPEDITION PROJECT 1 (variant 2 - different items) ──
  { name: "Cooling Coil", sell: 1000, rvi: -10, cat: "expedition_v2", phase: 2, qty: 4, rarity: 3 },
  { name: "Shredder Gyro", sell: 3000, rvi: -16, cat: "expedition_v2", phase: 3, qty: 10, rarity: 3 },
  { name: "Frequency Modulation Box", sell: 3000, rvi: -25, cat: "expedition_v2", phase: 3, qty: 5, rarity: 3 },
  { name: "Ion Sputter", sell: 6000, rvi: -21, cat: "expedition_v2", phase: 4, qty: 3, rarity: 3 },

  // ── KEEP FOR QUESTS (20 items) ──
  { name: "Magnetron", sell: 6000, rvi: -3, cat: "quest", qty: 1, rarity: 3 },
  { name: "Power Rod", sell: 5500, rvi: -50, cat: "quest", qty: 1, rarity: 3 },
  { name: "Rocketeer Driver", sell: 5000, rvi: -18, cat: "quest", qty: 1, rarity: 3 },
  { name: "Leaper Pulse Unit", sell: 5000, rvi: -18, cat: "quest", qty: 1, rarity: 3 },
  { name: "Hornet Driver", sell: 2000, rvi: -16, cat: "quest", qty: 2, rarity: 3 },
  { name: "Surveyor Vault", sell: 2000, rvi: -16, cat: "quest", qty: 1, rarity: 3 },
  { name: "Wasp Driver", sell: 1000, rvi: -16, cat: "quest", qty: 2, rarity: 3 },
  { name: "Antiseptic", sell: 1000, rvi: -25, cat: "quest", qty: 2, rarity: 5 },
  { name: "Water Pump", sell: 1000, rvi: -10, cat: "quest", qty: 1, rarity: 3 },
  { name: "Flow Controller", sell: 3000, rvi: -30, cat: "quest", qty: 1, rarity: 3 },
  { name: "Syringe", sell: 500, rvi: -44, cat: "quest", qty: 1, rarity: 5 },
  { name: "Snitch Scanner", sell: 2000, rvi: -26, cat: "quest", qty: 2, rarity: 3 },
  { name: "Fertilizer", sell: 1000, rvi: -80, cat: "quest", qty: 1, rarity: 5 },
  { name: "Durable Cloth", sell: 640, rvi: -53, cat: "quest", qty: 1, rarity: 10 },
  { name: "Great Mullein", sell: 300, rvi: -33, cat: "quest", qty: 1, rarity: 15 },
  { name: "Battery", sell: 250, rvi: -40, cat: "quest", qty: 3, rarity: 15 },
  { name: "Arc Alloy", sell: 200, rvi: -25, cat: "quest", qty: 3, rarity: 15 },
  { name: "Wires", sell: 200, rvi: -50, cat: "quest", qty: 11, rarity: 15 },
  { name: "Fireball Burner", sell: 640, rvi: -27, cat: "quest", qty: 1, rarity: 15 },
  { name: "Burletta", sell: 2900, rvi: -55, cat: "quest", qty: 1, rarity: 1 },

  // ── WORKSHOP: GUNSMITH ──
  { name: "Mechanical Components", sell: 640, rvi: -49, cat: "workshop", ws: "Gunsmith", lvl: 2, qty: 5, rarity: 10 },
  { name: "Rusted Tools", sell: 1000, rvi: -10, cat: "workshop", ws: "Gunsmith", lvl: 2, qty: 3, rarity: 3 },
  { name: "Wasp Driver", sell: 1000, rvi: -16, cat: "workshop", ws: "Gunsmith", lvl: 2, qty: 8, rarity: 3 },
  { name: "Rusted Gear", sell: 2000, rvi: -21, cat: "workshop", ws: "Gunsmith", lvl: 3, qty: 3, rarity: 3 },
  { name: "Advanced Mechanical Components", sell: 1750, rvi: -46, cat: "workshop", ws: "Gunsmith", lvl: 3, qty: 5, rarity: 5 },
  { name: "Sentinel Firing Core", sell: 3000, rvi: -23, cat: "workshop", ws: "Gunsmith", lvl: 3, qty: 4, rarity: 3 },

  // ── WORKSHOP: GEAR BENCH ──
  { name: "Electrical Components", sell: 640, rvi: -48, cat: "workshop", ws: "Gear Bench", lvl: 2, qty: 5, rarity: 10 },
  { name: "Power Cable", sell: 1000, rvi: -20, cat: "workshop", ws: "Gear Bench", lvl: 2, qty: 3, rarity: 3 },
  { name: "Hornet Driver", sell: 2000, rvi: -16, cat: "workshop", ws: "Gear Bench", lvl: 2, qty: 5, rarity: 3 },
  { name: "Industrial Battery", sell: 1000, rvi: -15, cat: "workshop", ws: "Gear Bench", lvl: 3, qty: 3, rarity: 3 },
  { name: "Advanced Electrical Components", sell: 1750, rvi: -52, cat: "workshop", ws: "Gear Bench", lvl: 3, qty: 5, rarity: 5 },
  { name: "Bastion Cell", sell: 5000, rvi: -22, cat: "workshop", ws: "Gear Bench", lvl: 3, qty: 6, rarity: 3 },

  // ── WORKSHOP: MEDICAL LAB ──
  { name: "Tick Pod", sell: 640, rvi: -22, cat: "workshop", ws: "Medical Lab", lvl: 2, qty: 8, rarity: 5 },
  { name: "Durable Cloth", sell: 640, rvi: -53, cat: "workshop", ws: "Medical Lab", lvl: 2, qty: 5, rarity: 10 },
  { name: "Cracked Bioscanner", sell: 1000, rvi: -10, cat: "workshop", ws: "Medical Lab", lvl: 2, qty: 2, rarity: 3 },
  { name: "Rusted Shut Medical Kit", sell: 2000, rvi: 0, cat: "workshop", ws: "Medical Lab", lvl: 3, qty: 3, rarity: 1 },
  { name: "Antiseptic", sell: 1000, rvi: -50, cat: "workshop", ws: "Medical Lab", lvl: 3, qty: 8, rarity: 5 },
  { name: "Surveyor Vault", sell: 2000, rvi: -16, cat: "workshop", ws: "Medical Lab", lvl: 3, qty: 5, rarity: 3 },

  // ── WORKSHOP: EXPLOSIVES STATION ──
  { name: "Pop Trigger", sell: 640, rvi: -27, cat: "workshop", ws: "Explosives", lvl: 2, qty: 5, rarity: 3 },
  { name: "Crude Explosives", sell: 270, rvi: -44, cat: "workshop", ws: "Explosives", lvl: 2, qty: 5, rarity: 10 },
  { name: "Synthesized Fuel", sell: 700, rvi: -50, cat: "workshop", ws: "Explosives", lvl: 2, qty: 3, rarity: 5 },
  { name: "Laboratory Reagents", sell: 2000, rvi: -20, cat: "workshop", ws: "Explosives", lvl: 3, qty: 3, rarity: 3 },
  { name: "Explosive Compound", sell: 1000, rvi: -46, cat: "workshop", ws: "Explosives", lvl: 3, qty: 5, rarity: 5 },
  { name: "Rocketeer Driver", sell: 5000, rvi: -18, cat: "workshop", ws: "Explosives", lvl: 3, qty: 3, rarity: 3 },

  // ── WORKSHOP: REFINER ──
  { name: "Fireball Burner", sell: 640, rvi: -27, cat: "workshop", ws: "Refiner", lvl: 2, qty: 8, rarity: 3 },
  { name: "ARC Motion Core", sell: 1000, rvi: -60, cat: "workshop", ws: "Refiner", lvl: 2, qty: 5, rarity: 5 },
  { name: "Toaster", sell: 1000, rvi: -10, cat: "workshop", ws: "Refiner", lvl: 2, qty: 3, rarity: 3 },
  { name: "Motor", sell: 2000, rvi: -25, cat: "workshop", ws: "Refiner", lvl: 3, qty: 3, rarity: 3 },
  { name: "ARC Circuitry", sell: 1000, rvi: -25, cat: "workshop", ws: "Refiner", lvl: 3, qty: 10, rarity: 5 },
  { name: "Bombardier Cell", sell: 5000, rvi: -25, cat: "workshop", ws: "Refiner", lvl: 3, qty: 6, rarity: 3 },

  // ── WORKSHOP: UTILITY STATION ──
  { name: "Snitch Scanner", sell: 2000, rvi: -26, cat: "workshop", ws: "Utility", lvl: 2, qty: 6, rarity: 3 },
  { name: "Damaged Heat Sink", sell: 1000, rvi: -15, cat: "workshop", ws: "Utility", lvl: 2, qty: 2, rarity: 3 },
  { name: "Electrical Components", sell: 640, rvi: -48, cat: "workshop", ws: "Utility", lvl: 2, qty: 5, rarity: 10 },
  { name: "Fried Motherboard", sell: 2000, rvi: -21, cat: "workshop", ws: "Utility", lvl: 3, qty: 3, rarity: 3 },
  { name: "Advanced Electrical Components", sell: 1750, rvi: -52, cat: "workshop", ws: "Utility", lvl: 3, qty: 5, rarity: 5 },
  { name: "Leaper Pulse Unit", sell: 5000, rvi: -18, cat: "workshop", ws: "Utility", lvl: 3, qty: 4, rarity: 3 },

  // ── WORKSHOP: SCRAPPY ──
  { name: "Dog Collar", sell: 640, rvi: -26, cat: "workshop", ws: "Scrappy", lvl: 2, qty: 1, rarity: 3 },
  { name: "Lemon", sell: 640, rvi: -25, cat: "workshop", ws: "Scrappy", lvl: 2, qty: 3, rarity: 10 },
  { name: "Apricot", sell: 640, rvi: -53, cat: "workshop", ws: "Scrappy", lvl: 3, qty: 3, rarity: 10 },
  { name: "Prickly Pear", sell: 640, rvi: -53, cat: "workshop", ws: "Scrappy", lvl: 4, qty: 6, rarity: 10 },
  { name: "Olives", sell: 640, rvi: -69, cat: "workshop", ws: "Scrappy", lvl: 4, qty: 6, rarity: 10 },
  { name: "Cat Bed", sell: 1000, rvi: -25, cat: "workshop", ws: "Scrappy", lvl: 4, qty: 1, rarity: 3 },
  { name: "Mushroom", sell: 1000, rvi: -25, cat: "workshop", ws: "Scrappy", lvl: 5, qty: 12, rarity: 10 },
  { name: "Apricot", sell: 640, rvi: -53, cat: "workshop", ws: "Scrappy", lvl: 5, qty: 12, rarity: 10 },
  { name: "Very Comfortable Pillow", sell: 2000, rvi: -25, cat: "workshop", ws: "Scrappy", lvl: 5, qty: 3, rarity: 3 },

  // ── HIGH-PRIORITY COMPONENTS ──
  // Base
  { name: "Rubber Parts", sell: 50, rvi: -26, cat: "component", sub: "Base", note: "Donors: ARC Flex Rubber, Rubber Pad" },
  { name: "Plastic Parts", sell: 60, rvi: -26, cat: "component", sub: "Base", note: "Donors: ARC Synthetic Resin, Ruined Riot Shield" },
  { name: "Chemicals", sell: 50, rvi: -67, cat: "component", sub: "Base", note: "Donors: Cooling Coil, ARC Coolant" },
  { name: "Fabric", sell: 50, cat: "component", sub: "Base", note: "Donors: Tattered Clothes, Tattered ARC Lining, Torn Blanket, Ruined Parachute" },
  { name: "Metal Parts", sell: 75, rvi: -26, cat: "component", sub: "Base", note: "Donors: Ice Cream Scooper, Garlic Press, Frying Pan, ARC Performance Steel, Bicycle Pump, Candle Holder" },
  // Core
  { name: "Steel Spring", sell: 300, cat: "component", sub: "Core", note: "Donors: Rusted Tools, Spring Cushion, Cooling Coil, Ruined Accordion" },
  { name: "Electrical Components", sell: 640, cat: "component", sub: "Core", note: "Donors: Fried Motherboard, Rotary Encoder, Signal Amplifier, Hornet Driver → Adv. Elec Components, Surge Shield Recharger, Combat/Looting Mk.2" },
  { name: "Mechanical Components", sell: 640, cat: "component", sub: "Core", note: "Donors: Turbo Pump, Rusted Gear, Sentinel Firing Core, Shredder Gyro → Adv. Mech Components, Anvil I, Angled Grip II, Mod Components, Burletta I, Il Toro I" },
  { name: "Magnet", sell: 330, cat: "component", sub: "Core", note: "Donors: Exodus Modules, Microscope, Industrial Magnet, Ripped Safety Vest" },
  { name: "Battery", sell: 250, cat: "component", sub: "Core", note: "Donors: Broken Taser, Power Bank, Broken Flashlight, Geiger Counter, Cracked Bioscanner, Portable TV" },
  { name: "Wires", sell: 200, cat: "component", sub: "Core", note: "Donors: Portable TV, Projector, Power Cable, Broken Handheld Radio" },
  // High-Tier
  { name: "Advanced Mechanical Components", sell: 1750, cat: "component", sub: "High-Tier", note: "Used for: Bettina I (8k), Tempest I (13k), Bobcat I (13k), Renegade I (7k), Torrente I (7k), Venator I (7k), Osprey I (7k), Magnetic Accelerator (5k)" },
  { name: "Advanced Electrical Components", sell: 1750, cat: "component", sub: "High-Tier", note: "Used for: Combat/Looting/Tactical Mk.3, Photoelectric Cloak (5k), Raider Hatch Key (2k), Snap Hook (14k), Power Rod (5.5k)" },
  // Uncategorized High Priority
  { name: "Processor", sell: 500, rvi: -48, cat: "component", sub: "Other" },
  { name: "Voltage Converter", sell: 500, rvi: -50, cat: "component", sub: "Other" },
  { name: "Explosive Compound", sell: 1000, rvi: -46, cat: "component", sub: "Other" },
  { name: "Oil", sell: 300, rvi: -50, cat: "component", sub: "Other" },
  { name: "Duct Tape", sell: 300, rvi: -50, cat: "component", sub: "Other" },
  { name: "Sensors", sell: 500, rvi: -45, cat: "component", sub: "Other" },
];

// ── Merge items by name, collecting all category appearances ──
function buildDB(raw) {
  const map = {};
  raw.forEach(item => {
    const key = item.name.toLowerCase();
    if (!map[key]) {
      map[key] = { name: item.name, sell: item.sell, rarity: item.rarity, entries: [] };
    }
    if (item.sell && item.sell > (map[key].sell || 0)) map[key].sell = item.sell;
    map[key].entries.push(item);
  });
  return Object.values(map).sort((a, b) => a.name.localeCompare(b.name));
}
const DB = buildDB(ITEMS);

// ── Keycards Database ──
const KEYCARDS = {
  "Buried City": {
    keys: ["Buried City Town Hall Key", "Buried City Hospital Key", "Buried City Residential Master Key", "Buried City JKV Employee Access Card"],
    count: 4,
  },
  "Blue Gate": {
    keys: ["Blue Gate Confiscation Room Key", "Blue Gate Communication Tower Key", "Blue Gate Village Key", "Blue Gate Cellar Key", "Patrol Car Key"],
    count: 4,
  },
  "Spaceport": {
    keys: ["Spaceport Container Storage Key", "Spaceport Warehouse Key", "Spaceport Control Tower Key", "Spaceport Trench Tower Key"],
    count: 4,
  },
  "Stella Montis": {
    keys: ["Stella Montis Medical Storage Key", "Stella Montis Archives Key", "Stella Montis Assembly Admin Key", "Stella Montis Security Checkpoint Key"],
    count: 4,
  },
  "Dam Battlegrounds": {
    keys: ["Dam Control Tower Key", "Dam Testing Annex Key", "Dam Staff Room Key", "Dam Surveillance Key", "Power Rod activated door"],
    count: 5,
  },
};

// ── Attachments Database ──
const ATTACHMENTS = {
  grips: [
    { name: "No Grip", hRecoil: "0%", vRecoil: "0%" },
    { name: "Angled Grip I", hRecoil: "-20%", vRecoil: null },
    { name: "Angled Grip II", hRecoil: "-30%", vRecoil: null },
    { name: "Angled Grip III", hRecoil: "-40%", vRecoil: null },
    { name: "Vertical Grip I", hRecoil: null, vRecoil: "-20%" },
    { name: "Vertical Grip II", hRecoil: null, vRecoil: "-30%" },
    { name: "Vertical Grip III", hRecoil: null, vRecoil: "-40%" },
    { name: "Horizontal Grip", hRecoil: "-30%", vRecoil: "-30%" },
  ],
  barrels: [
    { name: "Extended Barrel", effect: "Bullet Velocity +25%" },
    { name: "Silencer I", effect: "Noise -20%" },
    { name: "Silencer II", effect: "Noise -40%" },
    { name: "Silencer III", effect: "Noise -60%" },
  ],
  compensators: [
    { name: "No Compensator", perShot: "0%", maxShot: "0%" },
    { name: "Compensator I", perShot: "-15%", maxShot: "small" },
    { name: "Compensator II", perShot: "-20%", maxShot: "medium" },
    { name: "Compensator III", perShot: "-25%", maxShot: "large" },
  ],
  stocks: [
    { name: "No Grip", dispRecov: "1.33s", recoilRecov: "2.05s", equipTime: "0%" },
    { name: "Stable Stock I", dispRecov: "-0.13s", recoilRecov: "-0.16s", equipTime: "-20%" },
    { name: "Stable Stock II", dispRecov: "-0.25s", recoilRecov: "-0.27s", equipTime: "-35%" },
    { name: "Stable Stock III", dispRecov: "-0.38s", recoilRecov: "-0.36s", equipTime: "-50%" },
    { name: "Padded Stock", dispRecov: null, recoilRecov: "+0.25s", equipTime: "+20%" },
    { name: "Lightweight Stock", dispRecov: null, recoilRecov: "-0.35s", equipTime: "+50% / -30%" },
  ],
  magazines: {
    light: {
      guns: ["Stitcher", "Kettle", "Hairpin", "Burletta", "Bobcat"],
      rows: [
        { mag: "No Extended Mag", sizes: [20, 20, 8, 12, 20] },
        { mag: "Extended Light Mag I", sizes: [25, 25, 13, 17, 25] },
        { mag: "Extended Light Mag II", sizes: [30, 30, 18, 22, 30] },
        { mag: "Extended Light Mag III", sizes: [35, 35, 23, 27, 35] },
      ],
    },
    medium: {
      guns: ["Arpeggio", "Venator", "Renegade", "Osprey", "Tempest"],
      rows: [
        { mag: "No Extended Mag", sizes: [24, 10, 8, 8, 25] },
        { mag: "Extended Medium Mag I", sizes: [28, 14, 12, 12, 29] },
        { mag: "Extended Medium Mag II", sizes: [32, 18, 16, 16, 33] },
        { mag: "Extended Medium Mag III", sizes: [36, 22, 20, 20, 37] },
      ],
    },
    shotgun: {
      guns: ["Il Toro", "Vulcano"],
      rows: [
        { mag: "No Extended Mag", sizes: [5, 6] },
        { mag: "Extended Shotgun Mag I", sizes: [7, 8] },
        { mag: "Extended Shotgun Mag II", sizes: [9, 10] },
        { mag: "Extended Shotgun Mag III", sizes: [11, 12] },
      ],
    },
  },
};

// ── Styles ──
const C = {
  bg: "#080a0f",
  card: "#0e1118",
  cardHover: "#131721",
  border: "#1a1f2c",
  borderActive: "#2a3040",
  text: "#c8cdd8",
  textDim: "#5a6275",
  textMuted: "#3a4050",
  accent: "#e8a020",
  accentDim: "#e8a02033",
  keep: "#22c55e",
  keepBg: "#22c55e12",
  sell: "#ef4444",
  sellBg: "#ef444412",
  quest: "#38bdf8",
  questBg: "#38bdf812",
  workshop: "#a78bfa",
  workshopBg: "#a78bfa12",
  component: "#2dd4bf",
  componentBg: "#2dd4bf12",
  expedition: "#f59e0b",
  expeditionBg: "#f59e0b12",
};

const RARITY_MAP = { 1: { label: "Legendary", color: "#f59e0b" }, 3: { label: "Rare", color: "#3b82f6" }, 5: { label: "Epic", color: "#a855f7" }, 10: { label: "Uncommon", color: "#22c55e" }, 15: { label: "Common", color: "#6b7280" } };
const CAT_META = {
  recycle: { label: "Safe to Sell/Recycle", icon: "♻️", color: C.sell, bg: C.sellBg, verdict: "SELL IT", verdictDesc: "No critical use — sell for coins or recycle" },
  expedition: { label: "Expedition Project", icon: "🚀", color: C.expedition, bg: C.expeditionBg, verdict: "KEEP", verdictDesc: "Needed for Expedition Project" },
  expedition_v2: { label: "Expedition (Variant 2)", icon: "🚀", color: C.expedition, bg: C.expeditionBg, verdict: "KEEP", verdictDesc: "Needed for Expedition variant 2" },
  quest: { label: "Keep for Quests", icon: "📋", color: C.quest, bg: C.questBg, verdict: "KEEP", verdictDesc: "Required for quest progression" },
  workshop: { label: "Workshop Upgrade", icon: "🔧", color: C.workshop, bg: C.workshopBg, verdict: "KEEP", verdictDesc: "Needed for workshop upgrades" },
  component: { label: "High-Priority Component", icon: "⚙️", color: C.component, bg: C.componentBg, verdict: "KEEP", verdictDesc: "Important crafting component" },
};

const PHASE_NAMES = { 1: "Foundation", 2: "Core Systems", 3: "Framework", 4: "Outfitting", 5: "Load Stage" };
const WS_ICONS = { Gunsmith: "🔫", "Gear Bench": "🛡️", "Medical Lab": "💊", Explosives: "💣", Refiner: "🔥", Utility: "🔌", Scrappy: "🐕" };

function getVerdict(entries) {
  const cats = new Set(entries.map(e => e.cat));
  const keepCats = ["quest", "expedition", "expedition_v2", "workshop", "component"];
  const hasKeep = keepCats.some(c => cats.has(c));
  const hasRecycle = cats.has("recycle");
  if (hasKeep && hasRecycle) return { text: "KEEP ✦ SELL EXTRAS", color: C.accent, bg: C.accentDim };
  if (hasKeep) return { text: "KEEP", color: C.keep, bg: C.keepBg };
  if (hasRecycle) return { text: "SELL / RECYCLE", color: C.sell, bg: C.sellBg };
  return { text: "CHECK", color: C.textDim, bg: "transparent" };
}

// ═══════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════

function SearchTab() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);
  const [filter, setFilter] = useState("all");
  const ref = useRef(null);

  const results = useMemo(() => {
    let items = DB;
    if (filter !== "all") items = items.filter(i => i.entries.some(e => e.cat === filter || (filter === "keep" && ["quest", "expedition", "expedition_v2", "workshop", "component"].includes(e.cat))));
    if (!query.trim()) return items;
    const q = query.toLowerCase().trim();
    return items.filter(i => i.name.toLowerCase().includes(q)).sort((a, b) => {
      const as = a.name.toLowerCase().startsWith(q) ? 0 : 1;
      const bs = b.name.toLowerCase().startsWith(q) ? 0 : 1;
      return as !== bs ? as - bs : a.name.localeCompare(b.name);
    });
  }, [query, filter]);

  return (
    <div>
      {/* Search */}
      <div style={{ position: "sticky", top: 0, zIndex: 10, background: `linear-gradient(to bottom, ${C.bg} 85%, transparent 100%)`, paddingBottom: 12, paddingTop: 4 }}>
        <div style={{ position: "relative" }}>
          <input ref={ref} type="text" placeholder="Search any item..." value={query}
            onChange={e => { setQuery(e.target.value); setOpen(null); }}
            style={{ width: "100%", boxSizing: "border-box", padding: "13px 40px 13px 14px", fontSize: 15, fontFamily: "inherit", background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, color: "#fff", outline: "none" }}
            onFocus={e => e.target.style.borderColor = C.accent} onBlur={e => e.target.style.borderColor = C.border} />
          {query && <button onClick={() => { setQuery(""); setOpen(null); ref.current?.focus(); }} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#555", fontSize: 16, cursor: "pointer" }}>✕</button>}
        </div>
        <div style={{ display: "flex", gap: 5, marginTop: 8, flexWrap: "wrap" }}>
          {[{ k: "all", l: "All" }, { k: "keep", l: "✅ Keep" }, { k: "recycle", l: "♻️ Sell" }, { k: "quest", l: "📋 Quest" }, { k: "expedition", l: "🚀 Exped" }, { k: "workshop", l: "🔧 Workshop" }, { k: "component", l: "⚙️ Component" }].map(f => (
            <button key={f.k} onClick={() => { setFilter(f.k); setOpen(null); }}
              style={{ padding: "4px 9px", fontSize: 11, fontFamily: "inherit", background: filter === f.k ? C.accentDim : C.card, border: `1px solid ${filter === f.k ? C.accent : C.border}`, borderRadius: 5, color: filter === f.k ? C.accent : C.textDim, cursor: "pointer" }}>{f.l}</button>
          ))}
        </div>
      </div>

      {/* Quick tips */}
      {!query && filter === "all" && (
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 12px", margin: "8px 0 12px", fontSize: 11, color: C.textDim, lineHeight: 1.65 }}>
          <span style={{ color: C.accent, fontWeight: 700 }}>💡 Quick Tips</span> — <span style={{ color: C.text }}>Selling beats scrapping</span> most of the time. Recycling returns ~50% of usual components. <span style={{ color: C.text }}>Don't craft for profit</span> — only craft what you'll use.
        </div>
      )}

      <div style={{ fontSize: 10, color: C.textMuted, margin: "6px 0" }}>{results.length} item{results.length !== 1 ? "s" : ""}</div>

      {/* Results */}
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {results.map(item => {
          const v = getVerdict(item.entries);
          const isOpen = open === item.name;
          const r = RARITY_MAP[item.rarity] || RARITY_MAP[3];
          return (
            <div key={item.name}>
              <button onClick={() => setOpen(isOpen ? null : item.name)} style={{
                width: "100%", textAlign: "left", padding: "9px 12px", fontFamily: "inherit", background: isOpen ? C.cardHover : C.card,
                border: `1px solid ${isOpen ? C.borderActive : C.border}`, borderRadius: isOpen ? "8px 8px 0 0" : 8, color: C.text, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8, fontSize: 13, transition: "all 0.1s",
              }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: r.color, flexShrink: 0 }} />
                <span style={{ flex: 1, fontWeight: 600, letterSpacing: "-0.2px" }}>{item.name}</span>
                <span style={{ fontSize: 9, padding: "2px 7px", borderRadius: 4, background: v.bg, color: v.color, fontWeight: 700, letterSpacing: 0.3, whiteSpace: "nowrap", textTransform: "uppercase" }}>{v.text}</span>
                {item.sell && <span style={{ color: "#facc15", fontSize: 11, fontWeight: 600, minWidth: 42, textAlign: "right" }}>{"$"}{item.sell >= 1000 ? (item.sell / 1000).toFixed(item.sell % 1000 ? 1 : 0) + "k" : item.sell}</span>}
                <span style={{ color: C.textMuted, fontSize: 12, transform: isOpen ? "rotate(180deg)" : "", transition: "transform 0.15s" }}>▾</span>
              </button>
              {isOpen && (
                <div style={{ background: C.cardHover, border: `1px solid ${C.borderActive}`, borderTop: "none", borderRadius: "0 0 8px 8px", padding: 12 }}>
                  {/* Verdict banner */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", borderRadius: 6, background: v.bg, border: `1px solid ${v.color}22`, marginBottom: 10 }}>
                    <span style={{ fontSize: 18 }}>{v.text.includes("SELL") ? "💰" : "✅"}</span>
                    <div>
                      <div style={{ color: v.color, fontWeight: 800, fontSize: 13, letterSpacing: 0.3 }}>{v.text}</div>
                      <div style={{ color: C.textDim, fontSize: 10 }}>{v.text.includes("SELL") && !v.text.includes("KEEP") ? "No important use — sell for coins" : v.text.includes("EXTRAS") ? "Needed for progression, sell any extras" : "Needed for progression — don't sell!"}</div>
                    </div>
                  </div>
                  {/* Meta row */}
                  <div style={{ display: "flex", gap: 14, marginBottom: 10, flexWrap: "wrap", fontSize: 11 }}>
                    {item.sell && <div><span style={{ color: C.textMuted, fontSize: 9, textTransform: "uppercase", letterSpacing: 1 }}>Sell</span><div style={{ color: "#facc15", fontWeight: 600 }}>{"$"}{item.sell.toLocaleString()}</div></div>}
                    <div><span style={{ color: C.textMuted, fontSize: 9, textTransform: "uppercase", letterSpacing: 1 }}>Rarity</span><div style={{ color: r.color, fontWeight: 600 }}>{r.label}</div></div>
                  </div>
                  {/* Category cards */}
                  {item.entries.map((e, i) => {
                    const m = CAT_META[e.cat];
                    if (!m) return null;
                    return (
                      <div key={i} style={{ padding: "7px 9px", background: m.bg, borderRadius: 5, borderLeft: `3px solid ${m.color}`, marginBottom: 5 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
                          <span style={{ fontSize: 12 }}>{m.icon}</span>
                          <span style={{ color: m.color, fontWeight: 700, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>{m.label}</span>
                        </div>
                        <div style={{ color: C.textDim, fontSize: 11, lineHeight: 1.5, paddingLeft: 18 }}>
                          {e.qty != null && <span>Need <b style={{ color: C.text }}>x{e.qty}</b> · </span>}
                          {e.phase && <span>Phase {e.phase}: <b style={{ color: C.text }}>{PHASE_NAMES[e.phase]}</b> · </span>}
                          {e.ws && <span>{WS_ICONS[e.ws] || ""} <b style={{ color: C.text }}>{e.ws}</b> Lv.{e.lvl} · </span>}
                          {e.sub && <span>Type: <b style={{ color: C.text }}>{e.sub}</b> · </span>}
                          {e.rvi != null && <span style={{ color: e.rvi > 0 ? "#22c55e" : "#ef4444" }}>RVI: {e.rvi > 0 ? "+" : ""}{e.rvi}% </span>}
                          {e.note && <div style={{ color: "#8892a8", marginTop: 3, fontSize: 10, lineHeight: 1.5 }}>{e.note}</div>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {results.length === 0 && <div style={{ textAlign: "center", padding: "36px 16px", color: C.textMuted }}><div style={{ fontSize: 28, marginBottom: 6 }}>🔍</div>No items match "{query}"</div>}
    </div>
  );
}

function AttachmentsTab() {
  const [section, setSection] = useState("grips");
  const sectionStyle = { background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: 12, marginBottom: 10 };
  const hdr = { color: C.accent, fontWeight: 700, fontSize: 13, marginBottom: 8 };
  const cellStyle = { padding: "5px 8px", borderBottom: `1px solid ${C.border}`, fontSize: 11, color: C.text };

  return (
    <div>
      <div style={{ display: "flex", gap: 5, marginBottom: 12, flexWrap: "wrap" }}>
        {[["grips", "🎯 Grips"], ["barrels", "🔫 Barrels"], ["compensators", "💥 Compensators"], ["stocks", "📐 Stocks"], ["mags", "📦 Magazines"]].map(([k, l]) => (
          <button key={k} onClick={() => setSection(k)} style={{ padding: "5px 10px", fontSize: 11, fontFamily: "inherit", background: section === k ? C.accentDim : C.card, border: `1px solid ${section === k ? C.accent : C.border}`, borderRadius: 5, color: section === k ? C.accent : C.textDim, cursor: "pointer" }}>{l}</button>
        ))}
      </div>

      {section === "grips" && (
        <div style={sectionStyle}>
          <div style={hdr}>Horizontal & Vertical Recoil — Grips</div>
          <div style={{ fontSize: 10, color: C.textDim, marginBottom: 8 }}>Most effective on fast-firing guns (Kettle, Stitcher, Bobcat). Muzzle Brake also reduces both.</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Grip", "H. Recoil", "V. Recoil"].map(h => <th key={h} style={{ ...cellStyle, color: C.textDim, fontWeight: 600, textAlign: "left", fontSize: 10 }}>{h}</th>)}</tr></thead>
            <tbody>{ATTACHMENTS.grips.map(g => (
              <tr key={g.name}><td style={cellStyle}>{g.name}</td>
                <td style={{ ...cellStyle, color: g.hRecoil && g.hRecoil !== "0%" ? "#22c55e" : C.textDim }}>{g.hRecoil || "—"}</td>
                <td style={{ ...cellStyle, color: g.vRecoil && g.vRecoil !== "0%" ? "#22c55e" : C.textDim }}>{g.vRecoil || "—"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

      {section === "barrels" && (
        <div style={sectionStyle}>
          <div style={hdr}>Barrel Attachments</div>
          <div style={{ fontSize: 10, color: C.textDim, marginBottom: 8 }}>Extended Barrel is most effective on long-range guns (Ferro, Anvil, Osprey, Renegade).</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Attachment", "Effect"].map(h => <th key={h} style={{ ...cellStyle, color: C.textDim, fontWeight: 600, textAlign: "left", fontSize: 10 }}>{h}</th>)}</tr></thead>
            <tbody>{ATTACHMENTS.barrels.map(b => (
              <tr key={b.name}><td style={cellStyle}>{b.name}</td><td style={{ ...cellStyle, color: "#22c55e" }}>{b.effect}</td></tr>
            ))}</tbody>
          </table>
        </div>
      )}

      {section === "compensators" && (
        <div style={sectionStyle}>
          <div style={hdr}>Compensators — Dispersion Control</div>
          <div style={{ fontSize: 10, color: C.textDim, marginBottom: 8 }}>Reduces per-shot spread and max-shot spread during sustained fire.</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Compensator", "Per-shot", "Max-shot"].map(h => <th key={h} style={{ ...cellStyle, color: C.textDim, fontWeight: 600, textAlign: "left", fontSize: 10 }}>{h}</th>)}</tr></thead>
            <tbody>{ATTACHMENTS.compensators.map(c => (
              <tr key={c.name}><td style={cellStyle}>{c.name}</td>
                <td style={{ ...cellStyle, color: c.perShot !== "0%" ? "#22c55e" : C.textDim }}>{c.perShot}</td>
                <td style={{ ...cellStyle, color: c.maxShot !== "0%" ? "#22c55e" : C.textDim }}>{c.maxShot}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

      {section === "stocks" && (
        <div style={sectionStyle}>
          <div style={hdr}>Stocks — Recovery & Equip Time</div>
          <div style={{ fontSize: 10, color: C.textDim, marginBottom: 8 }}>Dispersion Recovery base: 1.33s. Recoil Recovery base: 2.05s.</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Stock", "Disp. Recov.", "Recoil Recov.", "Equip Time"].map(h => <th key={h} style={{ ...cellStyle, color: C.textDim, fontWeight: 600, textAlign: "left", fontSize: 10 }}>{h}</th>)}</tr></thead>
            <tbody>{ATTACHMENTS.stocks.map(s => (
              <tr key={s.name}>
                <td style={cellStyle}>{s.name}</td>
                <td style={{ ...cellStyle, color: s.dispRecov && s.dispRecov.includes("-") ? "#22c55e" : C.textDim }}>{s.dispRecov || "—"}</td>
                <td style={{ ...cellStyle, color: s.recoilRecov?.includes("-") ? "#22c55e" : s.recoilRecov?.includes("+") ? "#ef4444" : C.textDim }}>{s.recoilRecov}</td>
                <td style={{ ...cellStyle, color: s.equipTime?.includes("-") ? "#22c55e" : s.equipTime?.includes("+") ? "#ef4444" : C.textDim }}>{s.equipTime}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

      {section === "mags" && (
        <div>
          {Object.entries(ATTACHMENTS.magazines).map(([type, data]) => (
            <div key={type} style={{ ...sectionStyle }}>
              <div style={hdr}>{type.charAt(0).toUpperCase() + type.slice(1)} Magazines</div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead><tr><th style={{ ...cellStyle, color: C.textDim, fontWeight: 600, textAlign: "left", fontSize: 10 }}>Mag</th>
                    {data.guns.map(g => <th key={g} style={{ ...cellStyle, color: C.accent, fontWeight: 600, textAlign: "center", fontSize: 10 }}>{g}</th>)}
                  </tr></thead>
                  <tbody>{data.rows.map(r => (
                    <tr key={r.mag}><td style={{ ...cellStyle, fontSize: 10 }}>{r.mag}</td>
                      {r.sizes.map((s, i) => <td key={i} style={{ ...cellStyle, textAlign: "center", fontWeight: 600, color: r.mag === "No Extended Mag" ? C.textDim : "#fff" }}>{s}</td>)}
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function KeycardsTab() {
  const [openMap, setOpenMap] = useState(null);
  return (
    <div>
      <div style={{ fontSize: 11, color: C.textDim, marginBottom: 12, lineHeight: 1.6 }}>
        Every keycard door location by map. Numbered pins on each map match markers on each key card.
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {Object.entries(KEYCARDS).map(([map, data]) => {
          const isOpen = openMap === map;
          const mapColors = { "Buried City": "#38bdf8", "Blue Gate": "#22c55e", "Spaceport": "#a78bfa", "Stella Montis": "#f472b6", "Dam Battlegrounds": "#ef4444" };
          const col = mapColors[map] || C.accent;
          return (
            <div key={map}>
              <button onClick={() => setOpenMap(isOpen ? null : map)} style={{
                width: "100%", textAlign: "left", padding: "10px 12px", fontFamily: "inherit",
                background: isOpen ? C.cardHover : C.card, border: `1px solid ${isOpen ? col + "44" : C.border}`,
                borderRadius: isOpen ? "8px 8px 0 0" : 8, color: C.text, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8, fontSize: 13,
              }}>
                <span style={{ fontSize: 16 }}>🗝️</span>
                <span style={{ flex: 1, fontWeight: 600 }}>{map}</span>
                <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 4, background: col + "18", color: col, fontWeight: 700 }}>{data.count} KEYS</span>
                <span style={{ color: C.textMuted, fontSize: 12, transform: isOpen ? "rotate(180deg)" : "", transition: "transform 0.15s" }}>▾</span>
              </button>
              {isOpen && (
                <div style={{ background: C.cardHover, border: `1px solid ${col}44`, borderTop: "none", borderRadius: "0 0 8px 8px", padding: 12 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    {data.keys.map((key, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", background: C.card, borderRadius: 5, border: `1px solid ${C.border}` }}>
                        <span style={{ width: 20, height: 20, borderRadius: 4, background: col + "22", color: col, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                        <span style={{ fontSize: 12, color: C.text }}>{key}</span>
                      </div>
                    ))}
                  </div>
                  {map === "Dam Battlegrounds" && (
                    <div style={{ marginTop: 8, fontSize: 10, color: C.textDim, padding: "4px 8px", background: "#ef444412", borderRadius: 4, borderLeft: `2px solid #ef4444` }}>
                      ⚡ One door requires a Power Rod instead of a keycard
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WorkshopTab() {
  const stations = ["Gunsmith", "Gear Bench", "Medical Lab", "Explosives", "Refiner", "Utility", "Scrappy"];
  const [openStation, setOpenStation] = useState(null);
  const wsItems = useMemo(() => {
    const map = {};
    ITEMS.filter(i => i.cat === "workshop").forEach(i => {
      if (!map[i.ws]) map[i.ws] = [];
      map[i.ws].push(i);
    });
    return map;
  }, []);

  return (
    <div>
      <div style={{ fontSize: 11, color: C.textDim, marginBottom: 12 }}>45 total workshop upgrade items across 7 stations.</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {stations.map(s => {
          const items = wsItems[s] || [];
          const isOpen = openStation === s;
          const levels = {};
          items.forEach(i => { if (!levels[i.lvl]) levels[i.lvl] = []; levels[i.lvl].push(i); });
          return (
            <div key={s}>
              <button onClick={() => setOpenStation(isOpen ? null : s)} style={{
                width: "100%", textAlign: "left", padding: "10px 12px", fontFamily: "inherit",
                background: isOpen ? C.cardHover : C.card, border: `1px solid ${isOpen ? C.workshop + "44" : C.border}`,
                borderRadius: isOpen ? "8px 8px 0 0" : 8, color: C.text, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8, fontSize: 13,
              }}>
                <span style={{ fontSize: 16 }}>{WS_ICONS[s]}</span>
                <span style={{ flex: 1, fontWeight: 600 }}>{s}</span>
                <span style={{ fontSize: 10, color: C.textDim }}>{items.length} items</span>
                <span style={{ color: C.textMuted, fontSize: 12, transform: isOpen ? "rotate(180deg)" : "", transition: "transform 0.15s" }}>▾</span>
              </button>
              {isOpen && (
                <div style={{ background: C.cardHover, border: `1px solid ${C.workshop}44`, borderTop: "none", borderRadius: "0 0 8px 8px", padding: 12 }}>
                  {Object.entries(levels).sort(([a], [b]) => a - b).map(([lvl, lvlItems]) => (
                    <div key={lvl} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 10, color: C.workshop, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 5 }}>Level {lvl}</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {lvlItems.map((item, i) => (
                          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 8px", background: C.card, borderRadius: 5, border: `1px solid ${C.border}`, fontSize: 12 }}>
                            <span style={{ color: "#facc15", fontSize: 11, fontWeight: 600, minWidth: 38 }}>{"$"}{item.sell >= 1000 ? (item.sell / 1000).toFixed(item.sell % 1000 ? 1 : 0) + "k" : item.sell}</span>
                            <span style={{ flex: 1, color: C.text, fontWeight: 500 }}>{item.name}</span>
                            <span style={{ color: C.accent, fontWeight: 700, fontSize: 11 }}>x{item.qty}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════
export default function App() {
  const [tab, setTab] = useState("search");

  const tabs = [
    { key: "search", label: "Search", icon: "🔍" },
    { key: "workshop", label: "Workshop", icon: "🔧" },
    { key: "attachments", label: "Attachments", icon: "🎯" },

  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: C.bg,
      color: C.text,
      fontFamily: "'IBM Plex Mono', 'Fira Code', 'Menlo', monospace",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Chakra+Petch:wght@400;600;700&display=swap');
        html, body, #root { margin: 0; padding: 0; min-height: 100vh; background: ${C.bg}; }
        * { scrollbar-width: thin; scrollbar-color: #1a1f2c #080a0f; box-sizing: border-box; }
        ::placeholder { color: #3a4050; }
        input:focus { border-color: ${C.accent} !important; }
        button { transition: all 0.1s; }
        button:hover { filter: brightness(1.1); }
        table { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      {/* Background atmosphere */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 15% 5%, rgba(232,160,32,0.03) 0%, transparent 50%), radial-gradient(ellipse at 85% 95%, rgba(56,189,248,0.02) 0%, transparent 50%)" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 720, margin: "0 auto", padding: "0 24px 80px", width: "100%", boxSizing: "border-box" }}>
        {/* Header */}
        <div style={{ textAlign: "center", padding: "16px 0 12px" }}>
          <h1 style={{
            fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: "-0.5px",
            fontFamily: "'Chakra Petch', sans-serif",
            background: "linear-gradient(135deg, #e8a020, #ef6422)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            textTransform: "uppercase",
          }}>ARC Raiders Companion</h1>
          <div style={{ fontSize: 10, color: C.textMuted, letterSpacing: 2, textTransform: "uppercase", marginTop: 2 }}>
            v3.2 · Loot · Workshop · Attachments
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: "flex", gap: 2, marginBottom: 12, background: C.card,
          borderRadius: 8, padding: 3, border: `1px solid ${C.border}`,
        }}>
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              flex: 1, padding: "8px 4px", fontFamily: "inherit", fontSize: 11, fontWeight: 600,
              background: tab === t.key ? C.accentDim : "transparent",
              border: tab === t.key ? `1px solid ${C.accent}44` : "1px solid transparent",
              borderRadius: 6, color: tab === t.key ? C.accent : C.textDim, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
            }}>
              <span style={{ fontSize: 13 }}>{t.icon}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === "search" && <SearchTab />}
        {tab === "workshop" && <WorkshopTab />}
        {tab === "attachments" && <AttachmentsTab />}


        <div style={{ textAlign: "center", marginTop: 20, fontSize: 9, color: C.textMuted }}>
          Data: u/pRoDeeD's ARC Raiders Cheat Sheets v3.2 (Jan 2026)
        </div>
      </div>
    </div>
  );
}
