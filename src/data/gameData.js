export const LEVELS = [
  {
    id: 1,
    code: 'LVL 01',
    name: 'Time Race',
    terrain: 'Mountain Pass',
    weather: 'Sunny / Clear',
    objective: 'Destroy 5 destructible walls and cross the finish line before time expires.',
    unlockRule: 'Unlocked by default (Stage 01)',
    weaponFocus: 'High-Impact Demolition Cannon',
    difficulty: 'Standard',
    accent: 'cyan',
    details: [
      'Blast through 5 armored track barriers using turret cannon shots',
      'Navigate sharp mountain cliff hairpins and track hazards',
      'Beat the countdown timer to unlock Level 02',
    ],
  },
  {
    id: 2,
    code: 'LVL 02',
    name: 'Car Race',
    terrain: 'Forest Trail',
    weather: 'Wet / Muddy Track',
    objective: 'Master drift physics on slippery mud and finish in Top 2 against evolving AI.',
    unlockRule: 'Complete Level 01 Time Race',
    weaponFocus: 'Pure Racing & Lateral Drift Control',
    difficulty: 'Moderate',
    accent: 'emerald',
    details: [
      'Dynamic tire grip reduction on wet, muddy forest turns',
      'Genetic Algorithm-trained AI racers optimize cornering speeds',
      'Overtake and block opponents to secure Top 2 placement',
    ],
  },
  {
    id: 3,
    code: 'LVL 03',
    name: 'Car Combat',
    terrain: 'Desert / Urban Combat Zone',
    weather: 'Rainy / Tactical',
    objective: 'Finish in Top 3 while destroying at least 2 aggressive enemy vehicles.',
    unlockRule: 'Finish Top 2 in Level 02',
    weaponFocus: 'Lock-On Bumper Rockets & Ramming',
    difficulty: 'High',
    accent: 'amber',
    details: [
      'Aggressive AI opponents perform PIT maneuvers and side-swipes',
      'Lock onto enemy chassis ahead and fire homing bumper rockets',
      'Balance combat eliminations with race position',
    ],
  },
  {
    id: 4,
    code: 'LVL 04',
    name: 'Final Race',
    terrain: 'Highway Gauntlet',
    weather: 'Night Ops',
    objective: 'Smash through the final lap blockade, survive elite AI, and finish 1st.',
    unlockRule: 'Complete Level 03 Objectives',
    weaponFocus: 'Precision Car Sniper & Heavy Roof Turret',
    difficulty: 'Extreme',
    accent: 'rose',
    details: [
      'Long-range precision turret shots against elite AI defenders',
      'High-speed last-lap enemy roadblock breach',
      'Claim 1st place to earn the Rogue Champion title',
    ],
  },
];

export const CONTROLS = [
  { key: 'W / ↑', action: 'Accelerate', detail: 'Apply forward motor torque' },
  { key: 'S / ↓', action: 'Brake / Reverse', detail: 'Decelerate or reverse' },
  { key: 'A / D', action: 'Steer Left / Right', detail: 'Wheel collider steering angle' },
  { key: 'SPACE', action: 'Drift / Handbrake', detail: 'Lower lateral tire grip for slides' },
  { key: 'MOUSE', action: 'Aim Turret', detail: '360° roof-mounted gun pivot tracking' },
  { key: 'LMB / RMB', action: 'Fire Cannon / Rocket', detail: 'Primary fire & lock-on rocket salvo' },
  { key: 'ESC / TAB', action: 'Pause Menu', detail: 'Audio, sensitivity & level restart' },
];

