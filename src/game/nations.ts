import type {
  NationAlertStage,
  NationArchitecturalTier,
  NationArsenalSpec,
  NationId,
  NationStatus,
} from './types';

export const NATION_BASE_GARRISON_SOLDIERS = 150;

export function computeNationGarrisonSpec(militaryPower: number): NationArsenalSpec & {
  soldierCount: number;
  enemyHpMult: number;
  samSalvoCount: number;
  manpowerPool: number;
  strategicMissilesReady: number;
} {
  const clamped = Math.max(1.0, Math.min(2.5, militaryPower));
  const isSuperpower = clamped >= 2.2;
  const tankCount = isSuperpower ? 14 : clamped >= 1.85 ? 8 : clamped >= 1.65 ? 6 : clamped >= 1.45 ? 4 : 3;
  const apcCount = isSuperpower ? 16 : clamped >= 1.8 ? 10 : clamped >= 1.55 ? 8 : 6;
  const mlrsCount = isSuperpower ? 6 : clamped >= 1.75 ? 4 : clamped >= 1.5 ? 3 : 2;
  const samBatteryCount = isSuperpower ? 6 : clamped >= 1.7 ? 4 : clamped >= 1.45 ? 3 : 2;
  const aircraftCount = isSuperpower ? 12 : clamped >= 1.85 ? 8 : clamped >= 1.6 ? 6 : clamped >= 1.4 ? 4 : 3;
  const manpowerPool = isSuperpower ? 1_000_000 : Math.round(120_000 + clamped * 45_000);
  const strategicMissilesReady = isSuperpower ? 64 : Math.round(10 + clamped * 6);
  const arsenalPower = Math.round(
    (isSuperpower ? 420 : NATION_BASE_GARRISON_SOLDIERS * 1.2) +
      tankCount * 45 +
      apcCount * 22 +
      mlrsCount * 55 +
      samBatteryCount * 50 +
      aircraftCount * 75 +
      (isSuperpower ? strategicMissilesReady * 18 : 0),
  );
  return {
    baseGarrisonSoldiers: NATION_BASE_GARRISON_SOLDIERS,
    soldierCount: NATION_BASE_GARRISON_SOLDIERS,
    tankCount,
    apcCount,
    mlrsCount,
    samBatteryCount,
    aircraftCount,
    arsenalPower,
    manpowerPool,
    strategicMissilesReady,
    enemyHpMult: Number(Math.min(1.95, 0.85 + clamped * 0.34).toFixed(2)),
    samSalvoCount: isSuperpower ? 5 : clamped >= 1.7 ? 3 : 2,
  };
}

export interface NationSpec {
  id: NationId;
  nameAr: string;
  code: string;
  tier: NationArchitecturalTier;
  palacePos: [number, number, number];
  welcomeGatePos: [number, number, number];
  borderPos: [number, number, number];
  borderRotationY: number;
  samPos: [number, number, number];
  accentHex: number;
  secondaryHex: number;
  towerHeightScale: number;
  palaceMaxHp: number;
  militaryPower: number; // Relative to player (1.40 - 2.45; superpowers 2.25 - 2.45)
  flagColors: [string, string, string];
  flagStyle:
    | 'tricolor_h'
    | 'tricolor_v'
    | 'bicolor_crescent'
    | 'stripes_canton'
    | 'eu_stars'
    | 'israel'
    | 'saudi'
    | 'uae'
    | 'iraq_style'
    | 'china'
    | 'qatar'
    | 'bahrain'
    | 'russia'
    | 'north_korea';
}

/**
 * 13 distinct fortified nations arranged beyond Iraq's borders with >= 500m clear separation
 * between every pair of nations and >= 500m separation from Iraq's City & Desert Mega-Base.
 * All compounds lie west of the Eastern Ocean (x <= 120) on dry terrain and within 4.2km Desert Tunnel range.
 */
