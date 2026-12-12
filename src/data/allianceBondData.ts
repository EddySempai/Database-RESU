// Official Alliance Bond Quests (146 missions across Beginner..Champion)
export interface AllianceBondQuest {
  requirement: string;
  points: number;
  tiers: string[];
}

export const ALLIANCE_BOND_TIERS = ['Beginner', 'Skilled', 'Elite', 'Master', 'Champion'] as const;

export const ALLIANCE_BOND_QUESTS: AllianceBondQuest[] = [
  {
    "requirement": "Spend 10,000 Gems",
    "points": 240,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 15,000 Gems",
    "points": 330,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 30,000 Gems",
    "points": 480,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 50,000 Gems",
    "points": 810,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Consume 10 Gear Enhancement Part(s)",
    "points": 240,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Consume 20 Gear Enhancement Part(s)",
    "points": 480,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Consume 35 Gear Enhancement Part(s)",
    "points": 660,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Treasure Rating by 3,000. (Excluding Operative Jewels)",
    "points": 240,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Treasure Rating by 6,000. (Excluding Operative Jewels)",
    "points": 420,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Troop Combat Power by 15,000 through Troop Training/Upgrades",
    "points": 90,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Troop Combat Power by 30,000 through Troop Training/Upgrades",
    "points": 150,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Troop Combat Power by 120,000 through Troop Training/Upgrades",
    "points": 520,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Ups on constructing base buildings",
    "points": 220,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Ups on constructing base buildings",
    "points": 360,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Ups on constructing base buildings",
    "points": 540,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat Infected/Aberrations 30 times",
    "points": 140,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat B.O.W.s via rallies 10 times",
    "points": 200,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Ups on research",
    "points": 220,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Ups on research",
    "points": 360,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Ups on research",
    "points": 540,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 1 package(s) that include at least 2,500 Paid Gems",
    "points": 180,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 3 package(s) that include at least 2,500 Paid Gems",
    "points": 460,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 5 package(s) that include at least 2,500 Paid Gems",
    "points": 600,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 1 package(s) that include at least 25,000 Paid Gems",
    "points": 900,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 1 package(s) that include at least 50,000 Paid Gems",
    "points": 1260,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 25,000,000 Resources",
    "points": 100,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 30,000,000 Resources",
    "points": 120,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Ups on troop training/upgrades",
    "points": 220,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Ups on troop training/upgrades",
    "points": 360,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Ups on troop training/upgrades",
    "points": 540,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 600.",
    "points": 90,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 1,200.",
    "points": 180,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 2,500.",
    "points": 360,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 4,900.",
    "points": 530,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 10 Legendary Hero Files to raise a Hero's Rank",
    "points": 120,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 30 Legendary Hero Files to raise a Hero's Rank",
    "points": 360,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 68 Legendary Hero Files to raise a Hero's Rank",
    "points": 590,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Up via items or gems",
    "points": 200,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Up via items or gems",
    "points": 330,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Up via items or gems",
    "points": 480,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 50 Luminium to upgrade buildings",
    "points": 350,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 80 Luminium to upgrade buildings",
    "points": 460,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 100 Luminium to upgrade buildings",
    "points": 480,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 150 Luminium to upgrade buildings",
    "points": 540,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 5,000 Gems",
    "points": 200,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 10,000 Gems",
    "points": 400,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 15,000 Gems",
    "points": 540,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 30,000 Gems",
    "points": 800,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 50,000 Gems",
    "points": 1340,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Consume 10 Gear Enhancement Part(s)",
    "points": 400,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Consume 20 Gear Enhancement Part(s)",
    "points": 800,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Consume 35 Gear Enhancement Part(s)",
    "points": 1100,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Treasure Rating by 3,000. (Excluding Operative Jewels)",
    "points": 400,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Treasure Rating by 6,000. (Excluding Operative Jewels)",
    "points": 700,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Troop Combat Power by 15,000 through Troop Training/Upgrades",
    "points": 140,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Troop Combat Power by 30,000 through Troop Training/Upgrades",
    "points": 240,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Troop Combat Power by 120,000 through Troop Training/Upgrades",
    "points": 860,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 900 minutes of Speed Ups on constructing base buildings",
    "points": 220,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Ups on constructing base buildings",
    "points": 360,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Ups on constructing base buildings",
    "points": 600,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Ups on constructing base buildings",
    "points": 900,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat Infected/Aberrations 20 times",
    "points": 120,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat Infected/Aberrations 30 times",
    "points": 220,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat B.O.W.s via rallies 10 times",
    "points": 320,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 900 minutes of Speed Ups on research",
    "points": 220,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Ups on research",
    "points": 360,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Ups on research",
    "points": 600,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Ups on research",
    "points": 900,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 1 package(s) that include at least 2,500 Paid Gems",
    "points": 300,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 3 package(s) that include at least 2,500 Paid Gems",
    "points": 760,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 5 package(s) that include at least 2,500 Paid Gems",
    "points": 1000,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 1 package(s) that include at least 25,000 Paid Gems",
    "points": 1500,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 1 package(s) that include at least 50,000 Paid Gems",
    "points": 2100,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 10,000,000 Resources",
    "points": 60,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 15,000,000 Resources",
    "points": 110,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 20,000,000 Resources",
    "points": 140,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 25,000,000 Resources",
    "points": 160,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 30,000,000 Resources",
    "points": 200,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 900 minutes of Speed Ups on troop training/upgrades",
    "points": 220,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Ups on troop training/upgrades",
    "points": 360,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Ups on troop training/upgrades",
    "points": 600,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Ups on troop training/upgrades",
    "points": 900,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 600.",
    "points": 150,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 1,200.",
    "points": 300,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 2,500.",
    "points": 600,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 4,900.",
    "points": 880,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 10 Legendary Hero Files to raise a Hero's Rank",
    "points": 200,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 30 Legendary Hero Files to raise a Hero's Rank",
    "points": 600,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 68 Legendary Hero Files to raise a Hero's Rank",
    "points": 980,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 900 minutes of Speed Up via items or gems",
    "points": 200,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Up via items or gems",
    "points": 320,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Up via items or gems",
    "points": 540,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Up via items or gems",
    "points": 800,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 5,000 Gems",
    "points": 100,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 10,000 Gems",
    "points": 200,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 15,000 Gems",
    "points": 270,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 30,000 Gems",
    "points": 400,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Spend 50,000 Gems",
    "points": 670,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Consume 10 Gear Enhancement Part(s)",
    "points": 200,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Consume 20 Gear Enhancement Part(s)",
    "points": 400,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Consume 35 Gear Enhancement Part(s)",
    "points": 550,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Treasure Rating by 3,000. (Excluding Operative Jewels)",
    "points": 200,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Treasure Rating by 6,000. (Excluding Operative Jewels)",
    "points": 350,
    "tiers": [
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Troop Combat Power by 15,000 through Troop Training/Upgrades",
    "points": 70,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Troop Combat Power by 30,000 through Troop Training/Upgrades",
    "points": 120,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Troop Combat Power by 120,000 through Troop Training/Upgrades",
    "points": 430,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 900 minutes of Speed Ups on constructing base buildings",
    "points": 110,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Ups on constructing base buildings",
    "points": 180,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Ups on constructing base buildings",
    "points": 300,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Ups on constructing base buildings",
    "points": 450,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat Infected/Aberrations 5 times",
    "points": 20,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat Infected/Aberrations 10 times",
    "points": 30,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat Infected/Aberrations 15 times",
    "points": 45,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat Infected/Aberrations 20 times",
    "points": 60,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat Infected/Aberrations 30 times",
    "points": 110,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat B.O.W.s via rallies 5 times",
    "points": 80,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Defeat B.O.W.s via rallies 10 times",
    "points": 160,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 900 minutes of Speed Ups on research",
    "points": 110,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Ups on research",
    "points": 180,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Ups on research",
    "points": 300,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Ups on research",
    "points": 450,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 1 package(s) that include at least 2,500 Paid Gems",
    "points": 150,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 3 package(s) that include at least 2,500 Paid Gems",
    "points": 380,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 5 package(s) that include at least 2,500 Paid Gems",
    "points": 500,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 1 package(s) that include at least 25,000 Paid Gems",
    "points": 750,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Purchase 1 package(s) that include at least 50,000 Paid Gems",
    "points": 1050,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 10,000,000 Resources",
    "points": 30,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 15,000,000 Resources",
    "points": 55,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 20,000,000 Resources",
    "points": 70,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 25,000,000 Resources",
    "points": 80,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Gather 30,000,000 Resources",
    "points": 100,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 900 minutes of Speed Ups on troop training/upgrades",
    "points": 110,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Ups on troop training/upgrades",
    "points": 180,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Ups on troop training/upgrades",
    "points": 300,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Ups on troop training/upgrades",
    "points": 450,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 600.",
    "points": 75,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 1,200.",
    "points": 150,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 2,500.",
    "points": 300,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Increase Operative Jewel Rating by 4,900.",
    "points": 440,
    "tiers": [
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 10 Legendary Hero Files to raise a Hero's Rank",
    "points": 100,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 30 Legendary Hero Files to raise a Hero's Rank",
    "points": 300,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 68 Legendary Hero Files to raise a Hero's Rank",
    "points": 490,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 900 minutes of Speed Up via items or gems",
    "points": 100,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 1,800 minutes of Speed Up via items or gems",
    "points": 160,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 3,600 minutes of Speed Up via items or gems",
    "points": 270,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  },
  {
    "requirement": "Use 7,200 minutes of Speed Up via items or gems",
    "points": 400,
    "tiers": [
      "Beginner",
      "Skilled",
      "Elite",
      "Master",
      "Champion"
    ]
  }
];