export const VEHICLES = [
  {
    id: 'sat-1',
    shortName: 'SAT-1',
    name: 'SAT-1 Obsidian',
    classTag: 'Balanced',
    chassisCode: 'CHASSIS: SAT-1 OBSIDIAN // DUAL ROOF TURRET',
    image: './assets/vehicle-sat1.jpg',
    arsenal:
      '360° mouse-tracked dual-barrel roof turret (CombatCarMouseGun), demolition cannon for Level 1 barriers, and lock-on bumper rockets.',
    stats: [
      { label: 'Top Speed', base: 78, upgraded: 95, unit: 'km/h' },
      { label: 'Acceleration', base: 70, upgraded: 90, unit: 'torque' },
      { label: 'Armor & Hull', base: 65, upgraded: 92, unit: 'HP' },
      { label: 'Turret Firepower', base: 74, upgraded: 98, unit: 'DMG' },
      { label: 'Drift Handling', base: 72, upgraded: 89, unit: 'grip' },
    ],
  },
  {
    id: 'sat-2',
    shortName: 'SAT-2',
    name: 'SAT-2 Interceptor',
    classTag: 'Speed Spec',
    chassisCode: 'CHASSIS: SAT-2 INTERCEPTOR // DOUBLE-HEAVY TURRET',
    image: './assets/vehicle-sat2.jpg',
    arsenal:
      'Aerodynamic silver pursuit frame fitted with armored front plating, reinforced all-terrain tyres, and a double-heavy roof turret.',
    stats: [
      { label: 'Top Speed', base: 86, upgraded: 99, unit: 'km/h' },
      { label: 'Acceleration', base: 82, upgraded: 96, unit: 'torque' },
      { label: 'Armor & Hull', base: 68, upgraded: 88, unit: 'HP' },
      { label: 'Turret Firepower', base: 78, upgraded: 94, unit: 'DMG' },
      { label: 'Drift Handling', base: 76, upgraded: 92, unit: 'grip' },
    ],
  },
  {
    id: 'sat-3',
    shortName: 'SAT-3',
    name: 'SAT-3 Camo',
    classTag: 'Off-Road',
    chassisCode: 'CHASSIS: SAT-3 CAMO // HEAVY CANNON',
    image: './assets/vehicle-sat3.jpg',
    arsenal:
      'Tactical forest-camo chassis with front brush-bar bumper, high-traction mud tyres, and a stabilized heavy single-barrel cannon.',
    stats: [
      { label: 'Top Speed', base: 75, upgraded: 92, unit: 'km/h' },
      { label: 'Acceleration', base: 80, upgraded: 95, unit: 'torque' },
      { label: 'Armor & Hull', base: 76, upgraded: 94, unit: 'HP' },
      { label: 'Turret Firepower', base: 80, upgraded: 96, unit: 'DMG' },
      { label: 'Drift Handling', base: 85, upgraded: 98, unit: 'grip' },
    ],
  },
  {
    id: 'sat-4',
    shortName: 'SAT-4',
    name: 'SAT-4 Stealth',
    classTag: 'Heavy Armor',
    chassisCode: 'CHASSIS: SAT-4 STEALTH // TWIN PRECISION BARRELS',
    image: './assets/vehicle-sat4.jpg',
    arsenal:
      'Faceted matte stealth armor with supercharged hood intake and high-caliber twin precision barrels engineered to breach heavy roadblocks.',
    stats: [
      { label: 'Top Speed', base: 72, upgraded: 89, unit: 'km/h' },
      { label: 'Acceleration', base: 68, upgraded: 86, unit: 'torque' },
      { label: 'Armor & Hull', base: 88, upgraded: 100, unit: 'HP' },
      { label: 'Turret Firepower', base: 84, upgraded: 99, unit: 'DMG' },
      { label: 'Drift Handling', base: 66, upgraded: 84, unit: 'grip' },
    ],
  },
];

export const OUTCOME_SCREENS = [
  {
    id: 'victory',
    title: 'Victory',
    subtitle: 'Campaign Complete / Stage Cleared',
    image: './assets/screen-victory.jpg',
    badge: 'CLEAR',
    badgeColor: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/15',
    description: 'Triggered upon meeting all placement and combat objectives and crossing the finish line.',
  },
  {
    id: 'timeout',
    title: 'Time Out',
    subtitle: 'Countdown Expired',
    image: './assets/screen-timeout.jpg',
    badge: 'FAIL — TIME',
    badgeColor: 'text-amber-300 border-amber-500/40 bg-amber-500/15',
    description: 'Triggered in Level 1 Time Race if the clock runs out before destroying all targets.',
  },
  {
    id: 'wrecked',
    title: 'Vehicle Destroyed',
    subtitle: 'Hull Integrity Reached 0%',
    image: './assets/screen-wreck.jpg',
    badge: 'FAIL — WRECKED',
    badgeColor: 'text-rose-300 border-rose-500/40 bg-rose-500/15',
    description: 'Triggered when cumulative collision damage or enemy firepower depletes vehicle health.',
  },
  {
    id: 'defeat',
    title: 'Defeat',
    subtitle: 'Placement Target Missed',
    image: './assets/screen-defeat.jpg',
    badge: 'FAIL — RANK',
    badgeColor: 'text-slate-300 border-slate-500/40 bg-slate-500/15',
    description: 'Triggered in competitive races when finishing behind the required podium threshold.',
  },
];