export const NATION_SPECS: ReadonlyArray<NationSpec> = [
  // NORTH ROW 1 (z = -1080) — 530m north of City perimeter (-440), 560m edge-to-edge X gap
  {
    id: 'ir',
    nameAr: 'إيران',
    code: 'IR',
    tier: 'historic_imperial',
    palacePos: [0, 0, -1080],
    welcomeGatePos: [0, 0.04, -1036],
    borderPos: [0, 0.04, -520],
    borderRotationY: 0,
    samPos: [68, 0.04, -1032],
    accentHex: 0x0d9488,
    secondaryHex: 0xd97706,
    towerHeightScale: 0.94,
    palaceMaxHp: 2100,
    militaryPower: 1.65,
    flagColors: ['#239f40', '#ffffff', '#da0000'],
    flagStyle: 'tricolor_h',
  },
  {
    id: 'sy',
    nameAr: 'سوريا',
    code: 'SY',
    tier: 'historic_imperial',
    palacePos: [-800, 0, -1080],
    welcomeGatePos: [-800, 0.04, -1036],
    borderPos: [-800, 0.04, -520],
    borderRotationY: 0,
    samPos: [-732, 0.04, -1032],
    accentHex: 0xc2b280,
    secondaryHex: 0x991b1b,
    towerHeightScale: 0.82,
    palaceMaxHp: 1750,
    militaryPower: 1.4,
    flagColors: ['#ce1126', '#ffffff', '#111827'],
    flagStyle: 'tricolor_h',
  },
  {
    id: 'il',
    nameAr: 'إسرائيل',
    code: 'IL',
    tier: 'luxury_modern',
    palacePos: [-1600, 0, -1080],
    welcomeGatePos: [-1600, 0.04, -1036],
    borderPos: [-1440, 0.04, -760],
    borderRotationY: Math.PI * 0.25,
    samPos: [-1532, 0.04, -1032],
    accentHex: 0x0284c7,
    secondaryHex: 0xf1f5f9,
    towerHeightScale: 1.22,
    palaceMaxHp: 2350,
    militaryPower: 1.88,
    flagColors: ['#ffffff', '#0038b8', '#ffffff'],
    flagStyle: 'israel',
  },
  {
    id: 'eu',
    nameAr: 'أوروبا',
    code: 'EU',
    tier: 'luxury_modern',
    palacePos: [-2400, 0, -1080],
    welcomeGatePos: [-2400, 0.04, -1036],
    borderPos: [-2220, 0.04, -760],
    borderRotationY: Math.PI * 0.22,
    samPos: [-2332, 0.04, -1032],
    accentHex: 0x1d4ed8,
    secondaryHex: 0xe2e8f0,
    towerHeightScale: 1.28,
    palaceMaxHp: 2200,
    militaryPower: 1.78,
    flagColors: ['#003399', '#ffcc00', '#1e40af'],
    flagStyle: 'eu_stars',
  },

  // NORTH ROW 2 (z = -1860) — Superpower Axis (China, USA, Russia, North Korea)
  {
    id: 'cn',
    nameAr: 'الصين',
    code: 'CN',
    tier: 'superpower',
    palacePos: [0, 0, -1860],
    welcomeGatePos: [0, 0.04, -1816],
    borderPos: [0, 0.04, -1580],
    borderRotationY: 0,
    samPos: [68, 0.04, -1812],
    accentHex: 0xb91c1c,
    secondaryHex: 0xfbbf24,
    towerHeightScale: 1.75,
    palaceMaxHp: 4200,
    militaryPower: 2.35,
    flagColors: ['#de2910', '#ffde00', '#de2910'],
    flagStyle: 'china',
  },
  {
    id: 'us',
    nameAr: 'أمريكا',
    code: 'US',
    tier: 'superpower',
    palacePos: [-800, 0, -1860],
    welcomeGatePos: [-800, 0.04, -1816],
    borderPos: [-800, 0.04, -1580],
    borderRotationY: 0,
    samPos: [-732, 0.04, -1812],
    accentHex: 0x2563eb,
    secondaryHex: 0xf8fafc,
    towerHeightScale: 1.85,
    palaceMaxHp: 4400,
    militaryPower: 2.45,
    flagColors: ['#b22234', '#ffffff', '#3c3b6e'],
    flagStyle: 'stripes_canton',
  },
  {
    id: 'ru',
    nameAr: 'روسيا',
    code: 'RU',
    tier: 'superpower',
    palacePos: [-1600, 0, -1860],
    welcomeGatePos: [-1600, 0.04, -1816],
    borderPos: [-1600, 0.04, -1580],
    borderRotationY: 0,
    samPos: [-1532, 0.04, -1812],
    accentHex: 0x1e3a8a,
    secondaryHex: 0xdc2626,
    towerHeightScale: 1.8,
    palaceMaxHp: 4300,
    militaryPower: 2.4,
    flagColors: ['#ffffff', '#0039a6', '#d52b1e'],
    flagStyle: 'russia',
  },
  {
    id: 'kp',
    nameAr: 'كوريا الشمالية',
    code: 'KP',
    tier: 'superpower',
    palacePos: [-2400, 0, -1860],
    welcomeGatePos: [-2400, 0.04, -1816],
    borderPos: [-2400, 0.04, -1580],
    borderRotationY: 0,
    samPos: [-2332, 0.04, -1812],
    accentHex: 0x991b1b,
    secondaryHex: 0x1d4ed8,
    towerHeightScale: 1.72,
    palaceMaxHp: 4100,
    militaryPower: 2.25,
    flagColors: ['#024fa2', '#ffffff', '#ed1c27'],
    flagStyle: 'north_korea',
  },

  // WEST CORRIDOR — >= 508m west of Iraq City & 300,000 m² Desert Mega-Base
  {
    id: 'eg',
    nameAr: 'مصر',
    code: 'EG',
    tier: 'historic_imperial',
    palacePos: [-1140, 0, -240],
    welcomeGatePos: [-1140, 0.04, -196],
    borderPos: [-580, 0.04, -240],
    borderRotationY: Math.PI / 2,
    samPos: [-1072, 0.04, -192],
    accentHex: 0xd4a359,
    secondaryHex: 0xf3e8d2,
    towerHeightScale: 0.94,
    palaceMaxHp: 1950,
    militaryPower: 1.55,
    flagColors: ['#ce1126', '#ffffff', '#111827'],
    flagStyle: 'tricolor_h',
  },
  {
    id: 'af',
    nameAr: 'أفريقيا',
    code: 'AF',
    tier: 'historic_imperial',
    palacePos: [-1140, 0, 560],
    welcomeGatePos: [-1140, 0.04, 604],
    borderPos: [-580, 0.04, 560],
    borderRotationY: Math.PI / 2,
    samPos: [-1072, 0.04, 608],
    accentHex: 0xb45309,
    secondaryHex: 0x15803d,
    towerHeightScale: 0.88,
    palaceMaxHp: 1850,
    militaryPower: 1.48,
    flagColors: ['#007a4d', '#ffb612', '#de3831'],
    flagStyle: 'tricolor_h',
  },
  {
    id: 'sa',
    nameAr: 'السعودية',
    code: 'SA',
    tier: 'luxury_modern',
    palacePos: [-1940, 0, 160],
    welcomeGatePos: [-1940, 0.04, 204],
    borderPos: [-1540, 0.04, 160],
    borderRotationY: Math.PI / 2,
    samPos: [-1872, 0.04, 208],
    accentHex: 0x15803d,
    secondaryHex: 0xfef3c7,
    towerHeightScale: 1.42,
    palaceMaxHp: 2300,
    militaryPower: 1.82,
    flagColors: ['#006c35', '#ffffff', '#006c35'],
    flagStyle: 'saudi',
  },

  // SOUTH GULF CORRIDOR — >= 520m south of 300,000 m² Desert Mega-Base (z = 970)
  {
    id: 'kw',
    nameAr: 'الكويت',
    code: 'KW',
    tier: 'historic_imperial',
    palacePos: [0, 0, 1600],
    welcomeGatePos: [0, 0.04, 1644],
    borderPos: [0, 0.04, 1140],
    borderRotationY: 0,
    samPos: [68, 0.04, 1648],
    accentHex: 0x0f766e,
    secondaryHex: 0xe7dcc8,
    towerHeightScale: 1.0,
    palaceMaxHp: 1800,
    militaryPower: 1.5,
    flagColors: ['#007a3d', '#ffffff', '#ce1126'],
    flagStyle: 'tricolor_h',
  },
  {
    id: 'bh',
    nameAr: 'البحرين',
    code: 'BH',
    tier: 'historic_imperial',
    palacePos: [-800, 0, 1600],
    welcomeGatePos: [-800, 0.04, 1644],
    borderPos: [-800, 0.04, 1140],
    borderRotationY: 0,
    samPos: [-732, 0.04, 1648],
    accentHex: 0xbe123c,
    secondaryHex: 0xfef2f2,
    towerHeightScale: 0.98,
    palaceMaxHp: 1780,
    militaryPower: 1.46,
    flagColors: ['#ffffff', '#ce1126', '#ce1126'],
    flagStyle: 'bahrain',
  },
  {
    id: 'ae',
    nameAr: 'الإمارات',
    code: 'AE',
    tier: 'luxury_modern',
    palacePos: [-1600, 0, 1600],
    welcomeGatePos: [-1600, 0.04, 1644],
    borderPos: [-1440, 0.04, 1220],
    borderRotationY: -Math.PI * 0.22,
    samPos: [-1532, 0.04, 1648],
    accentHex: 0xd97706,
    secondaryHex: 0xf8fafc,
    towerHeightScale: 1.58,
    palaceMaxHp: 2350,
    militaryPower: 1.84,
    flagColors: ['#00732f', '#ffffff', '#111827'],
    flagStyle: 'uae',
  },
  {
    id: 'qa',
    nameAr: 'قطر',
    code: 'QA',
    tier: 'luxury_modern',
    palacePos: [0, 0, 2380],
    welcomeGatePos: [0, 0.04, 2424],
    borderPos: [0, 0.04, 2040],
    borderRotationY: 0,
    samPos: [68, 0.04, 2428],
    accentHex: 0x881337,
    secondaryHex: 0xf8fafc,
    towerHeightScale: 1.36,
    palaceMaxHp: 2150,
    militaryPower: 1.7,
    flagColors: ['#ffffff', '#8a1538', '#8a1538'],
    flagStyle: 'qatar',
  },
];

