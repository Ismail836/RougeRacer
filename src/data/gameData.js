export const LEVELS = [
  {
    id: 1,
    code: 'LVL 01',
    name: 'Time Race',
    terrain: 'Timed Obstacle Course',
    weather: '120s Countdown',
    objective: 'Destroy 5 obstacle walls and cross the finish line within 2 minutes.',
    unlockRule: 'Unlocked at start — clears Level 02',
    weaponFocus: 'Roof Turret Cannon (Wall Destruction)',
    difficulty: 'Introductory',
    accent: 'cyan',
    details: [
      'Blast through 5 track obstacle walls along sharp bends and a bridge',
      'Coordinate high-speed steering and aiming before the 120s timer expires',
      'Failing either the 5-wall count or the 2-minute limit triggers a retry',
    ],
  },
  {
    id: 2,
    code: 'LVL 02',
    name: 'Car Race',
    terrain: '3-Lap Circuit',
    weather: 'No Weapons',
    objective: 'Outdrive waypoint-guided AI opponents over 3 laps and finish in 1st place.',
    unlockRule: 'Complete Level 01 — clears Level 03',
    weaponFocus: 'Pure Driving & Drift Control',
    difficulty: 'Moderate',
    accent: 'emerald',
    details: [
      'Pure racing focus with weapon attacks disabled',
      'Compete against Genetic Algorithm-trained AI cars along track waypoints',
      'Finish 1st after 3 laps to qualify and unlock Level 03',
    ],
  },
  {
    id: 3,
    code: 'LVL 03',
    name: 'Car Combat',
    terrain: 'Armed Combat Arena',
    weather: 'Live Combat',
    objective: 'Battle rival AI vehicles under fire and finish with at least 100 race points.',
    unlockRule: 'Finish 1st in Level 02 — clears Level 04',
    weaponFocus: 'Vehicle Turret & Health Damage System',
    difficulty: 'High',
    accent: 'amber',
    details: [
      'Weapons activate once combat begins for both player and AI opponents',
      'Track target hits and vehicle health reduction in real time',
      'Reach 100+ race points to qualify for the Final Race',
    ],
  },
  {
    id: 4,
    code: 'LVL 04',
    name: 'Final Race',
    terrain: 'Championship Gauntlet',
    weather: 'Boosters & Oil Slicks',
    objective: 'Survive track obstacles and AI oil slicks, score 100+ points, and finish 1st.',
    unlockRule: 'Score 100+ pts in Level 03 — Campaign Victory',
    weaponFocus: 'Full Turret Combat + Nitro Boosters',
    difficulty: 'Extreme',
    accent: 'rose',
    details: [
      'Use track nitro boosters for burst acceleration down straights',
      'Evade AI-deployed oil slicks that temporarily reduce tire grip',
      'Requires both 1st place and 100+ race points to win the campaign',
    ],
  },
];

export const CONTROLS = [
  { key: 'W / ↑', action: 'Accelerate', detail: 'Drive forward via wheel colliders' },
  { key: 'S / ↓', action: 'Brake / Reverse', detail: 'Slow down or reverse' },
  { key: 'A / D', action: 'Steer Left / Right', detail: 'Steer around corners & hazards' },
  { key: 'SPACE', action: 'Drift', detail: 'Lower tire grip for tight turns' },
  { key: 'MOUSE', action: 'Aim Turret', detail: 'Track targets with roof weapon' },
  { key: 'LMB', action: 'Fire Weapon', detail: 'Shoot walls & rival vehicles' },
  { key: 'ESC / TAB', action: 'Pause Menu', detail: 'Pause, resume, or retry level' },
];