export const BEHAVIOR_TREE_STATES = [
  {
    priority: 'P1',
    node: 'Hazard & Wall Avoidance',
    condition: 'Forward Raycast detects obstacle < 12m',
    action: 'Compute evasive steering vector & apply corner braking threshold',
    tone: 'amber',
  },
  {
    priority: 'P2',
    node: 'Evasive Defender',
    condition: 'AI Hull Durability < 35%',
    action: 'Break pursuit lock, prioritize clean racing line & defensive weaving',
    tone: 'rose',
  },
  {
    priority: 'P3',
    node: 'Aggressive Pursuer',
    condition: 'Player within front targeting cone & weapon cooldown == 0',
    action: 'Track target with roof turret / bumper rocket & execute attack',
    tone: 'cyan',
  },
  {
    priority: 'P4',
    node: 'GA Waypoint Racing',
    condition: 'Default track traversal state',
    action: 'Follow Genetic Algorithm-evolved speed targets & optimal apex angles',
    tone: 'emerald',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Muhammad Masood Hussain',
    reg: 'CIIT/SP23-BSE-119/ATD',
    role: 'AI & Combat Systems',
    initials: 'MH',
    avatar: './assets/team-masood.jpg',
    avatarPosition: 'object-[50%_35%]',
    portfolioUrl: '',
    modules: [
      'Adaptive Opponent AI (Genetic Algorithm & Behavior Trees)',
      'Vehicle Combat, Projectiles, Rockets & Damage Mechanics',
      'Track Hazards, Breakable Barriers & AI Navigation',
    ],
  },
  {
    name: 'Muhammad Ismail',
    reg: 'CIIT/SP23-BSE-145/ATD',
    role: 'Core Gameplay, Physics & Web Portal',
    initials: 'MI',
    avatar: './assets/team-ismail.jpg',
    avatarPosition: 'object-top',
    portfolioUrl: '',
    modules: [
      'Core Race Flow, Countdown, Checkpoints & Ranking Logic',
      'Player Vehicle Physics, Drift Handling & Turret Controls',
      'Garage Upgrades, Progression Persistence & Game Distribution Portal',
    ],
  },
  {
    name: 'Syed Hammad Raza',
    reg: 'CIIT/SP23-BSE-089/ATD',
    role: 'UI/HUD, Visuals & Documentation',
    initials: 'HR',
    avatar: './assets/team-hammad.jpg',
    avatarPosition: 'object-top',
    portfolioUrl: '',
    modules: [
      'Project Documentation (Scope Proposal, SRS & SDD)',
      'Menus, Garage Interface & Real-Time In-Race HUD',
      'Level Environments, Track Themes & Visual Assets',
    ],
  },
];

export const SYSTEM_SPECS = {
  minimum: [
    'OS: Windows 10 / 11 (64-bit)',
    'CPU: Intel Core i5 (4th Gen) or equivalent',
    'GPU: NVIDIA GTX 750 Ti (DirectX 11)',
    'RAM: 8 GB Memory',
    'Storage: 5 GB available space',
  ],
  recommended: [
    'OS: Windows 10 / 11 (64-bit)',
    'CPU: Intel Core i7 (6th Gen) or higher',
    'GPU: NVIDIA GTX 1050 Ti or higher',
    'RAM: 16 GB Memory',
    'Storage: 5 GB SSD space',
  ],
};