export function computeAlertStageFromEscalation(level: number): NationAlertStage {
  if (level >= 100) return 'total_war';
  if (level >= 70) return 'skirmish';
  if (level >= 35) return 'alert';
  return 'peace';
}

export function createInitialNations(): NationStatus[] {
  return NATION_SPECS.map((s) => {
    const spec = computeNationGarrisonSpec(s.militaryPower);
    return {
      id: s.id,
      nameAr: s.nameAr,
      code: s.code,
      tier: s.tier,
      atWar: false,
      escalationLevel: 0,
      alertStage: 'peace',
      allied: false,
      securityCoordinated: false,
      wallsIntact: 16,
      wallsTotal: 16,
      palaceHp: s.palaceMaxHp,
      palaceMaxHp: s.palaceMaxHp,
      militaryPower: s.militaryPower,
      presidentWelcoming: false,
      manpowerPool: spec.manpowerPool,
      strategicMissilesReady: spec.strategicMissilesReady,
      arsenal: {
        baseGarrisonSoldiers: spec.baseGarrisonSoldiers,
        tankCount: spec.tankCount,
        apcCount: spec.apcCount,
        mlrsCount: spec.mlrsCount,
        samBatteryCount: spec.samBatteryCount,
        aircraftCount: spec.aircraftCount,
        arsenalPower: spec.arsenalPower,
        manpowerPool: spec.manpowerPool,
        strategicMissilesReady: spec.strategicMissilesReady,
      },
    };
  });
}

