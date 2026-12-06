// Everything the site says about Duckcraft lives here, so a change is one edit.
// Never put internal IPs or hostnames here; the only address shown is the public realmlist.

export const server = {
  name: "Duckcraft",
  game: "World of Warcraft: Wrath of the Lich King",
  version: "3.3.5a",
  build: "12340",
  realmlist: "wow.mulek.cc",
  core: "AzerothCore",
  tagline: "A small, invite-only Wrath of the Lich King realm where AI playerbots fill the world, your group, and your raid.",
  summary:
    "Duckcraft is a private Wrath of the Lich King 3.3.5a realm on AzerothCore. It's built for solo and small-group play: playerbots join your party, level alongside you, and fill whatever role you're missing, so you can run dungeons and raids without a full guild.",
};

export const features = [
  { title: "Playerbots", text: "AI-controlled characters join groups and raids, level alongside players, take the tank or healer spot you're missing, and even show up in PvP." },
  { title: "Level rewards", text: "Hit a level milestone and get gold, spells, and a reward chest. Chests come in four quality tiers, with loot picked for your class, armor type, and level." },
  { title: "Challenge modes", text: "Opt in to extra rules at level 1, like hardcore or slower XP, and stack the ones that work together." },
  { title: "Classic Wrath", text: "Northrend, Ulduar, Icecrown Citadel, and everything before them, as they played in 3.3.5a." },
  { title: "Small and friendly", text: "Invite-only, so you'll know the people you meet. No pay-to-win, no store." },
];

// Client addons we recommend. `folder` is the name the addon's folder must have inside Interface/AddOns.
export const addons = [
  {
    name: "StockPlusUI",
    url: "https://github.com/copperpocket/StockPlusUI",
    download: "https://github.com/copperpocket/StockPlusUI/archive/refs/heads/main.zip",
    folder: "StockPlusUI",
    text: "A cleaner take on the default interface. Action bars fade when you're idle and come back in combat, on a new target, or when you mouse over them. Its settings are in the game menu.",
  },
  {
    name: "VoiceOver (text display)",
    url: "https://github.com/copperpocket/wow-voiceover/tree/feature/text-display",
    download: "https://github.com/copperpocket/wow-voiceover/archive/refs/heads/feature/text-display.zip",
    folder: "AI_VoiceOver",
    text: "Voiced quest dialogue, in a version that also keeps the quest text on screen, so you can read along after you walk away from the quest giver.",
  },
];

// Server-side modules players will notice. These need nothing installed.
export const modules = [
  { name: "Level rewards", url: "https://github.com/copperpocket/mod-level-rewards", text: "Gold, spells, and tiered reward chests at level milestones. If your bags are full, the reward goes to your mailbox." },
  { name: "Challenge modes", url: "https://github.com/copperpocket/mod-challenge-modes", text: "Optional extra rules you choose at level 1, such as hardcore or slower XP." },
];

export const rules = [
  { title: "Be kind", text: "No harassment, hate speech, or bullying, in chat or anywhere else. Everyone here should feel welcome." },
  { title: "No cheating or exploits", text: "No hacks, speed or teleport tools, or abusing bugs. If you find a bug, tell us instead." },
  { title: "No selling", text: "Don't sell gold, items, characters, or accounts, for real money or otherwise." },
  { title: "Your own account", text: "One account per person, and don't share your login." },
  { title: "Be nice to the bots", text: "Playerbots are part of the world. Don't try to break them on purpose; tell us if one gets stuck." },
  { title: "Listen to the admins", text: "If an admin asks you to stop something, please stop. You can always talk it over afterward." },
];