export const VEHICLES = [
  {
    id: 'sat-1',
    shortName: 'SAT-1',
    name: 'SAT-1 Obsidian',
    classTag: 'Balanced',
    chassisCode: 'SAT-1 OBSIDIAN // SCRIPTABLEOBJECT DATA',
    image: './assets/vehicle-sat1.jpg',
    arsenal: 'Balanced all-rounder from the 7-car garage lineup, pairing steady cornering with a mouse-tracked dual-barrel roof turret.',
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
    chassisCode: 'SAT-2 INTERCEPTOR // SCRIPTABLEOBJECT DATA',
    image: './assets/vehicle-sat2.jpg',
    arsenal: 'High-velocity pursuit frame built for timed runs and 3-lap overtakes, paired with a double-heavy roof turret.',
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
    chassisCode: 'SAT-3 CAMO // SCRIPTABLEOBJECT DATA',
    image: './assets/vehicle-sat3.jpg',
    arsenal: 'Tactical camo chassis tuned for high-grip recovery on oil slicks and sharp bends, fitted with a stabilized roof cannon.',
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
    chassisCode: 'SAT-4 STEALTH // SCRIPTABLEOBJECT DATA',
    image: './assets/vehicle-sat4.jpg',
    arsenal: 'Reinforced armor chassis engineered to absorb sustained AI fire in Level 3 & 4 while dealing high turret damage.',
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
    subtitle: 'Stage / Campaign Cleared',
    image: './assets/screen-victory.jpg',
    badge: 'CLEAR',
    badgeColor: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/15',
    description: 'Displayed when level objectives are met, unlocking the next campaign stage.',
  },
  {
    id: 'timeout',
    title: 'Time Out',
    subtitle: 'Level 1 Countdown Expired',
    image: './assets/screen-timeout.jpg',
    badge: 'FAIL — TIME',
    badgeColor: 'text-amber-300 border-amber-500/40 bg-amber-500/15',
    description: 'Triggered in Level 1 if the 2-minute timer hits zero before finishing.',
  },
  {
    id: 'wrecked',
    title: 'Wrecked',
    subtitle: 'Vehicle Health <= 0',
    image: './assets/screen-wreck.jpg',
    badge: 'FAIL — HULL',
    badgeColor: 'text-rose-300 border-rose-500/40 bg-rose-500/15',
    description: 'Triggered when incoming combat damage depletes vehicle health to zero.',
  },
  {
    id: 'defeat',
    title: 'Defeat',
    subtitle: 'Objective Threshold Missed',
    image: './assets/screen-defeat.jpg',
    badge: 'FAIL — GOAL',
    badgeColor: 'text-slate-300 border-slate-500/40 bg-slate-500/15',
    description: 'Displayed when finishing outside 1st place or below the 100-point goal.',
  },
];

export const COMBAT_FSM_STATES = [
  {
    code: 'S1',
    state: 'Racing',
    trigger: 'Default state & after Reloading cycle',
    action: 'Follow track waypoints via GA-trained neural steering & throttle',
    tone: 'emerald',
  },
  {
    code: 'S2',
    state: 'Attacking',
    trigger: 'Target in sensor sight & weapon ready',
    action: 'Lead-aim turret, fire projectile, then trigger Reloading to Racing',
    tone: 'cyan',
  },
  {
    code: 'S3',
    state: 'Wrecked',
    trigger: 'Vehicle Health <= 0 from combat damage',
    action: 'Disable active driving/combat until Car Respawned or Race Ended',
    tone: 'rose',
  },
];

export const ONION_LAYERS = [
  { layer: 'Domain', detail: 'Health, damage, objectives & level unlock rules' },
  { layer: 'Application', detail: 'Race manager, AI combat FSM, timers & upgrades' },
  { layer: 'Infrastructure', detail: 'Unity 6 physics, GA weights, PlayerPrefs & JSON saves' },
  { layer: 'Presentation', detail: 'Main menu, 7-car garage, HUD & result screens' },
];

export const SUPERVISOR = {
  name: 'Dr. Ibtisam Gul',
  title: 'Project Supervisor',
  department: 'Dept. of Computer Science • CUI Abbottabad',
  avatar: './assets/supervisor-ibtisam.jpg',
  avatarPosition: 'object-top',
  portfolioUrl: '',
};

export const TEAM_MEMBERS = [
  {
    name: 'M. Masood Hussain',
    reg: 'CIIT/SP23-BSE-119/ATD',
    role: 'AI & Combat Systems',
    initials: 'MH',
    avatar: './assets/team-masood.jpg',
    avatarPosition: 'object-[50%_35%]',
    portfolioUrl: '',
    modules: [
      'GA-trained neural driving controller & waypoint navigation',
      '3-state Combat FSM (Racing, Attacking, Wrecked) & lead aiming',
      'Projectile collision, vehicle damage & oil-slick hazards',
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
      'Race manager, countdown, timers, objectives & lap tracking',
      'Vehicle physics, drift handling, boosters & mouse-aim turret',
      'ScriptableObject car data, saved unlocks & PC release portal',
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
      'Main menu, 7-car garage UI, level selection & live HUD',
      '4-stage track environments, obstacles & visual effects',
      'SRS, SDD & Final Year Project thesis documentation',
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