export function getNationSpec(id: NationId): NationSpec {
  return NATION_SPECS.find((n) => n.id === id) ?? NATION_SPECS[0];
}

export function setNationWarState(
  nations: NationStatus[],
  nationId: NationId,
  atWar: boolean,
): NationStatus[] {
  return nations.map((n) =>
    n.id === nationId
      ? {
          ...n,
          atWar,
          escalationLevel: atWar ? 100 : 0,
          alertStage: atWar ? 'total_war' : 'peace',
          allied: atWar ? false : n.allied,
          securityCoordinated: atWar ? false : n.securityCoordinated,
          presidentWelcoming: atWar ? false : n.presidentWelcoming,
        }
      : n,
  );
}

/**
 * Applies limited-strike / intelligence-action escalation without immediately forcing Total War.
 * Escalates smoothly: peace (<35) -> alert (35..69) -> localized skirmish (70..99) -> total_war (100).
 */
export function applyNationLimitedStrikeEscalation(
  nations: NationStatus[],
  nationId: NationId,
  deltaEscalation: number,
): {
  nextNations: NationStatus[];
  becameAlert: boolean;
  becameSkirmish: boolean;
  becameTotalWar: boolean;
  nation: NationStatus | null;
} {
  let becameAlert = false;
  let becameSkirmish = false;
  let becameTotalWar = false;
  let updated: NationStatus | null = null;
  const delta = Math.max(0, Math.round(deltaEscalation));

  const nextNations = nations.map((n) => {
    if (n.id !== nationId) return n;
    const prevStage = n.alertStage ?? (n.atWar ? 'total_war' : 'peace');
    const prevLevel = n.atWar ? 100 : (n.escalationLevel ?? 0);
    const nextLevel = Math.min(100, prevLevel + delta);
    const nextStage = computeAlertStageFromEscalation(nextLevel);
    const nextWar = n.atWar || nextStage === 'total_war';

    if (prevStage === 'peace' && nextStage === 'alert') becameAlert = true;
    if ((prevStage === 'peace' || prevStage === 'alert') && nextStage === 'skirmish') {
      becameSkirmish = true;
    }
    if (!n.atWar && nextWar) becameTotalWar = true;

    const next: NationStatus = {
      ...n,
      atWar: nextWar,
      escalationLevel: nextWar ? 100 : nextLevel,
      alertStage: nextWar ? 'total_war' : nextStage,
      allied: nextStage === 'skirmish' || nextWar ? false : n.allied,
      securityCoordinated: nextStage !== 'peace' ? false : n.securityCoordinated,
      presidentWelcoming: nextStage !== 'peace' ? false : n.presidentWelcoming,
    };
    updated = next;
    return next;
  });

  return {
    nextNations,
    becameAlert,
    becameSkirmish,
    becameTotalWar,
    nation: updated,
  };
}

export function coordinateNationSecurity(
  nations: NationStatus[],
  nationId: NationId,
): {
  nextNations: NationStatus[];
  newlyCoordinated: boolean;
  targetNation: NationStatus | null;
} {
  let newlyCoordinated = false;
  let targetNation: NationStatus | null = null;
  const nextNations = nations.map((n) => {
    if (n.id !== nationId) return n;
    if (n.atWar) {
      targetNation = n;
      return n;
    }
    if (!n.securityCoordinated) {
      newlyCoordinated = true;
    }
    const updated: NationStatus = {
      ...n,
      allied: true,
      securityCoordinated: true,
    };
    targetNation = updated;
    return updated;
  });
  return { nextNations, newlyCoordinated, targetNation };
}

export function canLaunchDiplomaticConvoy(
  nations: ReadonlyArray<NationStatus>,
  dest: NationId | 'home',
): boolean {
  if (dest === 'home') return true;
  const target = nations.find((n) => n.id === dest);
  return Boolean(target && !target.atWar);
}

/**
 * Peace-time upgrade discount: upgrading arsenal & forces during peace costs 20% less.
 */
export function getPeaceUpgradeCostMultiplier(anyWarDeclared: boolean): number {
  return anyWarDeclared ? 1.0 : 0.8;
}
