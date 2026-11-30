import {
  NATION_BASE_GARRISON_SOLDIERS,
  NATION_SPECS,
  computeNationGarrisonSpec,
  type NationSpec,
} from './nations';
export { NATION_BASE_GARRISON_SOLDIERS, computeNationGarrisonSpec };
import type {
  AirDefenseAxis,
  AirDefenseRigKind,
  AirportSpec,
  AlliedForceBranch,
  BattleDoctrinePhase,
  BinocularStage,
  CaptureSectorState,
  CarrierDeploymentZoneId,
  CommanderTacticalOrder,
  DesignatedStrikeTarget,
  EmbassyDefensePool,
  EmbassyId,
  EmbassyStatus,
  EnemyArchetypeConfig,
  EnemyCaptureStatus,
  EnemyMissileKind,
  EnemyType,
  EnemyUnitProfile,
  FirearmId,
  FirearmStats,
  InfraId,
  InfraStatus,
  NationArsenalSpec,
  NationBridgeSpec,
  NationBridgeState,
  NationId,
  NationStatus,
  NationTacticalStatus,
  ParadeCustomConfig,
  ParadeMode,
  PendingPresidentTransfer,
  PlayerJetConfig,
  PlayerJetType,
  SubmarineState,
  PresidentDealPreset,
  ReinforcementDeliveryMode,
  ReserveBattalionId,
  ReserveDeploySelection,
  SecretSupportArsenalId,
  SquadBriefingAssignment,
  SquadMissionTarget,
  SupportOpId,
  TankOrder,
  TimeOfDay,
  TroopBranchFilter,
  UndergroundTunnelPhase,
  UpgradeState,
  WeaponStats,
  WeaponType,
  WeatherType,
} from './types';

export const MAX_BASE_HP = 100;
export const MIN_SHIELDED_HP = 15;
export const RADAR_MAX_RANGE = 480;
export const NUKE_COOLDOWN_SECONDS = 24;
export const NUKE_BLAST_RADIUS = 95;
export const SLEEPER_CELL_COOLDOWN = 20;
export const REINFORCE_SOLDIER_BATCH = 50;
export const MAX_ALLIED_SOLDIERS = 1200;
export const INITIAL_GARRISON_SOLDIERS = 500;
export const PROFESSIONAL_RESERVE_SOLDIERS = 300;
export const MAX_ENEMY_SOLDIERS = 800;
export const MAX_STRATEGIC_FORCE_POOL = 1_000_000;
export const SPECIAL_INTEL_SQUAD_SIZE = 6;
export const BINOCULAR_STAGES: ReadonlyArray<{
  stage: BinocularStage;
  rangeKm: number;
  fov: number;
  farClip: number;
  label: string;
}> = [
  { stage: 0, rangeKm: 0, fov: 58, farClip: 2400, label: 'عادي' },
  { stage: 1, rangeKm: 20, fov: 18, farClip: 3200, label: '20 كم' },
  { stage: 2, rangeKm: 150, fov: 7.5, farClip: 4000, label: '150 كم' },
  { stage: 3, rangeKm: 580, fov: 2.8, farClip: 4800, label: '580 كم' },
];
export const TRAINING_GRADUATION_INTERVAL = 14;
export const EMBASSY_FENCE_HALF_W = 14.5;
export const EMBASSY_FENCE_HALF_D = 11.5;

export const CITY_AREA_SQM = 600_000;
export const TRAINING_BASE_AREA_SQM = 300_000;
export const WORLD_PLAYABLE_BOUNDS = {
  minX: -2820,
  maxX: 460,
  minZ: -2150,
  maxZ: 2650,
} as const;

export const FORTIFIED_DESERT_REGION = {
  minX: -512,
  maxX: 102,
  minZ: 450,
  maxZ: 970,
} as const;

export const IRAQ_CITY_BOUNDS = {
  minX: -410,
  maxX: 140,
  minZ: -440,
  maxZ: 380,
} as const;

export const IRAQ_BORDER_PERIMETER = {
  minX: -425,
  maxX: 128,
  minZ: -455,
  maxZ: 970,
  wallHeight: 14.5,
} as const;

export const NATION_COMPOUND_HALF_W = 120;
export const NATION_COMPOUND_HALF_D = 110;
export const MIN_NATION_GAP_METERS = 500;

export const SUPPORT_OP_COOLDOWNS: Record<SupportOpId, number> = {
  reinforce_50: 26,
  swarm_drones: 16,
  paratroopers: 20,
  ew_jam: 18,
  naval_barrage: 15,
  artillery_barrage: 18,
  joint_strike: 14,
  desert_tunnels: 12,
};

export const UNIFIED_FIGHTER_CODE = 'F-IQ22';
export const DESERT_TUNNEL_MAX_RANGE = 4200;

/**
 * Massive 300,000 m² (600m x 500m) Fortified Desert Mega-Base housing ~500 soldiers,
 * high concrete perimeter walls, guard watchtowers, command tents, armor parks & missile tunnels.
 */
export const FORTIFIED_TRAINING_BASE = {
  centerX: -205,
  centerZ: 710,
  minX: -505,
  maxX: 95,
  minZ: 460,
  maxZ: 960,
  gateMinX: -221,
  gateMaxX: -189,
  gateZ: 460,
  wallHeight: 14.0,
  apronCenterX: -205,
  apronCenterZ: 885,
  apronWidth: 260,
  apronDepth: 42,
  parkedJets: [
    [-265, 0.04, 885] as [number, number, number],
    [-205, 0.04, 885] as [number, number, number],
    [-145, 0.04, 885] as [number, number, number],
  ],
  trainingCommanderPos: [-205, 0.04, 590] as [number, number, number],
} as const;

export const DESERT_TUNNEL_SPECS: ReadonlyArray<{
  id: string;
  code: string;
  position: [number, number, number];
}> = [
  { id: 'tunnel_west', code: 'SILO-01', position: [-355, 0.04, 710] },
  { id: 'tunnel_east', code: 'SILO-02', position: [-35, 0.04, 710] },
  { id: 'tunnel_south', code: 'SILO-03', position: [-165, 0.04, 815] },
];

export const MEGA_BASE_GATE_SPEC = {
  centerX: -205,
  gateZ: 460,
  halfW: 16,
  openRadius: 20,
} as const;

export function isPointNearMegaBaseGate(
  x: number,
  z: number,
  radius = MEGA_BASE_GATE_SPEC.openRadius,
): boolean {
  return (
    Math.hypot(x - MEGA_BASE_GATE_SPEC.centerX, z - MEGA_BASE_GATE_SPEC.gateZ) <= radius
  );
}

/**
 * Massive Secret Underground Bunker Tunnel Complex running beneath the Mega-Base
 * and emerging outside the North Perimeter Wall (x = -312..-272, z = 385..740).
 */
export const SECRET_UNDERGROUND_TUNNEL = {
  centerX: -292,
  minX: -312,
  maxX: -272,
  portalHalfW: 11.5,
  floorY: -7.6,
  ceilingY: -0.9,
  southPortalTopZ: 740,
  southRampEndZ: 692,
  hallMinZ: 435,
  hallMaxZ: 692,
  northRampEndZ: 435,
  northPortalTopZ: 385,
  southDoorZ: 736,
  northDoorZ: 389,
  interiorMlrsStations: [
    [-304.2, -7.56, 635] as [number, number, number],
    [-304.2, -7.56, 595] as [number, number, number],
    [-304.2, -7.56, 555] as [number, number, number],
  ],
  interiorSamStations: [
    [-304.2, -7.56, 515] as [number, number, number],
    [-304.2, -7.56, 478] as [number, number, number],
    [-280.2, -7.56, 465] as [number, number, number],
  ],
  interiorVehicleStations: [
    [-303.5, -7.56, 668] as [number, number, number],
    [-280.5, -7.56, 510] as [number, number, number],
    [-280.5, -7.56, 488] as [number, number, number],
  ],
  interiorMissilePadZs: [652, 608, 562, 524] as const,
} as const;

export const TUNNEL_INTERIOR_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  // East bay: Ballistic gantry pedestals (-284.2..-275.5)
  ...SECRET_UNDERGROUND_TUNNEL.interiorMissilePadZs.map((pz) => ({
    minX: -285.2,
    maxX: -274.2,
    minZ: pz - 4.2,
    maxZ: pz + 4.2,
    kind: 'training_wall' as const,
  })),
  // West bay: 8x8 MLRS + SAM TELARs (-308.5..-300.5)
  ...[668, 635, 595, 555, 515, 478].map((pz) => ({
    minX: -308.5,
    maxX: -300.2,
    minZ: pz - 5.2,
    maxZ: pz + 5.2,
    kind: 'training_wall' as const,
  })),
  // East north bay: SAM & Armored vehicles (-284.5..-275.5)
  ...[510, 488, 465].map((pz) => ({
    minX: -284.8,
    maxX: -275.2,
    minZ: pz - 4.0,
    maxZ: pz + 4.0,
    kind: 'training_wall' as const,
  })),
];

export const INTEL_BASE_FORTIFICATION = {
  minX: -32.0,
  maxX: 32.0,
  minZ: 3.0,
  maxZ: 59.0,
  wallHeight: 5.4,
  wallThick: 1.6,
  gateCenterX: 0,
  gateZ: 3.0,
  gateHalfW: 5.5,
  openRadius: 15.0,
  watchtowers: [
    [-31.2, 4.4] as [number, number],
    [31.2, 4.4] as [number, number],
    [-31.2, 57.6] as [number, number],
    [31.2, 57.6] as [number, number],
  ],
} as const;

export function isPointNearIntelBaseGate(
  x: number,
  z: number,
  radius = INTEL_BASE_FORTIFICATION.openRadius,
): boolean {
  return (
    Math.hypot(x - INTEL_BASE_FORTIFICATION.gateCenterX, z - INTEL_BASE_FORTIFICATION.gateZ) <= radius
  );
}

export const INTEL_BASE_WALL_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  // North concrete perimeter left/right of 11m open Security Checkpoint Gate (x=-5.5..+5.5, z=3.0)
  { minX: -32.8, maxX: -5.5, minZ: 2.2, maxZ: 3.8, kind: 'our_wall' },
  { minX: 5.5, maxX: 32.8, minZ: 2.2, maxZ: 3.8, kind: 'our_wall' },
  // West, East & South concrete perimeter walls enclosing Intelligence + HQ + Advisors Complex
  { minX: -32.8, maxX: -31.2, minZ: 2.2, maxZ: 59.8, kind: 'our_wall' },
  { minX: 31.2, maxX: 32.8, minZ: 2.2, maxZ: 59.8, kind: 'our_wall' },
  { minX: -32.8, maxX: 32.8, minZ: 58.2, maxZ: 59.8, kind: 'our_wall' },
  // Guard checkpoint booth flanking the open entrance gate (clear of x=-5.5..+5.5 and player spawn at (0,4))
  { minX: -9.8, maxX: -6.2, minZ: 4.0, maxZ: 6.4, kind: 'our_wall' },
  { minX: 6.2, maxX: 9.8, minZ: 4.0, maxZ: 6.4, kind: 'our_wall' },
  // Outer anti-ram HESCO / Jersey chicane bastions flanking approach corridor (leaves x=-6.8..+6.8 open)
  { minX: -12.6, maxX: -6.8, minZ: -1.8, maxZ: 0.4, kind: 'our_wall' },
  { minX: 6.8, maxX: 12.6, minZ: -1.8, maxZ: 0.4, kind: 'our_wall' },
];

export const CITY_GUARD_LIMIT = 5;
export const CITY_AIR_DEFENSE_ENABLED = false;

export function isCityZone(x: number, z: number): boolean {
  return x >= -425 && x <= 135 && z >= -450 && z < 455;
}

export const ALLIED_TANK_STATIONS: ReadonlyArray<[number, number, number]> = [
  // All 10 Abrams Tanks stationed strictly inside the Southern Desert Mega-Base (0 tanks in the city)
  [-365, 0.04, 510],
  [-335, 0.04, 510],
  [-305, 0.04, 510],
  [-275, 0.04, 510],
  [-135, 0.04, 510],
  [-105, 0.04, 510],
  [-75, 0.04, 510],
  [-45, 0.04, 510],
  [-365, 0.04, 534],
  [-45, 0.04, 534],
];

export const ALLIED_HUMVEE_STATIONS: ReadonlyArray<[number, number, number]> = [
  [-15, 0.04, -22],
  [15, 0.04, -22],
  // 6 Desert Mega-Base Armored Humvees staged inside North Apron
  [-335, 0.04, 488],
  [-295, 0.04, 488],
  [-255, 0.04, 488],
  [-155, 0.04, 488],
  [-115, 0.04, 488],
  [-75, 0.04, 488],
];

export const ALLIED_MLRS_STATIONS: ReadonlyArray<[number, number, number]> = [
  [-385, 0.04, 548],
  [-355, 0.04, 548],
  [-55, 0.04, 548],
  [-25, 0.04, 548],
];

export const DESERT_RESERVE_SAM_POSITIONS: ReadonlyArray<[number, number, number]> = [
  [-470, 0.04, 492],
  [60, 0.04, 492],
  [-470, 0.04, 920],
  [60, 0.04, 920],
];

export const BALLISTIC_TEL_STATIONS: ReadonlyArray<{
  id: string;
  code: string;
  position: [number, number, number];
  yaw: number;
}> = [
  { id: 'tel_1', code: 'TEL-01', position: [-325, 0.04, 785], yaw: 0 },
  { id: 'tel_2', code: 'TEL-02', position: [-295, 0.04, 785], yaw: 0 },
  { id: 'tel_3', code: 'TEL-03', position: [-95, 0.04, 785], yaw: 0 },
  { id: 'tel_4', code: 'TEL-04', position: [-65, 0.04, 785], yaw: 0 },
];

export const AIR_DEFENSE_BATTERY_SPECS: ReadonlyArray<{
  id: string;
  code: string;
  kind: AirDefenseRigKind;
  position: [number, number, number];
  yaw: number;
}> = [
  { id: 'ad_telar_nw', code: 'SAM-8X8-W', kind: 'sam_telar_8x8', position: [-250, 0.04, 474], yaw: 0 },
  { id: 'ad_patriot_ne', code: 'PAT-CAMO-E', kind: 'patriot_box_8x8', position: [-160, 0.04, 474], yaw: 0 },
  { id: 'ad_kub_w', code: 'KUB-TRK-W', kind: 'tracked_sam_kub', position: [-395, 0.04, 580], yaw: 0 },
  { id: 'ad_kub_e', code: 'KUB-TRK-E', kind: 'tracked_sam_kub', position: [-15, 0.04, 580], yaw: 0 },
  { id: 'ad_mlrs_trk_w', code: 'MLRS-TRK-W', kind: 'tracked_mlrs_heavy', position: [-325, 0.04, 548], yaw: 0 },
  { id: 'ad_mlrs_trk_e', code: 'MLRS-TRK-E', kind: 'tracked_mlrs_heavy', position: [-85, 0.04, 548], yaw: 0 },
];

// Repositioned Presidential & Diplomatic Escort Motorcade into spacious East Ceremonial Plaza (clear of HQ entrance)
export const CONVOY_ESCORT_STAGING = {
  leadHumvees: [
    [47.0, 0.04, 14.0] as [number, number, number],
    [55.0, 0.04, 14.0] as [number, number, number],
    [51.0, 0.04, 6.0] as [number, number, number],
  ],
  tahoes: [
    [47.0, 0.04, 22.0] as [number, number, number], // Commander's lead Tahoe
    [55.0, 0.04, 22.0] as [number, number, number],
    [47.0, 0.04, 30.0] as [number, number, number],
    [55.0, 0.04, 30.0] as [number, number, number],
    [51.0, 0.04, 38.0] as [number, number, number],
  ],
} as const;

export const CONVOY_PARK_HOME_POS: [number, number, number] = [47.0, 0.04, 22.0];

export const STRATEGIC_SAM_POSITIONS = {
  patriot: [-38, 0.04, -28] as [number, number, number],
  thaad: [-68, 0.04, -28] as [number, number, number],
  s400: [56, 0.04, -28] as [number, number, number],
  hq9: [38, 0.04, -28] as [number, number, number],
  ciws: [
    [-16, 0.04, -14] as [number, number, number],
    [16, 0.04, -14] as [number, number, number],
  ],
  hqAirDefense: [
    [-26, 0.04, 24] as [number, number, number],
    [26, 0.04, 24] as [number, number, number],
  ],
} as const;

// Strictly 5 organized city guards (Presidential Gate + Boulevard Checkpoints) — never exceeding 5 in the city
export const FRONTLINE_SOLDIER_SLOTS: ReadonlyArray<{
  pos: [number, number, number];
  role: 'sniper' | 'infantry';
  branch: 'iraq_army' | 'pmf' | 'ctu' | 'presidential_guard';
  carryFlag?: boolean;
}> = [
  { pos: [-4.8, 0.04, 9.2], role: 'infantry', branch: 'presidential_guard', carryFlag: true },
  { pos: [4.8, 0.04, 9.2], role: 'infantry', branch: 'presidential_guard', carryFlag: true },
  { pos: [-8.8, 0.04, -10.5], role: 'infantry', branch: 'ctu' },
  { pos: [8.8, 0.04, -10.5], role: 'infantry', branch: 'pmf' },
  { pos: [-11.5, 0.04, -22.5], role: 'sniper', branch: 'iraq_army' },
];

export const OUR_HQ_COMPLEX = {
  minX: -13.5,
  maxX: 13.5,
  intelMinZ: 11.5,
  intelMaxZ: 26.0,
  hqMinZ: 26.0,
  hqMaxZ: 37.5,
  advisorsMinZ: 37.5,
  advisorsMaxZ: 51.5,
  advisorsDoorX: 10.5,
  advisorsDoorHalfW: 2.0,
  frontDoorHalfW: 3.8,
  innerDoorHalfW: 2.1,
  chairPos: [0, 0.04, 33.6] as [number, number, number],
  deskPos: [0, 0.04, 31.6] as [number, number, number],
  mapTablePos: [0, 0.04, 19.6] as [number, number, number],
  conferenceTablePos: [0, 0.04, 44.5] as [number, number, number],
  roofY: 6.55,
  maxIntegrity: 100,
} as const;

export const OUR_MINISTRY_OF_DEFENSE = {
  cx: -90,
  cz: 46,
  halfW: 15,
  halfD: 11,
  wallThick: 1.0,
  doorHalfW: 3.4,
  doorZ: 35,
  floorY: 0.24,
} as const;

/**
 * Grand Luxury Central Correctional Complex (السجن المركزي الفخم)
 * Located west-southwest of HQ (x: -116..-68, z: 70..110), featuring an enterable North Main Gate,
 * marble central gallery, watchtowers, security checkpoint, and 12 visible barred cells.
 */
export const LUXURY_PRISON_SPEC = {
  cx: -92,
  cz: 90,
  halfW: 24,
  halfD: 20,
  wallThick: 1.2,
  gateCenterX: -92,
  gateZ: 70,
  gateHalfW: 4.5,
  floorY: 0.24,
  corridorHalfW: 9.0,
  maxCells: 12,
} as const;

export const PRISON_DROP_OFF_POS: [number, number, number] = [-92, 0.04, 62.5];
export const PRISON_ESCORT_ENTRY_POS: [number, number, number] = [-92, 0.24, 73.5];

export const PRISON_CELL_SLOTS: ReadonlyArray<{
  cellIndex: number;
  side: 'west' | 'east';
  x: number;
  z: number;
  facingYaw: number;
}> = (() => {
  const slots: Array<{
    cellIndex: number;
    side: 'west' | 'east';
    x: number;
    z: number;
    facingYaw: number;
  }> = [];
  for (let row = 0; row < 6; row++) {
    const cz = 78 + row * 5.0;
    slots.push({
      cellIndex: row * 2,
      side: 'west',
      x: -108.5,
      z: cz,
      facingYaw: Math.PI * 0.5,
    });
    slots.push({
      cellIndex: row * 2 + 1,
      side: 'east',
      x: -75.5,
      z: cz,
      facingYaw: -Math.PI * 0.5,
    });
  }
  return slots;
})();

export function isInsideLuxuryPrison(x: number, z: number): boolean {
  return (
    Math.abs(x - LUXURY_PRISON_SPEC.cx) <= LUXURY_PRISON_SPEC.halfW - 0.6 &&
    Math.abs(z - LUXURY_PRISON_SPEC.cz) <= LUXURY_PRISON_SPEC.halfD - 0.6
  );
}

export function isNearPrisonGate(x: number, z: number, radius = 14): boolean {
  return (
    Math.hypot(x - LUXURY_PRISON_SPEC.gateCenterX, z - LUXURY_PRISON_SPEC.gateZ) <= radius
  );
}

export const PRISON_WALL_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  // Outer Perimeter Walls (North Gate wide open at x = -96.5 .. -87.5, z = 70)
  {
    minX: LUXURY_PRISON_SPEC.cx - LUXURY_PRISON_SPEC.halfW,
    maxX: LUXURY_PRISON_SPEC.cx + LUXURY_PRISON_SPEC.halfW,
    minZ: LUXURY_PRISON_SPEC.cz + LUXURY_PRISON_SPEC.halfD - 1.2,
    maxZ: LUXURY_PRISON_SPEC.cz + LUXURY_PRISON_SPEC.halfD + 0.2,
    kind: 'our_wall',
  },
  {
    minX: LUXURY_PRISON_SPEC.cx - LUXURY_PRISON_SPEC.halfW - 0.2,
    maxX: LUXURY_PRISON_SPEC.cx - LUXURY_PRISON_SPEC.halfW + 1.2,
    minZ: LUXURY_PRISON_SPEC.cz - LUXURY_PRISON_SPEC.halfD,
    maxZ: LUXURY_PRISON_SPEC.cz + LUXURY_PRISON_SPEC.halfD,
    kind: 'our_wall',
  },
  {
    minX: LUXURY_PRISON_SPEC.cx + LUXURY_PRISON_SPEC.halfW - 1.2,
    maxX: LUXURY_PRISON_SPEC.cx + LUXURY_PRISON_SPEC.halfW + 0.2,
    minZ: LUXURY_PRISON_SPEC.cz - LUXURY_PRISON_SPEC.halfD,
    maxZ: LUXURY_PRISON_SPEC.cz + LUXURY_PRISON_SPEC.halfD,
    kind: 'our_wall',
  },
  {
    minX: LUXURY_PRISON_SPEC.cx - LUXURY_PRISON_SPEC.halfW,
    maxX: LUXURY_PRISON_SPEC.gateCenterX - LUXURY_PRISON_SPEC.gateHalfW,
    minZ: LUXURY_PRISON_SPEC.gateZ - 0.6,
    maxZ: LUXURY_PRISON_SPEC.gateZ + 0.6,
    kind: 'our_wall',
  },
  {
    minX: LUXURY_PRISON_SPEC.gateCenterX + LUXURY_PRISON_SPEC.gateHalfW,
    maxX: LUXURY_PRISON_SPEC.cx + LUXURY_PRISON_SPEC.halfW,
    minZ: LUXURY_PRISON_SPEC.gateZ - 0.6,
    maxZ: LUXURY_PRISON_SPEC.gateZ + 0.6,
    kind: 'our_wall',
  },
  // Barred Interior Cellblock Wings (central marble hall x = -101..-83 stays wide open to walk)
  {
    minX: -115.0,
    maxX: -101.8,
    minZ: 74.5,
    maxZ: 108.5,
    kind: 'our_wall',
  },
  {
    minX: -82.2,
    maxX: -69.0,
    minZ: 74.5,
    maxZ: 108.5,
    kind: 'our_wall',
  },
];

export const SECURITY_CORDON_SPECS: ReadonlyArray<{
  id: string;
  siteKind: 'embassy' | 'prison';
  refId: EmbassyId | 'luxury_prison';
  center: [number, number, number];
  checkpointPos: [number, number, number];
  patrolVehiclePos: [number, number, number];
  guardPositions: ReadonlyArray<[number, number, number]>;
  cordonRadius: number;
}> = [
  {
    id: 'cordon_prison',
    siteKind: 'prison',
    refId: 'luxury_prison',
    center: [-92, 0.04, 90],
    checkpointPos: [-92, 0.04, 65],
    patrolVehiclePos: [-104, 0.04, 63],
    guardPositions: [
      [-98.5, 0.04, 66.5],
      [-85.5, 0.04, 66.5],
      [-98.5, 0.24, 74.0],
      [-85.5, 0.24, 74.0],
    ],
    cordonRadius: 34,
  },
  {
    id: 'cordon_us_embassy',
    siteKind: 'embassy',
    refId: 'us_embassy',
    center: [-56, 0.04, -96],
    checkpointPos: [-56, 0.04, -81],
    patrolVehiclePos: [-69, 0.04, -80],
    guardPositions: [
      [-61.5, 0.04, -82],
      [-50.5, 0.04, -82],
    ],
    cordonRadius: 28,
  },
  {
    id: 'cordon_ru_embassy',
    siteKind: 'embassy',
    refId: 'ru_embassy',
    center: [0, 0.04, -148],
    checkpointPos: [0, 0.04, -133],
    patrolVehiclePos: [-13, 0.04, -132],
    guardPositions: [
      [-5.5, 0.04, -134],
      [5.5, 0.04, -134],
    ],
    cordonRadius: 28,
  },
  {
    id: 'cordon_cn_embassy',
    siteKind: 'embassy',
    refId: 'cn_embassy',
    center: [56, 0.04, -96],
    checkpointPos: [56, 0.04, -81],
    patrolVehiclePos: [69, 0.04, -80],
    guardPositions: [
      [50.5, 0.04, -82],
      [61.5, 0.04, -82],
    ],
    cordonRadius: 28,
  },
];

export const INTEL_STAGING_POSITIONS = {
  officers: [
    [-20, 0.04, 24] as [number, number, number],
    [-24, 0.04, 28] as [number, number, number],
    [-16, 0.04, 28] as [number, number, number],
    [-88, 0.04, 62] as [number, number, number],
    [-96, 0.04, 62] as [number, number, number],
    [-212, 0.04, 520] as [number, number, number],
  ],
  transports: [
    [-22, 0.04, 34] as [number, number, number],
    [-97, 0.04, 60] as [number, number, number],
    [-218, 0.04, 496] as [number, number, number],
  ],
} as const;

export const SECRET_SITE_SPECS: ReadonlyArray<{
  id: string;
  code: string;
  position: [number, number, number];
  maxHp: number;
}> = [
  { id: 'secret_nw', code: 'ISIS-01', position: [-236, 0.04, -338], maxHp: 520 },
  { id: 'secret_ne', code: 'ISIS-02', position: [92, 0.04, -338], maxHp: 520 },
  { id: 'secret_fw', code: 'ISIS-03', position: [-332, 0.04, -178], maxHp: 560 },
  { id: 'secret_mt', code: 'ISIS-04', position: [-168, 0.04, -368], maxHp: 600 },
];

/**
 * Tactical sandbag/Hesco cover barriers across city boulevards & perimeters for soldier cover/peeking/bounding.
 */
export const COVER_BARRIER_SPECS: ReadonlyArray<{
  id: number;
  x: number;
  z: number;
  rotY: number;
  width: number;
}> = [
  { id: 0, x: -9.5, z: -11, rotY: 0, width: 4.2 },
  { id: 1, x: 9.5, z: -11, rotY: 0, width: 4.2 },
  { id: 2, x: -12, z: -32, rotY: 0.15, width: 4.4 },
  { id: 3, x: 12, z: -32, rotY: -0.15, width: 4.4 },
  { id: 4, x: -46, z: -32, rotY: 0.25, width: 4.2 },
  { id: 5, x: 46, z: -32, rotY: -0.25, width: 4.2 },
  { id: 6, x: -16, z: -64, rotY: 0, width: 4.5 },
  { id: 7, x: 16, z: -64, rotY: 0, width: 4.5 },
  { id: 8, x: -58, z: -68, rotY: 0.2, width: 4.2 },
  { id: 9, x: 58, z: -68, rotY: -0.2, width: 4.2 },
  { id: 10, x: -115, z: -84, rotY: Math.PI / 2, width: 4.2 },
  { id: 11, x: -175, z: -96, rotY: 0, width: 4.4 },
  { id: 12, x: -195, z: -48, rotY: 0.2, width: 4.2 },
  { id: 13, x: -245, z: -140, rotY: 0, width: 4.4 },
  { id: 14, x: -12, z: -118, rotY: 0, width: 4.5 },
  { id: 15, x: 12, z: -118, rotY: 0, width: 4.5 },
  { id: 16, x: -18, z: 46, rotY: 0.3, width: 4.2 },
  { id: 17, x: 18, z: 46, rotY: -0.3, width: 4.2 },
  // Desert Base tactical drill & outer gate sandbag bunkers
  { id: 18, x: -234, z: 530, rotY: 0, width: 5.0 },
  { id: 19, x: -176, z: 530, rotY: 0, width: 5.0 },
  { id: 20, x: -205, z: 515, rotY: 0, width: 5.5 },
  { id: 21, x: -242, z: 452, rotY: 0.14, width: 5.8 },
  { id: 22, x: -168, z: 452, rotY: -0.14, width: 5.8 },
  // Northern city defensive perimeter sandbag/Hesco emplacements & ambush lines
  { id: 23, x: -340, z: -415, rotY: 0, width: 5.8 },
  { id: 24, x: -250, z: -418, rotY: 0.08, width: 5.8 },
  { id: 25, x: -140, z: -418, rotY: -0.06, width: 5.8 },
  { id: 26, x: -40, z: -415, rotY: 0.05, width: 5.8 },
  { id: 27, x: 60, z: -418, rotY: -0.08, width: 5.8 },
  { id: 28, x: -190, z: -422, rotY: 0, width: 6.2 },
  { id: 29, x: -380, z: -440, rotY: 0, width: 5.6 },
  { id: 30, x: -95, z: -440, rotY: 0, width: 5.6 },
  { id: 31, x: 35, z: -440, rotY: 0, width: 5.6 },
  { id: 32, x: -408, z: -240, rotY: Math.PI / 2, width: 5.6 },
];

/**
 * Urban ISIS stronghold blocks & covert underground tunnel exits inside outer city districts.
 */
export const ISIS_BLOCK_SPECS: ReadonlyArray<{
  id: string;
  position: [number, number, number];
  maxHp: number;
}> = [
  { id: 'isis_blk_1', position: [-188, 0.04, -138], maxHp: 460 },
  { id: 'isis_blk_2', position: [-282, 0.04, -182], maxHp: 480 },
  { id: 'isis_blk_3', position: [-186, 0.04, 86], maxHp: 460 },
  { id: 'isis_blk_4', position: [76, 0.04, -124], maxHp: 460 },
];

export const HUMVEE_CONFIG = {
  maxHp: 280,
  speed: 12.5,
  damage: 32,
  cooldown: 0.19,
  blastRadius: 2.5,
  collisionRadius: 2.2,
} as const;

export const ALLIED_MLRS_CONFIG = {
  maxHp: 380,
  speed: 6.5,
  rocketDamage: 195,
  rocketBlastRadius: 15,
  salvoCount: 8,
  cooldown: 4.4,
  collisionRadius: 3.4,
} as const;

export const CARRIER_OPERATIONS = {
  deckY: 9.2,
  catapultStart: [224, 9.2, -46] as [number, number, number],
  catapultEnd: [222, 9.2, -132] as [number, number, number],
  touchdownPoint: [224, 9.2, -124] as [number, number, number],
  approachEntry: [232, 34.0, 26] as [number, number, number],
  launchHeadingRad: 0.14,
} as const;

export const PLAYER_TANK_CONFIG = {
  maxHp: 750,
  speed: 20,
  turnRate: 1.9,
  turretTurnRate: 3.4,
  cannonDamage: 360,
  cannonCooldown: 1.15,
  cannonSpeed: 205,
  cannonBlastRadius: 13,
  coaxDamage: 32,
  coaxCooldown: 0.09,
} as const;

export const CLIMBABLE_WATCHTOWERS: Array<{
  id: 'west_tower' | 'east_tower';
  centerX: number;
  halfW: number;
  rampStartZ: number;
  rampEndZ: number;
  deckEndZ: number;
  deckHeight: number;
}> = [
  {
    id: 'west_tower',
    centerX: -22,
    halfW: 3.2,
    rampStartZ: -14.5,
    rampEndZ: -5.5,
    deckEndZ: 0.5,
    deckHeight: 6.2,
  },
  {
    id: 'east_tower',
    centerX: 22,
    halfW: 3.2,
    rampStartZ: -14.5,
    rampEndZ: -5.5,
    deckEndZ: 0.5,
    deckHeight: 6.2,
  },
];

export const TRAINING_CENTER_SPECS: Array<{
  id: 'desert_command' | 'desert_range';
  position: [number, number, number];
  musterPoint: [number, number, number];
}> = [
  { id: 'desert_command', position: [-205, 0, 710], musterPoint: [-205, 0.04, 525] },
  { id: 'desert_range', position: [-340, 0, 750], musterPoint: [-280, 0.04, 545] },
];

export const EMBASSY_SPECS: Array<{
  id: EmbassyId;
  code: string;
  position: [number, number, number];
  palacePosition: [number, number, number];
  accentHex: number;
  maxHp: number;
  palaceMaxHp: number;
}> = [
  {
    id: 'us_embassy',
    code: 'US',
    position: [-56, 0, -96],
    palacePosition: [-86, 0, -104],
    accentHex: 0x2563eb,
    maxHp: 850,
    palaceMaxHp: 1100,
  },
  {
    id: 'ru_embassy',
    code: 'RU',
    position: [0, 0, -148],
    palacePosition: [0, 0, -184],
    accentHex: 0xb91c1c,
    maxHp: 850,
    palaceMaxHp: 1100,
  },
  {
    id: 'cn_embassy',
    code: 'CN',
    position: [56, 0, -96],
    palacePosition: [86, 0, -104],
    accentHex: 0xd97706,
    maxHp: 850,
    palaceMaxHp: 1100,
  },
];

export const INFRA_SPECS: Array<{
  id: InfraId;
  position: [number, number, number];
  radius: number;
  maxHp: number;
}> = [
  { id: 'power_plant', position: [-102, 0, -56], radius: 14, maxHp: 320 },
  { id: 'comms_radar', position: [74, 0, -166], radius: 11, maxHp: 260 },
  { id: 'fuel_depot', position: [-104, 0, -152], radius: 13, maxHp: 280 },
  { id: 'coastal_bridge', position: [142, 0, -72], radius: 15, maxHp: 400 },
];

export const DEFAULT_TANK_ORDER: TankOrder = 'hold';

export interface CityBuildingSpec {
  id: number;
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  tone: number;
}

export interface ResidentialHouseSpec {
  id: number;
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  tone: number;
  roofTone: number;
  style: 0 | 1 | 2 | 3;
  yawQuarter: 0 | 1 | 2 | 3;
}

export interface MosqueSpec {
  id: number;
  x: number;
  z: number;
  w: number;
  d: number;
}

export const CITY_BUILDING_SPECS: ReadonlyArray<CityBuildingSpec> = [
  { id: 0, x: -24, z: -44, w: 12, h: 24, d: 12, tone: 0xd6d1c8 },
  { id: 1, x: -41, z: -48, w: 12, h: 34, d: 12, tone: 0xbec7d1 },
  { id: 2, x: 24, z: -44, w: 12, h: 28, d: 12, tone: 0xd1cac0 },
  { id: 3, x: 41, z: -48, w: 12, h: 38, d: 12, tone: 0xb7c2ce },
  { id: 4, x: -24, z: -98, w: 13, h: 40, d: 13, tone: 0xb0bcc8 },
  { id: 5, x: -39, z: -108, w: 11, h: 29, d: 11, tone: 0xd4cbc0 },
  { id: 6, x: 24, z: -98, w: 13, h: 44, d: 13, tone: 0xb4c0cd },
  { id: 7, x: 39, z: -108, w: 11, h: 31, d: 11, tone: 0xcfc5b6 },
  { id: 8, x: -76, z: -42, w: 14, h: 35, d: 14, tone: 0xaab6c2 },
  { id: 9, x: -78, z: -146, w: 14, h: 33, d: 14, tone: 0xc6beb0 },
  { id: 10, x: -28, z: -148, w: 13, h: 31, d: 13, tone: 0xbcc6d1 },
  { id: 11, x: 28, z: -148, w: 13, h: 32, d: 13, tone: 0xcac0b2 },
  { id: 12, x: -42, z: -182, w: 15, h: 42, d: 15, tone: 0xa4b1bd },
  { id: 13, x: 42, z: -182, w: 15, h: 44, d: 15, tone: 0xb2bdc8 },
  { id: 14, x: 100, z: -44, w: 13, h: 35, d: 13, tone: 0xb2c0ce },
  { id: 15, x: 100, z: -146, w: 13, h: 32, d: 13, tone: 0xb8c1cb },
  { id: 16, x: -138, z: -46, w: 14, h: 32, d: 14, tone: 0xb0bac4 },
  { id: 17, x: 78, z: -44, w: 12, h: 25, d: 12, tone: 0xc1cad4 },
  // Expanded skyline districts across 600,000 m² urban grid (clear of avenues x=0,±56,±118,-190,-280,-370 & z=6,-24,-72,-124,-184,-260,-340,86,170)
  { id: 18, x: -156, z: -96, w: 14, h: 38, d: 14, tone: 0xc4ccd4 },
  { id: 19, x: -156, z: -152, w: 14, h: 44, d: 14, tone: 0xaab8c4 },
  { id: 20, x: -218, z: -46, w: 14, h: 36, d: 14, tone: 0xc9c2b5 },
  { id: 21, x: -218, z: -98, w: 15, h: 46, d: 15, tone: 0xb3c0cc },
  { id: 22, x: -218, z: -154, w: 14, h: 39, d: 14, tone: 0xc2b8a8 },
  { id: 23, x: -252, z: -46, w: 13, h: 30, d: 13, tone: 0xbac4cf },
  { id: 24, x: -252, z: -98, w: 13, h: 34, d: 13, tone: 0xd2c9bc },
  { id: 25, x: -308, z: -46, w: 14, h: 33, d: 14, tone: 0xa9b6c2 },
  { id: 26, x: -308, z: -102, w: 15, h: 41, d: 15, tone: 0xc8c0b4 },
  { id: 27, x: -308, z: -156, w: 14, h: 37, d: 14, tone: 0xb9c3ce },
  { id: 28, x: -156, z: -222, w: 14, h: 40, d: 14, tone: 0xb2bec9 },
  { id: 29, x: -86, z: -222, w: 14, h: 42, d: 14, tone: 0xc8c0b2 },
  { id: 30, x: -28, z: -222, w: 15, h: 48, d: 15, tone: 0xa7b4c2 },
  { id: 31, x: 28, z: -222, w: 15, h: 46, d: 15, tone: 0xb4c0cb },
  { id: 32, x: 86, z: -222, w: 14, h: 36, d: 14, tone: 0xcdc4b6 },
  { id: 33, x: -218, z: -222, w: 14, h: 35, d: 14, tone: 0xbfc8d2 },
  { id: 34, x: -86, z: -302, w: 14, h: 34, d: 14, tone: 0xb5c1cc },
  { id: 35, x: -28, z: -302, w: 15, h: 38, d: 15, tone: 0xc9c1b4 },
  { id: 36, x: 28, z: -302, w: 15, h: 36, d: 15, tone: 0xacb8c5 },
  { id: 37, x: 86, z: -302, w: 14, h: 31, d: 14, tone: 0xc4bdb0 },
  { id: 38, x: -156, z: 48, w: 14, h: 32, d: 14, tone: 0xb9c4ce },
  { id: 39, x: -218, z: 48, w: 14, h: 34, d: 14, tone: 0xcbc2b6 },
  { id: 40, x: 28, z: 48, w: 13, h: 28, d: 13, tone: 0xb4c0cb },
  { id: 41, x: 88, z: 48, w: 13, h: 30, d: 13, tone: 0xc7bfb2 },
  { id: 42, x: -28, z: 128, w: 14, h: 35, d: 14, tone: 0xadb9c6 },
  { id: 43, x: 28, z: 128, w: 14, h: 33, d: 14, tone: 0xcbc3b6 },
  { id: 44, x: -88, z: 128, w: 14, h: 31, d: 14, tone: 0xb8c3ce },
  { id: 45, x: 88, z: 128, w: 14, h: 29, d: 14, tone: 0xc4bcb0 },
  { id: 46, x: -156, z: 128, w: 14, h: 34, d: 14, tone: 0xb0bcc8 },
  { id: 47, x: -218, z: 128, w: 14, h: 32, d: 14, tone: 0xcac1b4 },
];

export const MOSQUE_SPECS: ReadonlyArray<MosqueSpec> = [
  { id: 0, x: -28, z: 46, w: 16, d: 16 },
  { id: 1, x: 32, z: -2, w: 16, d: 16 },
  { id: 2, x: -148, z: -12, w: 16, d: 16 },
  { id: 3, x: -236, z: -12, w: 16, d: 16 },
  { id: 4, x: -148, z: 108, w: 16, d: 16 },
  { id: 5, x: 86, z: 108, w: 16, d: 16 },
  { id: 6, x: -148, z: -292, w: 16, d: 16 },
  { id: 7, x: -242, z: 212, w: 16, d: 16 },
];

// Deterministic Residential Neighborhood Blocks across 600,000 m² City (clear of roads, mosques, skyscrapers & training base)
export const RESIDENTIAL_HOUSE_SPECS: ReadonlyArray<ResidentialHouseSpec> = (() => {
  const houses: ResidentialHouseSpec[] = [];
  const wallTones = [0xe4dccf, 0xd9cebc, 0xe8dfd1, 0xcfc4b2, 0xdcd4c6, 0xe0d6c4];
  const roofTones = [0x9f7f64, 0x8b6e56, 0xa8927a, 0x7b6958];

  const blocks: Array<{ x0: number; x1: number; z0: number; z1: number; cols: number; rows: number }> = [
    // East & Central-South residential quarters
    { x0: 14, x1: 44, z0: 98, z1: 152, cols: 3, rows: 3 },
    { x0: 70, x1: 104, z0: 180, z1: 242, cols: 3, rows: 3 },
    { x0: -44, x1: -14, z0: 180, z1: 242, cols: 3, rows: 3 },
    { x0: 14, x1: 44, z0: 180, z1: 242, cols: 3, rows: 3 },
    { x0: -104, x1: -70, z0: 180, z1: 242, cols: 3, rows: 3 },
    // Western neighborhoods
    { x0: -174, x1: -136, z0: 16, z1: 68, cols: 3, rows: 3 },
    { x0: -264, x1: -206, z0: 16, z1: 68, cols: 4, rows: 3 },
    { x0: -354, x1: -296, z0: 16, z1: 68, cols: 4, rows: 3 },
    { x0: -354, x1: -296, z0: -60, z1: -36, cols: 4, rows: 2 },
    { x0: -354, x1: -296, z0: -112, z1: -84, cols: 4, rows: 2 },
    { x0: -264, x1: -206, z0: 98, z1: 152, cols: 4, rows: 3 },
    { x0: -354, x1: -296, z0: 98, z1: 152, cols: 4, rows: 3 },
    { x0: -174, x1: -136, z0: 180, z1: 242, cols: 3, rows: 3 },
    { x0: -354, x1: -296, z0: 180, z1: 242, cols: 4, rows: 3 },
    // Far Southern & Far Northern residential suburbs
    { x0: -104, x1: -14, z0: 274, z1: 332, cols: 5, rows: 3 },
    { x0: 14, x1: 104, z0: 274, z1: 332, cols: 5, rows: 3 },
    { x0: -264, x1: -136, z0: 274, z1: 332, cols: 5, rows: 3 },
    { x0: -264, x1: -206, z0: -242, z1: -198, cols: 4, rows: 2 },
    { x0: -354, x1: -296, z0: -242, z1: -198, cols: 4, rows: 2 },
    { x0: -264, x1: -206, z0: -322, z1: -278, cols: 4, rows: 2 },
  ];

  let idx = 0;
  for (const blk of blocks) {
    for (let r = 0; r < blk.rows; r++) {
      for (let c = 0; c < blk.cols; c++) {
        const tx = blk.cols === 1 ? 0.5 : c / (blk.cols - 1);
        const tz = blk.rows === 1 ? 0.5 : r / (blk.rows - 1);
        const x = Math.round(blk.x0 + (blk.x1 - blk.x0) * tx);
        const z = Math.round(blk.z0 + (blk.z1 - blk.z0) * tz);
        const w = 7.6 + (idx % 3) * 0.85;
        const d = 7.0 + ((idx + 1) % 3) * 0.85;
        const style = (idx % 4) as 0 | 1 | 2 | 3;
        const h = style === 1 ? 6.4 + (idx % 2) * 1.1 : 4.8 + (idx % 3) * 1.15;
        const yawQuarter = ((r + c + idx) % 4) as 0 | 1 | 2 | 3;
        houses.push({
          id: idx,
          x,
          z,
          w,
          h,
          d,
          tone: wallTones[idx % wallTones.length],
          roofTone: roofTones[idx % roofTones.length],
          style,
          yawQuarter,
        });
        idx++;
      }
    }
  }
  return houses;
})();

export interface ObstacleBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  kind:
    | 'skyscraper'
    | 'house'
    | 'mosque'
    | 'embassy'
    | 'palace'
    | 'infra'
    | 'our_wall'
    | 'training_wall'
    | 'nation_wall'
    | 'palace_wall';
}

export interface NationWallSegmentSpec {
  id: string;
  nationId: NationId;
  side: 'north' | 'south' | 'west' | 'east';
  cx: number;
  cz: number;
  width: number;
  depth: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  maxHp: number;
}

export function getNationGateSide(spec: NationSpec): 'north' | 'south' | 'east' {
  const dx = spec.borderPos[0] - spec.palacePos[0];
  const dz = spec.borderPos[2] - spec.palacePos[2];
  if (Math.abs(dx) > Math.abs(dz) && dx > 0) return 'east';
  if (dz < 0) return 'north';
  return 'south';
}

/**
 * Generates 16 tall destructible fortified border wall segments around each of the 13 nations
 * (240m x 220m fortified perimeter with a 28m open highway gate facing the nation's border checkpoint).
 */
export function buildNationPerimeterWallSpecs(): NationWallSegmentSpec[] {
  const halfW = NATION_COMPOUND_HALF_W;
  const halfD = NATION_COMPOUND_HALF_D;
  const thick = 2.8;
  const gateHalfGap = 14;
  const list: NationWallSegmentSpec[] = [];

  for (const spec of NATION_SPECS) {
    const [px, , pz] = spec.palacePos;
    const gateSide = getNationGateSide(spec);
    const segHp = Math.round(340 * spec.militaryPower);

    const pushSeg = (
      side: 'north' | 'south' | 'west' | 'east',
      idx: number,
      minX: number,
      maxX: number,
      minZ: number,
      maxZ: number,
    ) => {
      list.push({
        id: `${spec.id}_${side}_${idx}`,
        nationId: spec.id,
        side,
        cx: (minX + maxX) * 0.5,
        cz: (minZ + maxZ) * 0.5,
        width: maxX - minX,
        depth: maxZ - minZ,
        minX,
        maxX,
        minZ,
        maxZ,
        maxHp: segHp,
      });
    };

    // North (z = pz - halfD) & South (z = pz + halfD)
    for (const side of ['north', 'south'] as const) {
      const zMid = side === 'north' ? pz - halfD : pz + halfD;
      const minZ = zMid - thick * 0.5;
      const maxZ = zMid + thick * 0.5;
      if (gateSide === side) {
        const span = halfW - gateHalfGap;
        const halfSpan = span * 0.5;
        pushSeg(side, 0, px - halfW, px - halfW + halfSpan, minZ, maxZ);
        pushSeg(side, 1, px - halfW + halfSpan, px - gateHalfGap, minZ, maxZ);
        pushSeg(side, 2, px + gateHalfGap, px + gateHalfGap + halfSpan, minZ, maxZ);
        pushSeg(side, 3, px + gateHalfGap + halfSpan, px + halfW, minZ, maxZ);
      } else {
        const segW = (halfW * 2) / 4;
        for (let i = 0; i < 4; i++) {
          pushSeg(side, i, px - halfW + i * segW, px - halfW + (i + 1) * segW, minZ, maxZ);
        }
      }
    }

    // West (x = px - halfW) & East (x = px + halfW)
    for (const side of ['west', 'east'] as const) {
      const xMid = side === 'west' ? px - halfW : px + halfW;
      const minX = xMid - thick * 0.5;
      const maxX = xMid + thick * 0.5;
      if (gateSide === side) {
        const span = halfD - gateHalfGap;
        const halfSpan = span * 0.5;
        pushSeg(side, 0, minX, maxX, pz - halfD, pz - halfD + halfSpan);
        pushSeg(side, 1, minX, maxX, pz - halfD + halfSpan, pz - gateHalfGap);
        pushSeg(side, 2, minX, maxX, pz + gateHalfGap, pz + gateHalfGap + halfSpan);
        pushSeg(side, 3, minX, maxX, pz + gateHalfGap + halfSpan, pz + halfD);
      } else {
        const segD = (halfD * 2) / 4;
        for (let i = 0; i < 4; i++) {
          pushSeg(side, i, minX, maxX, pz - halfD + i * segD, pz - halfD + (i + 1) * segD);
        }
      }
    }
  }

  return list;
}

export const NATION_WALL_SPECS: ReadonlyArray<NationWallSegmentSpec> = buildNationPerimeterWallSpecs();

export function getNationMinistryOfDefensePos(spec: NationSpec): [number, number, number] {
  const [px, , pz] = spec.palacePos;
  return [px - 68, 0.04, pz - 44];
}

export function getNationMilitaryBasePos(spec: NationSpec): [number, number, number] {
  const [px, , pz] = spec.palacePos;
  return [px + 68, 0.04, pz - 44];
}

export function getNationSecondarySamPos(spec: NationSpec): [number, number, number] {
  const [px, , pz] = spec.palacePos;
  return [px - 68, 0.04, pz + 48];
}

/**
 * Isolated per-nation Reserve Command HQ (SE sector inside compound, strictly separate from Main HQ/Ministry).
 */
export function getNationReserveHqPos(spec: NationSpec): [number, number, number] {
  const [px, , pz] = spec.palacePos;
  return [px + 68, 0.04, pz + 48];
}

/**
 * Hardened Munitions & Fuel Supply Depot feeding each nation's SAM / MLRS / Armor batteries.
 */
export function getNationAmmoDepotPos(spec: NationSpec): [number, number, number] {
  const [px, , pz] = spec.palacePos;
  return [px + 92, 0.04, pz + 18];
}

export function getNationMainCommanderPos(spec: NationSpec): [number, number, number] {
  const [mx, , mz] = getNationMinistryOfDefensePos(spec);
  return [mx + 14, 0.04, mz + 16];
}

export function getNationReserveCommanderPos(spec: NationSpec): [number, number, number] {
  const [rx, , rz] = getNationReserveHqPos(spec);
  return [rx - 14, 0.04, rz - 14];
}

export function getMinInterNationGapMeters(): number {
  let minGap = Infinity;
  for (let i = 0; i < NATION_SPECS.length; i++) {
    for (let j = i + 1; j < NATION_SPECS.length; j++) {
      const a = NATION_SPECS[i].palacePos;
      const b = NATION_SPECS[j].palacePos;
      const gapX = Math.max(0, Math.abs(a[0] - b[0]) - NATION_COMPOUND_HALF_W * 2);
      const gapZ = Math.max(0, Math.abs(a[2] - b[2]) - NATION_COMPOUND_HALF_D * 2);
      minGap = Math.min(minGap, Math.hypot(gapX, gapZ));
    }
  }
  return minGap;
}

export function getMinNationToIraqGapMeters(): number {
  const iraqRegions = [IRAQ_CITY_BOUNDS, FORTIFIED_DESERT_REGION];
  let minGap = Infinity;
  for (const spec of NATION_SPECS) {
    const [px, , pz] = spec.palacePos;
    const nMinX = px - NATION_COMPOUND_HALF_W;
    const nMaxX = px + NATION_COMPOUND_HALF_W;
    const nMinZ = pz - NATION_COMPOUND_HALF_D;
    const nMaxZ = pz + NATION_COMPOUND_HALF_D;
    for (const r of iraqRegions) {
      const gapX = Math.max(0, r.minX - nMaxX, nMinX - r.maxX);
      const gapZ = Math.max(0, r.minZ - nMaxZ, nMinZ - r.maxZ);
      minGap = Math.min(minGap, Math.hypot(gapX, gapZ));
    }
  }
  return minGap;
}

export function getForeignPalaceApproachPoint(spec: NationSpec): [number, number, number] {
  const [px, , pz] = spec.palacePos;
  const gateSide = getNationGateSide(spec);
  if (gateSide === 'east') return [px + 148, 0.04, pz];
  if (gateSide === 'north') return [px, 0.04, pz - 138];
  return [px, 0.04, pz + 138];
}

/**
 * Returns deterministic obstacle-free outer-gate -> courtyard boulevard waypoints
 * so every diplomatic convoy enters the nation's open highway gate cleanly and parks
 * on the South Red-Carpet Royal Plaza facing the Presidential Palace grand portico.
 */
export function getNationConvoyWaypoints(spec: NationSpec): Array<[number, number, number]> {
  const [px, , pz] = spec.palacePos;
  const gateSide = getNationGateSide(spec);
  if (gateSide === 'east') {
    return [
      [px + 148, 0.04, pz],
      [px + 94, 0.04, pz],
      [px + 42, 0.04, pz + 44],
      spec.welcomeGatePos,
    ];
  }
  if (gateSide === 'north') {
    return [
      [px, 0.04, pz - 138],
      [px, 0.04, pz - 84],
      [px + 42, 0.04, pz - 40],
      [px + 42, 0.04, pz + 44],
      spec.welcomeGatePos,
    ];
  }
  return [
    [px, 0.04, pz + 138],
    [px, 0.04, pz + 84],
    spec.welcomeGatePos,
  ];
}

export function isInsideForeignPalace(x: number, z: number): NationId | null {
  for (const spec of NATION_SPECS) {
    const [px, , pz] = spec.palacePos;
    if (Math.abs(x - px) <= 13.4 && z >= pz - 23.4 && z <= pz - 0.2) {
      return spec.id;
    }
  }
  return null;
}

export function isNearForeignPalaceChair(x: number, z: number): NationId | null {
  for (const spec of NATION_SPECS) {
    const [px, , pz] = spec.palacePos;
    const chairZ = pz - 14.8;
    if (Math.hypot(x - px, z - chairZ) <= 4.8 && Math.abs(x - px) <= 13.4 && z >= pz - 23.4 && z <= pz + 2.0) {
      return spec.id;
    }
  }
  return null;
}

export function isInsideAnyMinistryOfDefense(x: number, z: number): 'iraq' | NationId | null {
  if (
    Math.abs(x - OUR_MINISTRY_OF_DEFENSE.cx) <= OUR_MINISTRY_OF_DEFENSE.halfW - 0.4 &&
    Math.abs(z - OUR_MINISTRY_OF_DEFENSE.cz) <= OUR_MINISTRY_OF_DEFENSE.halfD - 0.4
  ) {
    return 'iraq';
  }
  for (const spec of NATION_SPECS) {
    const [mx, , mz] = getNationMinistryOfDefensePos(spec);
    if (Math.abs(x - mx) <= 13.4 && Math.abs(z - mz) <= 10.4) {
      return spec.id;
    }
  }
  return null;
}

export function isInsideCityPalace(x: number, z: number): EmbassyId | null {
  for (const e of EMBASSY_SPECS) {
    const [px, , pz] = e.palacePosition;
    if (Math.abs(x - px) <= 8.5 && z >= pz - 8.2 && z <= pz + 3.2) {
      return e.id;
    }
  }
  return null;
}

export function isInsideCityEmbassyHall(x: number, z: number): EmbassyId | null {
  for (const e of EMBASSY_SPECS) {
    const [ex, , ez] = e.position;
    if (Math.abs(x - ex) <= 7.5 && Math.abs(z - ez) <= 5.0) {
      return e.id;
    }
  }
  return null;
}

export const TRAINING_BASE_WALL_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  // North tall concrete wall left of 32m wide Desert Mega-Base North Gate (-221..-189, z=460)
  { minX: -506.8, maxX: -221.0, minZ: 458.5, maxZ: 461.8, kind: 'training_wall' },
  // North tall concrete wall right of Desert Mega-Base North Gate
  { minX: -189.0, maxX: 96.8, minZ: 458.5, maxZ: 461.8, kind: 'training_wall' },
  // West, East & South tall concrete perimeter walls enclosing the 600m x 500m (300,000 m²) Mega-Base
  { minX: -506.8, maxX: -503.2, minZ: 458.5, maxZ: 961.8, kind: 'training_wall' },
  { minX: 93.2, maxX: 96.8, minZ: 458.5, maxZ: 961.8, kind: 'training_wall' },
  { minX: -506.8, maxX: 96.8, minZ: 958.5, maxZ: 961.8, kind: 'training_wall' },
  // Desert Arsenal & Command Hangar blocks inside Mega-Base
  { minX: -468.0, maxX: -436.0, minZ: 726.0, maxZ: 758.0, kind: 'training_wall' },
  { minX: -468.0, maxX: -436.0, minZ: 794.0, maxZ: 826.0, kind: 'training_wall' },
  { minX: 36.0, maxX: 68.0, minZ: 726.0, maxZ: 758.0, kind: 'training_wall' },
  { minX: 36.0, maxX: 68.0, minZ: 794.0, maxZ: 826.0, kind: 'training_wall' },
  // Base HQ Command Block
  { minX: -226.0, maxX: -184.0, minZ: 562.0, maxZ: 580.0, kind: 'training_wall' },
];

/**
 * High reinforced Iraq National Border Walls enclosing city + desert homeland with open highway checkpoint gates.
 */
export const IRAQ_BORDER_WALL_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  // North National Border Wall (z = -455, North Diplomatic Highway Gate open at x = -22..+22)
  { minX: -426.5, maxX: -22.0, minZ: -456.8, maxZ: -453.2, kind: 'our_wall' },
  { minX: 22.0, maxX: 129.5, minZ: -456.8, maxZ: -453.2, kind: 'our_wall' },
  // West National Border Wall along City (x = -425, West Diplomatic Highway Gate at z = -258..-222 & West Airport Gate at z = 14..42)
  { minX: -426.8, maxX: -423.2, minZ: -456.8, maxZ: -258.0, kind: 'our_wall' },
  { minX: -426.8, maxX: -423.2, minZ: -222.0, maxZ: 14.0, kind: 'our_wall' },
  { minX: -426.8, maxX: -423.2, minZ: 42.0, maxZ: 451.5, kind: 'our_wall' },
  // Connector from City West wall to Mega-Base West wall (z = 450)
  { minX: -513.5, maxX: -423.2, minZ: 448.5, maxZ: 451.8, kind: 'our_wall' },
  // Outer Desert West & South Border Wall (x = -512, z = 970, South Gulf Highway Gate open at x = 96..126.2)
  { minX: -513.8, maxX: -510.2, minZ: 448.5, maxZ: 971.8, kind: 'our_wall' },
  { minX: -513.8, maxX: 96.0, minZ: 968.5, maxZ: 971.8, kind: 'our_wall' },
  // East Coastal Border Wall (x = 128, Coastal Bridge open at z = -86..-58, flush with South-East corner z = 971.8)
  { minX: 126.2, maxX: 129.8, minZ: -456.8, maxZ: -86.0, kind: 'our_wall' },
  { minX: 126.2, maxX: 129.8, minZ: -58.0, maxZ: 971.8, kind: 'our_wall' },
];

export const CITY_AND_FOREIGN_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  ...CITY_BUILDING_SPECS.map((b) => ({
    minX: b.x - (b.w * 0.5 + 0.7),
    maxX: b.x + (b.w * 0.5 + 0.7),
    minZ: b.z - (b.d * 0.5 + 0.7),
    maxZ: b.z + (b.d * 0.5 + 0.7),
    kind: 'skyscraper' as const,
  })),
  ...RESIDENTIAL_HOUSE_SPECS.map((h) => ({
    minX: h.x - (h.w * 0.5 + 0.5),
    maxX: h.x + (h.w * 0.5 + 0.5),
    minZ: h.z - (h.d * 0.5 + 0.5),
    maxZ: h.z + (h.d * 0.5 + 0.5),
    kind: 'house' as const,
  })),
  ...MOSQUE_SPECS.map((m) => ({
    minX: m.x - (m.w * 0.5 + 0.8),
    maxX: m.x + (m.w * 0.5 + 0.8),
    minZ: m.z - (m.d * 0.5 + 0.8),
    maxZ: m.z + (m.d * 0.5 + 0.8),
    kind: 'mosque' as const,
  })),
  // Enterable City Embassies (hollow main building x ± 8, z ± 5.5 with open South doorway |dx| <= 3.0)
  ...EMBASSY_SPECS.flatMap((e) => {
    const [ex, , ez] = e.position;
    const [px, , pz] = e.palacePosition;
    return [
      // Outer Embassy Perimeter Walls
      { minX: ex - EMBASSY_FENCE_HALF_W, maxX: ex - EMBASSY_FENCE_HALF_W + 1.4, minZ: ez - EMBASSY_FENCE_HALF_D, maxZ: ez + EMBASSY_FENCE_HALF_D, kind: 'embassy' as const },
      { minX: ex + EMBASSY_FENCE_HALF_W - 1.4, maxX: ex + EMBASSY_FENCE_HALF_W, minZ: ez - EMBASSY_FENCE_HALF_D, maxZ: ez + EMBASSY_FENCE_HALF_D, kind: 'embassy' as const },
      { minX: ex - EMBASSY_FENCE_HALF_W, maxX: ex + EMBASSY_FENCE_HALF_W, minZ: ez - EMBASSY_FENCE_HALF_D, maxZ: ez - EMBASSY_FENCE_HALF_D + 1.4, kind: 'embassy' as const },
      { minX: ex - EMBASSY_FENCE_HALF_W, maxX: ex - 4.2, minZ: ez + EMBASSY_FENCE_HALF_D - 1.4, maxZ: ez + EMBASSY_FENCE_HALF_D, kind: 'embassy' as const },
      { minX: ex + 4.2, maxX: ex + EMBASSY_FENCE_HALF_W, minZ: ez + EMBASSY_FENCE_HALF_D - 1.4, maxZ: ez + EMBASSY_FENCE_HALF_D, kind: 'embassy' as const },
      // Hollow Enterable City Embassy Main Hall (South doorway |dx| <= 3.0 open)
      { minX: ex - 8.2, maxX: ex + 8.2, minZ: ez - 5.7, maxZ: ez - 4.8, kind: 'embassy' as const },
      { minX: ex - 8.2, maxX: ex - 7.3, minZ: ez - 5.7, maxZ: ez + 5.7, kind: 'embassy' as const },
      { minX: ex + 7.3, maxX: ex + 8.2, minZ: ez - 5.7, maxZ: ez + 5.7, kind: 'embassy' as const },
      { minX: ex - 8.2, maxX: ex - 3.0, minZ: ez + 4.8, maxZ: ez + 5.7, kind: 'embassy' as const },
      { minX: ex + 3.0, maxX: ex + 8.2, minZ: ez + 4.8, maxZ: ez + 5.7, kind: 'embassy' as const },
      // Enterable City Diplomatic Palace Perimeter Walls (South gate |dx| <= 4.0 open)
      { minX: px - 14.0, maxX: px - 13.0, minZ: pz - 13.5, maxZ: pz + 13.5, kind: 'palace' as const },
      { minX: px + 13.0, maxX: px + 14.0, minZ: pz - 13.5, maxZ: pz + 13.5, kind: 'palace' as const },
      { minX: px - 14.0, maxX: px + 14.0, minZ: pz - 13.5, maxZ: pz - 12.5, kind: 'palace' as const },
      { minX: px - 14.0, maxX: px - 4.0, minZ: pz + 12.5, maxZ: pz + 13.5, kind: 'palace' as const },
      { minX: px + 4.0, maxX: px + 14.0, minZ: pz + 12.5, maxZ: pz + 13.5, kind: 'palace' as const },
      // Hollow Enterable City Diplomatic Palace Main Hall (x ± 9, z: pz-8.5..pz+3.5, South doorway |dx| <= 3.0 open)
      { minX: px - 9.2, maxX: px + 9.2, minZ: pz - 8.7, maxZ: pz - 7.8, kind: 'palace_wall' as const },
      { minX: px - 9.2, maxX: px - 8.3, minZ: pz - 8.7, maxZ: pz + 3.7, kind: 'palace_wall' as const },
      { minX: px + 8.3, maxX: px + 9.2, minZ: pz - 8.7, maxZ: pz + 3.7, kind: 'palace_wall' as const },
      { minX: px - 9.2, maxX: px - 3.0, minZ: pz + 2.8, maxZ: pz + 3.7, kind: 'palace_wall' as const },
      { minX: px + 3.0, maxX: px + 9.2, minZ: pz + 2.8, maxZ: pz + 3.7, kind: 'palace_wall' as const },
    ];
  }),
  // Enterable Iraq Ministry of Defense (x: -105..-75, z: 35..57, North double doorway |dx| <= 3.4 at z = 35)
  { minX: OUR_MINISTRY_OF_DEFENSE.cx - OUR_MINISTRY_OF_DEFENSE.halfW, maxX: OUR_MINISTRY_OF_DEFENSE.cx + OUR_MINISTRY_OF_DEFENSE.halfW, minZ: OUR_MINISTRY_OF_DEFENSE.cz + OUR_MINISTRY_OF_DEFENSE.halfD - 1.0, maxZ: OUR_MINISTRY_OF_DEFENSE.cz + OUR_MINISTRY_OF_DEFENSE.halfD, kind: 'our_wall' as const },
  { minX: OUR_MINISTRY_OF_DEFENSE.cx - OUR_MINISTRY_OF_DEFENSE.halfW, maxX: OUR_MINISTRY_OF_DEFENSE.cx - OUR_MINISTRY_OF_DEFENSE.halfW + 1.0, minZ: OUR_MINISTRY_OF_DEFENSE.cz - OUR_MINISTRY_OF_DEFENSE.halfD, maxZ: OUR_MINISTRY_OF_DEFENSE.cz + OUR_MINISTRY_OF_DEFENSE.halfD, kind: 'our_wall' as const },
  { minX: OUR_MINISTRY_OF_DEFENSE.cx + OUR_MINISTRY_OF_DEFENSE.halfW - 1.0, maxX: OUR_MINISTRY_OF_DEFENSE.cx + OUR_MINISTRY_OF_DEFENSE.halfW, minZ: OUR_MINISTRY_OF_DEFENSE.cz - OUR_MINISTRY_OF_DEFENSE.halfD, maxZ: OUR_MINISTRY_OF_DEFENSE.cz + OUR_MINISTRY_OF_DEFENSE.halfD, kind: 'our_wall' as const },
  { minX: OUR_MINISTRY_OF_DEFENSE.cx - OUR_MINISTRY_OF_DEFENSE.halfW, maxX: OUR_MINISTRY_OF_DEFENSE.cx - OUR_MINISTRY_OF_DEFENSE.doorHalfW, minZ: OUR_MINISTRY_OF_DEFENSE.doorZ - 0.5, maxZ: OUR_MINISTRY_OF_DEFENSE.doorZ + 0.5, kind: 'our_wall' as const },
  { minX: OUR_MINISTRY_OF_DEFENSE.cx + OUR_MINISTRY_OF_DEFENSE.doorHalfW, maxX: OUR_MINISTRY_OF_DEFENSE.cx + OUR_MINISTRY_OF_DEFENSE.halfW, minZ: OUR_MINISTRY_OF_DEFENSE.doorZ - 0.5, maxZ: OUR_MINISTRY_OF_DEFENSE.doorZ + 0.5, kind: 'our_wall' as const },
  { minX: OUR_MINISTRY_OF_DEFENSE.cx - 2.3, maxX: OUR_MINISTRY_OF_DEFENSE.cx + 2.3, minZ: OUR_MINISTRY_OF_DEFENSE.cz - 1.4, maxZ: OUR_MINISTRY_OF_DEFENSE.cz + 1.4, kind: 'our_wall' as const },
  ...PRISON_WALL_OBSTACLES,
  ...TRAINING_BASE_WALL_OBSTACLES,
  { minX: -110.5, maxX: -93.5, minZ: -64, maxZ: -49, kind: 'infra' },
  { minX: 67.5, maxX: 80.5, minZ: -172.5, maxZ: -159.5, kind: 'infra' },
  { minX: -111.5, maxX: -96.5, minZ: -159, maxZ: -145, kind: 'infra' },
  // Strategic SAM battery & HQ Air-Defense pads
  { minX: -40.5, maxX: -35.5, minZ: -31.0, maxZ: -25.0, kind: 'infra' },
  { minX: 35.5, maxX: 40.5, minZ: -31.0, maxZ: -25.0, kind: 'infra' },
  { minX: -70.5, maxX: -65.5, minZ: -31.0, maxZ: -25.0, kind: 'infra' },
  { minX: 53.5, maxX: 58.5, minZ: -31.0, maxZ: -25.0, kind: 'infra' },
  { minX: -28.5, maxX: -23.5, minZ: 21.5, maxZ: 26.5, kind: 'infra' },
  { minX: 23.5, maxX: 28.5, minZ: 21.5, maxZ: 26.5, kind: 'infra' },
  // Hollow Enterable Foreign Presidential Palaces, Ministries of Defense & Military Base Bunkers
  ...NATION_SPECS.flatMap((n) => {
    const [px, , pz] = n.palacePos;
    const [mx, , mz] = getNationMinistryOfDefensePos(n);
    const [bx, , bz] = getNationMilitaryBasePos(n);
    const boxes: ObstacleBox[] = [
      // Foreign Presidential Palace (28m x 24m hollow hall: x ± 14, z: pz-24..pz, South doorway |dx| <= 4.0)
      { minX: px - 14.2, maxX: px + 14.2, minZ: pz - 24.2, maxZ: pz - 23.0, kind: 'palace_wall' },
      { minX: px - 14.2, maxX: px - 13.0, minZ: pz - 24.2, maxZ: pz + 0.2, kind: 'palace_wall' },
      { minX: px + 13.0, maxX: px + 14.2, minZ: pz - 24.2, maxZ: pz + 0.2, kind: 'palace_wall' },
      { minX: px - 14.2, maxX: px - 4.0, minZ: pz - 1.1, maxZ: pz + 0.2, kind: 'palace_wall' },
      { minX: px + 4.0, maxX: px + 14.2, minZ: pz - 1.1, maxZ: pz + 0.2, kind: 'palace_wall' },
      // Presidential Executive Desk inside Hall
      { minX: px - 2.3, maxX: px + 2.3, minZ: pz - 18.4, maxZ: pz - 16.8, kind: 'palace_wall' },
      // Flanking Ceremonial Wings on Modern Luxury Palaces
      ...(n.tier === 'luxury_modern'
        ? [
            { minX: px - 23.2, maxX: px - 14.2, minZ: pz - 13.5, maxZ: pz - 1.0, kind: 'palace_wall' as const },
            { minX: px + 14.2, maxX: px + 23.2, minZ: pz - 13.5, maxZ: pz - 1.0, kind: 'palace_wall' as const },
          ]
        : []),
      // Enterable Foreign Ministry of Defense (28m x 22m, South double blast door |dx| <= 3.6 at z = mz + 11)
      { minX: mx - 14.0, maxX: mx + 14.0, minZ: mz - 11.0, maxZ: mz - 9.9, kind: 'infra' },
      { minX: mx - 14.0, maxX: mx - 12.9, minZ: mz - 11.0, maxZ: mz + 11.0, kind: 'infra' },
      { minX: mx + 12.9, maxX: mx + 14.0, minZ: mz - 11.0, maxZ: mz + 11.0, kind: 'infra' },
      { minX: mx - 14.0, maxX: mx - 3.6, minZ: mz + 9.9, maxZ: mz + 11.0, kind: 'infra' },
      { minX: mx + 3.6, maxX: mx + 14.0, minZ: mz + 9.9, maxZ: mz + 11.0, kind: 'infra' },
      { minX: mx - 2.2, maxX: mx + 2.2, minZ: mz - 1.5, maxZ: mz + 1.5, kind: 'infra' },
      // Enterable Foreign Military Base Command Bunker (16m x 12m, South doorway |dx| <= 3.0 at z = bz + 6)
      { minX: bx - 8.0, maxX: bx + 8.0, minZ: bz - 6.0, maxZ: bz - 5.0, kind: 'infra' },
      { minX: bx - 8.0, maxX: bx - 7.0, minZ: bz - 6.0, maxZ: bz + 6.0, kind: 'infra' },
      { minX: bx + 7.0, maxX: bx + 8.0, minZ: bz - 6.0, maxZ: bz + 6.0, kind: 'infra' },
      { minX: bx - 8.0, maxX: bx - 3.0, minZ: bz + 5.0, maxZ: bz + 6.0, kind: 'infra' },
      { minX: bx + 3.0, maxX: bx + 8.0, minZ: bz + 5.0, maxZ: bz + 6.0, kind: 'infra' },
      // Arsenal Munitions Hangars flanking Command Bunker
      { minX: bx - 17.5, maxX: bx - 10.5, minZ: bz - 6.0, maxZ: bz + 7.0, kind: 'infra' },
      { minX: bx + 10.5, maxX: bx + 17.5, minZ: bz - 6.0, maxZ: bz + 7.0, kind: 'infra' },
    ];
    return boxes;
  }),
];

// Doorway-gapped exterior & interior walls for Our Intelligence Wing + Private HQ Office + Advisors Council Wing
export const HQ_WALL_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  // Front marble walls leaving central x=-3.8..+3.8 double-doorway wide open
  { minX: -13.9, maxX: -3.9, minZ: 11.1, maxZ: 11.9, kind: 'our_wall' },
  { minX: 3.9, maxX: 13.9, minZ: 11.1, maxZ: 11.9, kind: 'our_wall' },
  // West & East perimeter walls along Intel, Private HQ & Advisors Council wings (z = 11.1..51.9)
  { minX: -13.9, maxX: -13.1, minZ: 11.1, maxZ: 51.9, kind: 'our_wall' },
  { minX: 13.1, maxX: 13.9, minZ: 11.1, maxZ: 51.9, kind: 'our_wall' },
  // Partition wall at z=26.0 leaving central x=-2.1..+2.1 HQ doorway open
  { minX: -13.6, maxX: -2.2, minZ: 25.6, maxZ: 26.4, kind: 'our_wall' },
  { minX: 2.2, maxX: 13.6, minZ: 25.6, maxZ: 26.4, kind: 'our_wall' },
  // Partition wall at z=37.5 behind Commander desk leaving right-side doorway x=8.5..12.5 open into Advisors Council Wing
  { minX: -13.9, maxX: 8.4, minZ: 37.1, maxZ: 37.9, kind: 'our_wall' },
  { minX: 12.6, maxX: 13.9, minZ: 37.1, maxZ: 37.9, kind: 'our_wall' },
  // South marble wall closing Advisors Council Wing at z=51.5
  { minX: -13.9, maxX: 13.9, minZ: 51.1, maxZ: 51.9, kind: 'our_wall' },
];

export const PARADE_PERIMETER = {
  minX: -288,
  maxX: -122,
  minZ: 626,
  maxZ: 728,
  wallHeight: 4.8,
  wallThick: 1.6,
  gateHalfGap: 9.0,
} as const;

export interface ParadeGateSpec {
  id: 'north' | 'south' | 'west' | 'east';
  cx: number;
  cz: number;
  axis: 'x' | 'z';
  halfGap: number;
}

export const PARADE_GATE_SPECS: ReadonlyArray<ParadeGateSpec> = [
  { id: 'north', cx: -205, cz: PARADE_PERIMETER.minZ, axis: 'x', halfGap: PARADE_PERIMETER.gateHalfGap },
  { id: 'south', cx: -205, cz: PARADE_PERIMETER.maxZ, axis: 'x', halfGap: PARADE_PERIMETER.gateHalfGap },
  { id: 'west', cx: PARADE_PERIMETER.minX, cz: 682, axis: 'z', halfGap: PARADE_PERIMETER.gateHalfGap },
  { id: 'east', cx: PARADE_PERIMETER.maxX, cz: 682, axis: 'z', halfGap: PARADE_PERIMETER.gateHalfGap },
];

export const PARADE_WALL_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  // North Parade Wall (gap at x = -214..-196 for North Gate)
  { minX: PARADE_PERIMETER.minX, maxX: -205 - PARADE_PERIMETER.gateHalfGap, minZ: PARADE_PERIMETER.minZ - 0.9, maxZ: PARADE_PERIMETER.minZ + 0.9, kind: 'training_wall' },
  { minX: -205 + PARADE_PERIMETER.gateHalfGap, maxX: PARADE_PERIMETER.maxX, minZ: PARADE_PERIMETER.minZ - 0.9, maxZ: PARADE_PERIMETER.minZ + 0.9, kind: 'training_wall' },
  // South Parade Wall (gap at x = -214..-196 for South Gate)
  { minX: PARADE_PERIMETER.minX, maxX: -205 - PARADE_PERIMETER.gateHalfGap, minZ: PARADE_PERIMETER.maxZ - 0.9, maxZ: PARADE_PERIMETER.maxZ + 0.9, kind: 'training_wall' },
  { minX: -205 + PARADE_PERIMETER.gateHalfGap, maxX: PARADE_PERIMETER.maxX, minZ: PARADE_PERIMETER.maxZ - 0.9, maxZ: PARADE_PERIMETER.maxZ + 0.9, kind: 'training_wall' },
  // West Parade Wall (gap at z = 673..691 for West Gate)
  { minX: PARADE_PERIMETER.minX - 0.9, maxX: PARADE_PERIMETER.minX + 0.9, minZ: PARADE_PERIMETER.minZ, maxZ: 682 - PARADE_PERIMETER.gateHalfGap, kind: 'training_wall' },
  { minX: PARADE_PERIMETER.minX - 0.9, maxX: PARADE_PERIMETER.minX + 0.9, minZ: 682 + PARADE_PERIMETER.gateHalfGap, maxZ: PARADE_PERIMETER.maxZ, kind: 'training_wall' },
  // East Parade Wall (gap at z = 673..691 for East Gate)
  { minX: PARADE_PERIMETER.maxX - 0.9, maxX: PARADE_PERIMETER.maxX + 0.9, minZ: PARADE_PERIMETER.minZ, maxZ: 682 - PARADE_PERIMETER.gateHalfGap, kind: 'training_wall' },
  { minX: PARADE_PERIMETER.maxX - 0.9, maxX: PARADE_PERIMETER.maxX + 0.9, minZ: 682 + PARADE_PERIMETER.gateHalfGap, maxZ: PARADE_PERIMETER.maxZ, kind: 'training_wall' },
];

export const WORLD_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  ...CITY_AND_FOREIGN_OBSTACLES,
  ...HQ_WALL_OBSTACLES,
  ...INTEL_BASE_WALL_OBSTACLES,
  ...IRAQ_BORDER_WALL_OBSTACLES,
  ...PARADE_WALL_OBSTACLES,
];

export const PLAYER_JET_ORDER: PlayerJetType[] = ['stealth_jet', 'ru_jet'];

export const PLAYER_JET_CONFIGS: Record<PlayerJetType, PlayerJetConfig> = {
  stealth_jet: {
    id: 'stealth_jet',
    labelShort: 'شبح',
    codeName: 'F-35 / F-22',
    cruiseSpeed: 68,
    turnRate: 2.0,
    cannonDamage: 36,
    cannonCooldown: 0.08,
    missileDamage: 180,
    missileSpeed: 235,
  },
  ru_jet: {
    id: 'ru_jet',
    labelShort: 'روسية',
    codeName: 'Su-57 / Su-35',
    cruiseSpeed: 65,
    turnRate: 2.15,
    cannonDamage: 40,
    cannonCooldown: 0.09,
    missileDamage: 190,
    missileSpeed: 225,
  },
};

export const WEAPON_ORDER: WeaponType[] = [
  'rifle',
  'manpads',
  'heavy_aa',
  'patriot',
  'thaad',
  's400',
  'hq9',
  'laser',
  'hypersonic',
];

export const ENEMY_CONFIGS: Record<EnemyType, EnemyArchetypeConfig> = {
  drone: {
    type: 'drone',
    codeName: 'UAV-136',
    maxHp: 55,
    speed: 25,
    minAltitude: 22,
    maxAltitude: 46,
    rcs: 0.72,
    rewardCredits: 115,
    rewardScore: 150,
    baseDamage: 5,
    attackCooldown: 6.2,
    windupDuration: 0.75,
  },
  helicopter: {
    type: 'helicopter',
    codeName: 'Mi-28N',
    maxHp: 100,
    speed: 19,
    minAltitude: 20,
    maxAltitude: 38,
    rcs: 1.0,
    rewardCredits: 175,
    rewardScore: 240,
    baseDamage: 7,
    attackCooldown: 5.8,
    windupDuration: 0.8,
  },
  fighter: {
    type: 'fighter',
    codeName: 'Su-35 / F-16',
    maxHp: 145,
    speed: 44,
    minAltitude: 46,
    maxAltitude: 96,
    rcs: 0.85,
    rewardCredits: 265,
    rewardScore: 420,
    baseDamage: 9,
    attackCooldown: 5.2,
    windupDuration: 0.75,
  },
  stealth: {
    type: 'stealth',
    codeName: 'Stealth',
    maxHp: 190,
    speed: 40,
    minAltitude: 58,
    maxAltitude: 112,
    rcs: 0.22,
    rewardCredits: 430,
    rewardScore: 720,
    baseDamage: 12,
    attackCooldown: 5.4,
    windupDuration: 0.8,
  },
  bomber: {
    type: 'bomber',
    codeName: 'Tu-160 / B-2',
    maxHp: 320,
    speed: 28,
    minAltitude: 88,
    maxAltitude: 132,
    rcs: 0.68,
    rewardCredits: 620,
    rewardScore: 1050,
    baseDamage: 16,
    attackCooldown: 7.4,
    windupDuration: 1.0,
  },
};

export function createInitialEmbassies(): EmbassyStatus[] {
  return EMBASSY_SPECS.map((s) => ({
    id: s.id,
    code: s.code,
    atWar: false,
    hp: s.maxHp,
    maxHp: s.maxHp,
    palaceHp: s.palaceMaxHp,
    palaceMaxHp: s.palaceMaxHp,
  }));
}

export function createInitialInfrastructure(): InfraStatus[] {
  return INFRA_SPECS.map((s) => ({
    id: s.id,
    destroyed: false,
    hp: s.maxHp,
    maxHp: s.maxHp,
  }));
}

export function createInitialUpgrades(): UpgradeState {
  return {
    closeInLevel: 1,
    usLevel: 1,
    ruLevel: 1,
    cnLevel: 1,
    radarLevel: 1,
    forcesLevel: 1,
  };
}

/**
 * Pure diplomacy rule: Embassies NEVER trigger war or internal armed conflict even if struck.
 * Structural HP updates visually, while atWar and newlyDeclaredWar stay permanently false.
 */
export function applyEmbassyAttack(
  embassies: EmbassyStatus[],
  embassyId: EmbassyId,
  damage: number,
  targetKind: 'embassy' | 'palace' = 'embassy',
): {
  nextEmbassies: EmbassyStatus[];
  newlyDeclaredWar: boolean;
  anyWarDeclared: boolean;
} {
  const nextEmbassies = embassies.map((e) => {
    if (e.id !== embassyId) return e;
    const dmg = Math.max(0, damage);
    return {
      ...e,
      atWar: false,
      hp: targetKind === 'embassy' ? Math.max(0, Math.round(e.hp - dmg)) : e.hp,
      palaceHp: targetKind === 'palace' ? Math.max(0, Math.round(e.palaceHp - dmg)) : e.palaceHp,
    };
  });
  return {
    nextEmbassies,
    newlyDeclaredWar: false,
    anyWarDeclared: false,
  };
}

export function applyInfraDamage(
  infra: InfraStatus[],
  infraId: InfraId,
  damage: number,
): {
  nextInfra: InfraStatus[];
  justDestroyed: boolean;
} {
  let justDestroyed = false;
  const nextInfra = infra.map((item) => {
    if (item.id !== infraId || item.destroyed) return item;
    const nextHp = Math.max(0, Math.round(item.hp - Math.max(0, damage)));
    const destroyed = nextHp <= 0;
    if (destroyed) justDestroyed = true;
    return { ...item, hp: nextHp, destroyed };
  });
  return { nextInfra, justDestroyed };
}

/**
 * Tactical modifiers driven by Infrastructure status + Weather + Time of Day
 */
export function getEnvironmentTacticalModifiers(params: {
  timeOfDay: TimeOfDay;
  weather: WeatherType;
  infra: InfraStatus[];
  ewJamActive: boolean;
}): {
  cityLightsOn: boolean;
  visibilityFactor: number;
  radarRangeFactor: number;
  enemyAccuracyFactor: number;
  enemyRespawnDelayMult: number;
} {
  const powerDown = params.infra.some((i) => i.id === 'power_plant' && i.destroyed);
  const commsDown = params.infra.some((i) => i.id === 'comms_radar' && i.destroyed);
  const fuelDown = params.infra.some((i) => i.id === 'fuel_depot' && i.destroyed);
  const bridgeDown = params.infra.some((i) => i.id === 'coastal_bridge' && i.destroyed);

  const cityLightsOn = (params.timeOfDay === 'night' || params.timeOfDay === 'sunset') && !powerDown;

  let visibilityFactor = 1.0;
  if (params.timeOfDay === 'night') visibilityFactor *= 0.72;
  else if (params.timeOfDay === 'sunset') visibilityFactor *= 0.88;

  if (params.weather === 'fog') visibilityFactor *= 0.65;
  else if (params.weather === 'rain') visibilityFactor *= 0.82;
  else if (params.weather === 'storm') visibilityFactor *= 0.68;

  let radarRangeFactor = 1.0;
  if (params.weather === 'storm') radarRangeFactor *= 0.84;
  else if (params.weather === 'rain') radarRangeFactor *= 0.92;

  let enemyAccuracyFactor = 1.0;
  if (commsDown) enemyAccuracyFactor *= 0.58;
  if (params.ewJamActive) enemyAccuracyFactor *= 0.25;
  if (params.weather === 'storm' || params.weather === 'fog') enemyAccuracyFactor *= 0.8;

  let enemyRespawnDelayMult = 1.0;
  if (fuelDown) enemyRespawnDelayMult *= 1.45;
  if (bridgeDown) enemyRespawnDelayMult *= 1.25;

  return {
    cityLightsOn,
    visibilityFactor,
    radarRangeFactor,
    enemyAccuracyFactor,
    enemyRespawnDelayMult,
  };
}

/**
 * Logical bounded escalation budget based on how many embassies are at war.
 * Scales smoothly up to 60 enemy soldiers when war is declared.
 */
export function getHostileForceCap(warEmbassyCount: number): {
  maxAircraft: number;
  maxSoldiers: number;
  maxArmor: number;
} {
  if (warEmbassyCount <= 0) {
    return { maxAircraft: 0, maxSoldiers: 0, maxArmor: 0 };
  }
  return {
    maxAircraft: Math.min(7, 2 + warEmbassyCount * 2),
    maxSoldiers: Math.min(MAX_ENEMY_SOLDIERS, warEmbassyCount * 270),
    maxArmor: Math.min(6, warEmbassyCount + 2),
  };
}

/**
 * Escalating war wave pacing: scales enemy aircraft, 60 hostile ground troops,
 * MLRS missile salvo sizes, and spawn cadence cleanly based on war embassies + battle duration.
 */
export function computeWarWaveConfig(
  warEmbassyCount: number,
  warElapsedSec: number,
): {
  waveLevel: number;
  maxAircraft: number;
  maxSoldiers: number;
  maxArmor: number;
  enemyMlrsCooldown: number;
  missileSalvoCount: number;
  aircraftAttackMult: number;
} {
  if (warEmbassyCount <= 0) {
    return {
      waveLevel: 0,
      maxAircraft: 0,
      maxSoldiers: 0,
      maxArmor: 0,
      enemyMlrsCooldown: 99,
      missileSalvoCount: 0,
      aircraftAttackMult: 1,
    };
  }
  const waveLevel = Math.min(5, warEmbassyCount + Math.floor(Math.max(0, warElapsedSec) / 28));
  const baseCap = getHostileForceCap(warEmbassyCount);
  return {
    waveLevel,
    maxAircraft: Math.min(9, baseCap.maxAircraft + Math.floor((waveLevel - 1) / 2)),
    maxSoldiers: MAX_ENEMY_SOLDIERS,
    maxArmor: Math.min(6, baseCap.maxArmor + Math.floor(waveLevel / 3)),
    enemyMlrsCooldown: Math.max(3.4, 7.2 - waveLevel * 0.75),
    missileSalvoCount: Math.min(5, 2 + Math.floor(waveLevel / 2)),
    aircraftAttackMult: Math.max(0.55, 1.0 - (waveLevel - 1) * 0.09),
  };
}

/**
 * Pure check identifying dedicated Air-Defense SAM systems that must launch vertically into
 * high altitude above all buildings and never strike streets or houses.
 */
export function isAirDefenseSamWeapon(weapon: WeaponType): boolean {
  return (
    weapon === 'patriot' ||
    weapon === 'thaad' ||
    weapon === 's400' ||
    weapon === 'hq9' ||
    weapon === 'hypersonic'
  );
}

/**
 * Pure proportional-navigation lead interception kinematics for SAM interceptors:
 * 1. Climbs steeply upward until clearing rooftops (y >= minSkyFloor) & climbTimer finishes.
 * 2. Computes predicted lead point against moving aerial targets (pos + targetVel * tGo)
 *    with proportional curved pursuit and airburst proximity detonation.
 * 3. Never dives below minSkyFloor (22m) and safely self-detonates at high altitude if no aerial target exists.
 */
export function computeSamFlightStep(params: {
  pos: { x: number; y: number; z: number };
  vel: { x: number; y: number; z: number };
  targetSpeed: number;
  turnRate: number;
  climbTimer: number;
  dt: number;
  aerialTarget: { x: number; y: number; z: number } | null;
  targetVel?: { x: number; y: number; z: number } | null;
  minSkyFloor?: number;
  hitRadius?: number;
}): {
  pos: { x: number; y: number; z: number };
  vel: { x: number; y: number; z: number };
  climbTimer: number;
  shouldAirburst: boolean;
} {
  const {
    pos,
    vel,
    targetSpeed,
    turnRate,
    dt,
    aerialTarget,
    targetVel = null,
    minSkyFloor = 22,
    hitRadius = 6.5,
  } = params;
  const climbTimer = Math.max(0, params.climbTimer - dt);

  // Phase 1: Vertical climb clear above all rooftops & skyscrapers
  if (climbTimer > 0 || pos.y < minSkyFloor) {
    const upSpeed = Math.max(38, targetSpeed * 0.42);
    const nvx = vel.x * Math.max(0, 1 - dt * 2.5);
    const nvy = Math.max(upSpeed, vel.y);
    const nvz = vel.z * Math.max(0, 1 - dt * 2.5);
    return {
      pos: {
        x: pos.x + nvx * dt,
        y: pos.y + nvy * dt,
        z: pos.z + nvz * dt,
      },
      vel: { x: nvx, y: nvy, z: nvz },
      climbTimer,
      shouldAirburst: false,
    };
  }

  // Phase 2: No airborne target remaining -> safe high-altitude airburst (never dive into city)
  if (!aerialTarget) {
    return {
      pos: {
        x: pos.x + vel.x * dt,
        y: pos.y + Math.max(8, vel.y) * dt,
        z: pos.z + vel.z * dt,
      },
      vel: { x: vel.x, y: Math.max(8, vel.y), z: vel.z },
      climbTimer: 0,
      shouldAirburst: true,
    };
  }

  const rawDx = aerialTarget.x - pos.x;
  const rawDy = Math.max(minSkyFloor, aerialTarget.y) - pos.y;
  const rawDz = aerialTarget.z - pos.z;
  const rawDist = Math.hypot(rawDx, rawDy, rawDz);

  // Proximity fuse check against moving threat
  if (rawDist <= hitRadius) {
    return {
      pos: { x: aerialTarget.x, y: Math.max(minSkyFloor, aerialTarget.y), z: aerialTarget.z },
      vel: { x: vel.x, y: vel.y, z: vel.z },
      climbTimer: 0,
      shouldAirburst: true,
    };
  }

  // Phase 3: Proportional-navigation lead point prediction
  const leadTime = targetVel ? Math.min(1.85, Math.max(0.05, rawDist / Math.max(40, targetSpeed))) : 0;
  const aimX = aerialTarget.x + (targetVel ? targetVel.x * leadTime * 0.85 : 0);
  const aimY = Math.max(minSkyFloor, aerialTarget.y + (targetVel ? targetVel.y * leadTime * 0.65 : 0));
  const aimZ = aerialTarget.z + (targetVel ? targetVel.z * leadTime * 0.85 : 0);

  const tx = aimX - pos.x;
  const ty = aimY - pos.y;
  const tz = aimZ - pos.z;
  const len = Math.hypot(tx, ty, tz) || 1;
  const desX = (tx / len) * targetSpeed;
  const desY = (ty / len) * targetSpeed;
  const desZ = (tz / len) * targetSpeed;

  const alpha = Math.min(1, turnRate * dt);
  let nvx = vel.x + (desX - vel.x) * alpha;
  let nvy = vel.y + (desY - vel.y) * alpha;
  let nvz = vel.z + (desZ - vel.z) * alpha;

  // Hard floor safety: never dive below minSkyFloor once airborne
  if (pos.y <= minSkyFloor + 4 && nvy < 0) {
    nvy = Math.max(4, Math.abs(nvy) * 0.35);
  }
  const nLen = Math.hypot(nvx, nvy, nvz) || 1;
  nvx = (nvx / nLen) * targetSpeed;
  nvy = (nvy / nLen) * targetSpeed;
  nvz = (nvz / nLen) * targetSpeed;

  return {
    pos: {
      x: pos.x + nvx * dt,
      y: Math.max(minSkyFloor, pos.y + nvy * dt),
      z: pos.z + nvz * dt,
    },
    vel: { x: nvx, y: nvy, z: nvz },
    climbTimer: 0,
    shouldAirburst: false,
  };
}

export interface OrientedObstacleBox {
  id: string;
  nationId: NationId;
  cx: number;
  cz: number;
  halfW: number;
  halfD: number;
  cosY: number;
  sinY: number;
  boundingR: number;
  kind: 'border_checkpoint_wall';
}

/**
 * Exact rotated OBB colliders for all 13 border checkpoints (left/right 110m frontier walls,
 * return flank wings, watchtowers, and booths), keeping the central |localX| <= 6.2 highway clear.
 */
export const NATION_BORDER_CHECKPOINT_WALLS: ReadonlyArray<OrientedObstacleBox> = (() => {
  const list: OrientedObstacleBox[] = [];
  for (const spec of NATION_SPECS) {
    const [bx, , bz] = spec.borderPos;
    const cosY = Math.cos(spec.borderRotationY);
    const sinY = Math.sin(spec.borderRotationY);
    const addLocal = (idSuffix: string, lx: number, lz: number, halfW: number, halfD: number) => {
      // Three.js rotation.y: worldX = bx + lx*cosY + lz*sinY, worldZ = bz - lx*sinY + lz*cosY
      const cx = bx + lx * cosY + lz * sinY;
      const cz = bz - lx * sinY + lz * cosY;
      list.push({
        id: `${spec.id}_${idSuffix}`,
        nationId: spec.id,
        cx,
        cz,
        halfW,
        halfD,
        cosY,
        sinY,
        boundingR: Math.hypot(halfW, halfD) + 1.0,
        kind: 'border_checkpoint_wall',
      });
    };
    for (const side of [-1, 1] as const) {
      const tag = side < 0 ? 'w' : 'e';
      // 110m Frontier Wall at localX = ±65
      addLocal(`wall_${tag}`, side * 65, 0, 55.2, 1.4);
      // Corner Return Flank Wing Wall sealing ends at localX = ±120, localZ = 0..28
      addLocal(`wing_${tag}`, side * 120, 14, 1.5, 14.5);
      // Checkpoint Watchtower at localX = ±12.2
      addLocal(`tower_${tag}`, side * 12.2, 0, 2.4, 2.4);
      // Checkpoint Guard Booth at localX = ±8.0
      addLocal(`booth_${tag}`, side * 8.0, 0.3, 1.7, 2.1);
    }
  }
  return list;
})();

function resolveOrientedBoxPass(
  rx: number,
  rz: number,
  radius: number,
  obb: OrientedObstacleBox,
): { x: number; z: number; hit: boolean } {
  const dxW = rx - obb.cx;
  const dzW = rz - obb.cz;
  const maxR = obb.boundingR + radius;
  if (dxW * dxW + dzW * dzW > maxR * maxR) {
    return { x: rx, z: rz, hit: false };
  }
  // Inverse rotation.y
  const lx = dxW * obb.cosY - dzW * obb.sinY;
  const lz = dxW * obb.sinY + dzW * obb.cosY;
  const kx = Math.max(-obb.halfW, Math.min(lx, obb.halfW));
  const kz = Math.max(-obb.halfD, Math.min(lz, obb.halfD));
  const dlx = lx - kx;
  const dlz = lz - kz;
  const distSq = dlx * dlx + dlz * dlz;
  if (distSq >= radius * radius) {
    return { x: rx, z: rz, hit: false };
  }
  let pushLx = lx;
  let pushLz = lz;
  if (distSq > 1e-6) {
    const dist = Math.sqrt(distSq);
    const push = radius - dist + 0.03;
    pushLx += (dlx / dist) * push;
    pushLz += (dlz / dist) * push;
  } else {
    const penW = obb.halfW - Math.abs(lx);
    const penD = obb.halfD - Math.abs(lz);
    if (penD <= penW) {
      pushLz = (lz >= 0 ? 1 : -1) * (obb.halfD + radius + 0.04);
    } else {
      pushLx = (lx >= 0 ? 1 : -1) * (obb.halfW + radius + 0.04);
    }
  }
  return {
    x: obb.cx + pushLx * obb.cosY + pushLz * obb.sinY,
    z: obb.cz - pushLx * obb.sinY + pushLz * obb.cosY,
    hit: true,
  };
}

export interface ObstacleSpatialGrid {
  cellSize: number;
  boxes: ReadonlyArray<ObstacleBox>;
  borderWalls: ReadonlyArray<OrientedBox>;
  cells: Map<number, number[]>;
  borderCells: Map<number, number[]>;
  visitMarks: Int32Array;
  borderVisitMarks: Int32Array;
  visitStamp: number;
}

function spatialCellKey(cx: number, cz: number): number {
  return ((cx + 256) << 12) ^ ((cz + 256) & 4095);
}

/**
 * Builds an O(1) spatial hash grid over all static/dynamic ObstacleBoxes and rotated border walls
 * so per-frame soldier/vehicle collision avoidance runs ~50x faster with zero heap allocation.
 */
export function buildObstacleSpatialGrid(
  obstacles: ReadonlyArray<ObstacleBox>,
  borderWalls: ReadonlyArray<OrientedBox> = NATION_BORDER_CHECKPOINT_WALLS,
  cellSize = 42,
): ObstacleSpatialGrid {
  const cells = new Map<number, number[]>();
  const borderCells = new Map<number, number[]>();

  for (let i = 0; i < obstacles.length; i++) {
    const b = obstacles[i];
    const minCx = Math.floor((b.minX - 6) / cellSize);
    const maxCx = Math.floor((b.maxX + 6) / cellSize);
    const minCz = Math.floor((b.minZ - 6) / cellSize);
    const maxCz = Math.floor((b.maxZ + 6) / cellSize);
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const key = spatialCellKey(cx, cz);
        let arr = cells.get(key);
        if (!arr) {
          arr = [];
          cells.set(key, arr);
        }
        arr.push(i);
      }
    }
  }

  for (let i = 0; i < borderWalls.length; i++) {
    const ob = borderWalls[i];
    const r = Math.hypot(ob.halfW, ob.halfD) + 6;
    const minCx = Math.floor((ob.cx - r) / cellSize);
    const maxCx = Math.floor((ob.cx + r) / cellSize);
    const minCz = Math.floor((ob.cz - r) / cellSize);
    const maxCz = Math.floor((ob.cz + r) / cellSize);
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const key = spatialCellKey(cx, cz);
        let arr = borderCells.get(key);
        if (!arr) {
          arr = [];
          borderCells.set(key, arr);
        }
        arr.push(i);
      }
    }
  }

  return {
    cellSize,
    boxes: obstacles,
    borderWalls,
    cells,
    borderCells,
    visitMarks: new Int32Array(Math.max(1, obstacles.length)),
    borderVisitMarks: new Int32Array(Math.max(1, borderWalls.length)),
    visitStamp: 1,
  };
}

/**
 * Resolves circle vs world-building AABB collisions (plus rotated border checkpoint OBBs
 * when querying full world obstacle sets) across multiple passes so soldiers, tanks,
 * Humvees, MLRS, and player movement never clip into buildings or perimeter walls.
 * Accepts an optional prebuilt ObstacleSpatialGrid for O(1) cell lookup.
 */
export function resolveCircleObstacleCollision(
  x: number,
  z: number,
  radius: number,
  obstacles: ReadonlyArray<ObstacleBox> = WORLD_OBSTACLES,
  spatialGrid?: ObstacleSpatialGrid,
): { x: number; z: number; collided: boolean } {
  let rx = x;
  let rz = z;
  let collided = false;
  const rSq = radius * radius;
  const boxes = spatialGrid ? spatialGrid.boxes : obstacles;
  const checkBorderObbs = spatialGrid ? spatialGrid.borderWalls.length > 0 : boxes.length >= 20;

  if (spatialGrid) {
    const cellSize = spatialGrid.cellSize;
    const minCx = Math.floor((rx - radius - 4) / cellSize);
    const maxCx = Math.floor((rx + radius + 4) / cellSize);
    const minCz = Math.floor((rz - radius - 4) / cellSize);
    const maxCz = Math.floor((rz + radius + 4) / cellSize);

    const overlapsGrid = (cx: number, cz: number): boolean => {
      const stamp = ++spatialGrid.visitStamp;
      const gMinCx = Math.floor((cx - radius - 2) / cellSize);
      const gMaxCx = Math.floor((cx + radius + 2) / cellSize);
      const gMinCz = Math.floor((cz - radius - 2) / cellSize);
      const gMaxCz = Math.floor((cz + radius + 2) / cellSize);
      for (let gx = gMinCx; gx <= gMaxCx; gx++) {
        for (let gz = gMinCz; gz <= gMaxCz; gz++) {
          const key = spatialCellKey(gx, gz);
          const list = spatialGrid.cells.get(key);
          if (list) {
            for (let li = 0; li < list.length; li++) {
              const bi = list[li];
              if (spatialGrid.visitMarks[bi] === stamp) continue;
              spatialGrid.visitMarks[bi] = stamp;
              const b = boxes[bi];
              const kx = Math.max(b.minX, Math.min(cx, b.maxX));
              const kz = Math.max(b.minZ, Math.min(cz, b.maxZ));
              const dx = cx - kx;
              const dz = cz - kz;
              if (dx * dx + dz * dz < rSq) return true;
            }
          }
          const bList = spatialGrid.borderCells.get(key);
          if (bList) {
            for (let li = 0; li < bList.length; li++) {
              const obi = bList[li];
              if (spatialGrid.borderVisitMarks[obi] === stamp) continue;
              spatialGrid.borderVisitMarks[obi] = stamp;
              if (resolveOrientedBoxPass(cx, cz, radius, spatialGrid.borderWalls[obi]).hit) {
                return true;
              }
            }
          }
        }
      }
      return false;
    };

    for (let pass = 0; pass < 4; pass++) {
      let movedThisPass = false;
      const stamp = ++spatialGrid.visitStamp;
      for (let gx = minCx; gx <= maxCx; gx++) {
        for (let gz = minCz; gz <= maxCz; gz++) {
          const key = spatialCellKey(gx, gz);
          const list = spatialGrid.cells.get(key);
          if (list) {
            for (let li = 0; li < list.length; li++) {
              const i = list[li];
              if (spatialGrid.visitMarks[i] === stamp) continue;
              spatialGrid.visitMarks[i] = stamp;
              const box = boxes[i];
              const closestX = Math.max(box.minX, Math.min(rx, box.maxX));
              const closestZ = Math.max(box.minZ, Math.min(rz, box.maxZ));
              const dx = rx - closestX;
              const dz = rz - closestZ;
              const distSq = dx * dx + dz * dz;
              if (distSq < rSq) {
                collided = true;
                movedThisPass = true;
                if (distSq > 1e-6) {
                  const dist = Math.sqrt(distSq);
                  const push = radius - dist + 0.03;
                  rx += (dx / dist) * push;
                  rz += (dz / dist) * push;
                } else {
                  const c0x = box.minX - radius - 0.04;
                  const c1x = box.maxX + radius + 0.04;
                  const c2z = box.minZ - radius - 0.04;
                  const c3z = box.maxZ + radius + 0.04;
                  const p0 = Math.abs(rx - box.minX);
                  const p1 = Math.abs(box.maxX - rx);
                  const p2 = Math.abs(rz - box.minZ);
                  const p3 = Math.abs(box.maxZ - rz);
                  const minP = Math.min(p0, p1, p2, p3);
                  if (minP === p0 && !overlapsGrid(c0x, rz)) rx = c0x;
                  else if (minP === p1 && !overlapsGrid(c1x, rz)) rx = c1x;
                  else if (minP === p2 && !overlapsGrid(rx, c2z)) rz = c2z;
                  else if (!overlapsGrid(rx, c3z)) rz = c3z;
                  else if (minP === p0) rx = c0x;
                  else if (minP === p1) rx = c1x;
                  else if (minP === p2) rz = c2z;
                  else rz = c3z;
                }
              }
            }
          }
          if (checkBorderObbs) {
            const bList = spatialGrid.borderCells.get(key);
            if (bList) {
              for (let li = 0; li < bList.length; li++) {
                const k = bList[li];
                if (spatialGrid.borderVisitMarks[k] === stamp) continue;
                spatialGrid.borderVisitMarks[k] = stamp;
                const res = resolveOrientedBoxPass(rx, rz, radius, spatialGrid.borderWalls[k]);
                if (res.hit) {
                  collided = true;
                  movedThisPass = true;
                  rx = res.x;
                  rz = res.z;
                }
              }
            }
          }
        }
      }
      if (!movedThisPass) break;
    }

    if (collided && overlapsGrid(rx, rz)) {
      for (let ring = 2; ring <= 14; ring += 3) {
        let escaped = false;
        for (let a = 0; a < 8; a++) {
          const ang = (a / 8) * Math.PI * 2;
          const cx = rx + Math.cos(ang) * ring;
          const cz = rz + Math.sin(ang) * ring;
          if (!overlapsGrid(cx, cz)) {
            rx = cx;
            rz = cz;
            escaped = true;
            break;
          }
        }
        if (escaped) break;
      }
    }
    return { x: rx, z: rz, collided };
  }

  const overlapsAny = (cx: number, cz: number): boolean => {
    for (let j = 0; j < boxes.length; j++) {
      const b = boxes[j];
      const kx = Math.max(b.minX, Math.min(cx, b.maxX));
      const kz = Math.max(b.minZ, Math.min(cz, b.maxZ));
      const dx = cx - kx;
      const dz = cz - kz;
      if (dx * dx + dz * dz < rSq) return true;
    }
    if (checkBorderObbs) {
      for (let k = 0; k < NATION_BORDER_CHECKPOINT_WALLS.length; k++) {
        if (resolveOrientedBoxPass(cx, cz, radius, NATION_BORDER_CHECKPOINT_WALLS[k]).hit) return true;
      }
    }
    return false;
  };

  for (let pass = 0; pass < 5; pass++) {
    let movedThisPass = false;
    for (let i = 0; i < boxes.length; i++) {
      const box = boxes[i];
      const closestX = Math.max(box.minX, Math.min(rx, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(rz, box.maxZ));
      const dx = rx - closestX;
      const dz = rz - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < rSq) {
        collided = true;
        movedThisPass = true;
        if (distSq > 1e-6) {
          const dist = Math.sqrt(distSq);
          const push = radius - dist + 0.03;
          rx += (dx / dist) * push;
          rz += (dz / dist) * push;
        } else {
          const candidates = [
            { cx: box.minX - radius - 0.04, cz: rz, pen: Math.abs(rx - box.minX) },
            { cx: box.maxX + radius + 0.04, cz: rz, pen: Math.abs(box.maxX - rx) },
            { cx: rx, cz: box.minZ - radius - 0.04, pen: Math.abs(rz - box.minZ) },
            { cx: rx, cz: box.maxZ + radius + 0.04, pen: Math.abs(box.maxZ - rz) },
          ].sort((a, b) => a.pen - b.pen);

          const clearExit = candidates.find((c) => !overlapsAny(c.cx, c.cz)) ?? candidates[0];
          rx = clearExit.cx;
          rz = clearExit.cz;
        }
      }
    }
    if (checkBorderObbs) {
      for (let k = 0; k < NATION_BORDER_CHECKPOINT_WALLS.length; k++) {
        const res = resolveOrientedBoxPass(rx, rz, radius, NATION_BORDER_CHECKPOINT_WALLS[k]);
        if (res.hit) {
          collided = true;
          movedThisPass = true;
          rx = res.x;
          rz = res.z;
        }
      }
    }
    if (!movedThisPass) break;
  }

  if (overlapsAny(rx, rz)) {
    for (let ring = 2; ring <= 18; ring += 2) {
      let escaped = false;
      for (let a = 0; a < 8; a++) {
        const ang = (a / 8) * Math.PI * 2;
        const cx = rx + Math.cos(ang) * ring;
        const cz = rz + Math.sin(ang) * ring;
        if (!overlapsAny(cx, cz)) {
          rx = cx;
          rz = cz;
          escaped = true;
          break;
        }
      }
      if (escaped) break;
    }
  }

  return { x: rx, z: rz, collided };
}

/**
 * Swept anti-tunneling circle collision along (prevX,prevZ) -> (nextX,nextZ)
 * so high-speed vehicles or players can never skip through 2.4m-3.6m perimeter walls in one frame.
 */
export function resolveSweptCircleObstacleStep(
  prevX: number,
  prevZ: number,
  nextX: number,
  nextZ: number,
  radius: number,
  obstacles: ReadonlyArray<ObstacleBox> = WORLD_OBSTACLES,
  spatialGrid?: ObstacleSpatialGrid,
): { x: number; z: number; collided: boolean } {
  const dist = Math.hypot(nextX - prevX, nextZ - prevZ);
  const maxStep = Math.max(0.75, radius * 0.45);
  const steps = Math.min(12, Math.max(1, Math.ceil(dist / maxStep)));
  let cx = prevX;
  let cz = prevZ;
  let collided = false;
  const stepX = (nextX - prevX) / steps;
  const stepZ = (nextZ - prevZ) / steps;
  for (let s = 1; s <= steps; s++) {
    const res = resolveCircleObstacleCollision(
      cx + stepX,
      cz + stepZ,
      radius,
      obstacles,
      spatialGrid,
    );
    cx = res.x;
    cz = res.z;
    if (res.collided) {
      collided = true;
    }
  }
  return { x: cx, z: cz, collided };
}

const STEER_CANDIDATE_OFFSETS = [0, 0.45, -0.45, 0.9, -0.9, 1.35, -1.35, 1.85, -1.85, 2.45, -2.45, Math.PI];

/**
 * Smart obstacle-avoiding ground movement step: dual-probe steering fan for narrow gates +
 * wall-normal tangent sliding when facing long solid walls so units never get stuck or oscillate.
 */
export function computeObstacleAwareStep(params: {
  x: number;
  z: number;
  destX: number;
  destZ: number;
  speed: number;
  dt: number;
  radius: number;
  stuckBiasSign?: 1 | -1;
  obstacles?: ReadonlyArray<ObstacleBox>;
  spatialGrid?: ObstacleSpatialGrid;
}): { x: number; z: number; dirX: number; dirZ: number; moved: boolean } {
  const {
    x,
    z,
    destX,
    destZ,
    speed,
    dt,
    radius,
    stuckBiasSign = 1,
    obstacles = WORLD_OBSTACLES,
    spatialGrid,
  } = params;
  const toX = destX - x;
  const toZ = destZ - z;
  const dist = Math.hypot(toX, toZ);
  if (dist < 0.05 || speed <= 0 || dt <= 0) {
    const safe = resolveCircleObstacleCollision(x, z, radius, obstacles, spatialGrid);
    return { x: safe.x, z: safe.z, dirX: 0, dirZ: 0, moved: false };
  }

  const baseDx = toX / dist;
  const baseDz = toZ / dist;
  const stepLen = Math.min(dist, speed * dt);
  const nearProbe = Math.max(stepLen * 1.4, radius + 1.2);
  const farProbe = Math.max(stepLen * 2.6, radius + 2.8);

  const sgn = stuckBiasSign;
  let chosenDx = baseDx;
  let chosenDz = baseDz;
  let foundClear = false;
  let firstNearClearDx = baseDx;
  let firstNearClearDz = baseDz;
  let hasNearClear = false;
  let wallNormalX = 0;
  let wallNormalZ = 0;
  let hasWallNormal = false;

  for (let ai = 0; ai < STEER_CANDIDATE_OFFSETS.length; ai++) {
    const rawOffset = STEER_CANDIDATE_OFFSETS[ai];
    const ang = rawOffset * sgn;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const cdx = baseDx * c - baseDz * s;
    const cdz = baseDx * s + baseDz * c;
    const probeX = x + cdx * nearProbe;
    const probeZ = z + cdz * nearProbe;
    const nearCheck = resolveCircleObstacleCollision(
      probeX,
      probeZ,
      radius,
      obstacles,
      spatialGrid,
    );
    if (!nearCheck.collided) {
      if (!hasNearClear) {
        hasNearClear = true;
        firstNearClearDx = cdx;
        firstNearClearDz = cdz;
      }
      const farX = x + cdx * farProbe;
      const farZ = z + cdz * farProbe;
      const farCheck = resolveCircleObstacleCollision(
        farX,
        farZ,
        radius,
        obstacles,
        spatialGrid,
      );
      if (!farCheck.collided) {
        chosenDx = cdx;
        chosenDz = cdz;
        foundClear = true;
        break;
      } else if (ai === 0) {
        const nxRaw = farCheck.x - farX;
        const nzRaw = farCheck.z - farZ;
        const nLen = Math.hypot(nxRaw, nzRaw);
        if (nLen > 1e-4) {
          wallNormalX = nxRaw / nLen;
          wallNormalZ = nzRaw / nLen;
          hasWallNormal = true;
        }
      }
    } else if (ai === 0) {
      const nxRaw = nearCheck.x - probeX;
      const nzRaw = nearCheck.z - probeZ;
      const nLen = Math.hypot(nxRaw, nzRaw);
      if (nLen > 1e-4) {
        wallNormalX = nxRaw / nLen;
        wallNormalZ = nzRaw / nLen;
        hasWallNormal = true;
      }
    }

    // After narrow forward angles (0, ±0.45, ±0.9) fail to clear an obstacle, prefer sliding parallel along wall tangent
    if (ai === 4 && hasWallNormal) {
      const t1x = wallNormalZ * sgn + wallNormalX * 0.05;
      const t1z = -wallNormalX * sgn + wallNormalZ * 0.05;
      const t1Len = Math.hypot(t1x, t1z) || 1;
      const n1x = t1x / t1Len;
      const n1z = t1z / t1Len;
      const slideCheck = resolveCircleObstacleCollision(
        x + n1x * nearProbe,
        z + n1z * nearProbe,
        radius,
        obstacles,
        spatialGrid,
      );
      if (!slideCheck.collided) {
        chosenDx = n1x;
        chosenDz = n1z;
        foundClear = true;
        break;
      }
    }
  }

  if (!foundClear && hasNearClear) {
    chosenDx = firstNearClearDx;
    chosenDz = firstNearClearDz;
    foundClear = true;
  }

  const moveScalar = foundClear ? stepLen : stepLen * 0.45;
  const rawX = x + chosenDx * moveScalar;
  const rawZ = z + chosenDz * moveScalar;
  const resolved = resolveCircleObstacleCollision(rawX, rawZ, radius, obstacles, spatialGrid);
  return {
    x: resolved.x,
    z: resolved.z,
    dirX: chosenDx,
    dirZ: chosenDz,
    moved: Math.hypot(resolved.x - x, resolved.z - z) > 1e-4,
  };
}

export function isInsideOurEmbassy(x: number, z: number): boolean {
  return (
    x >= OUR_HQ_COMPLEX.minX &&
    x <= OUR_HQ_COMPLEX.maxX &&
    z >= OUR_HQ_COMPLEX.intelMinZ &&
    z <= OUR_HQ_COMPLEX.advisorsMaxZ
  );
}

export function isNearIntelConsole(x: number, z: number): boolean {
  return x >= -9.0 && x <= 9.0 && z >= 14.5 && z <= 25.5;
}

export function isNearHqDesk(x: number, z: number): boolean {
  return x >= -7.5 && x <= 7.5 && z >= 26.8 && z <= 36.6;
}

export function isInsideAdvisorsRoom(x: number, z: number): boolean {
  return (
    x >= OUR_HQ_COMPLEX.minX + 0.4 &&
    x <= OUR_HQ_COMPLEX.maxX - 0.4 &&
    z >= OUR_HQ_COMPLEX.advisorsMinZ &&
    z <= OUR_HQ_COMPLEX.advisorsMaxZ - 0.4
  );
}

export function isNearAdvisorsTable(x: number, z: number): boolean {
  const [tx, , tz] = OUR_HQ_COMPLEX.conferenceTablePos;
  return Math.hypot(x - tx, z - tz) <= 6.2 || isInsideAdvisorsRoom(x, z);
}

/**
 * Pure elevation surface query for walkable roofs, exterior stair ramps, watchtowers,
 * bunker tops, coastal pier/gangway/aircraft carrier deck, and interior embassy/HQ floors.
 * Respects currentFootY so ground units walk inside Our Embassy & Private HQ without snapping onto the roof,
 * while climbing the exterior staircase smoothly reaches the rooftop vantage deck (6.55m).
 */
export function getWalkableElevationAt(
  x: number,
  z: number,
  currentFootY = 0,
  tunnelRoofOpen = false,
): number {
  let maxElev = 0;

  // 1. Watchtowers + wide inclined ramps (West x=-22, East x=+22)
  for (const wt of CLIMBABLE_WATCHTOWERS) {
    if (Math.abs(x - wt.centerX) <= wt.halfW) {
      if (z >= wt.rampStartZ && z <= wt.rampEndZ) {
        const t = (z - wt.rampStartZ) / (wt.rampEndZ - wt.rampStartZ);
        maxElev = Math.max(maxElev, t * wt.deckHeight);
      } else if (z > wt.rampEndZ && z <= wt.deckEndZ) {
        maxElev = Math.max(maxElev, wt.deckHeight);
      }
    }
  }

  // 2. Our Embassy Exterior Staircase/Ramp on the East wall (x = 13.6..18.4, z = 12.0..28.5)
  if (x >= 13.6 && x <= 18.4 && z >= 12.0 && z <= 28.5) {
    const t = Math.min(1, Math.max(0, (z - 12.0) / (26.5 - 12.0)));
    maxElev = Math.max(maxElev, t * OUR_HQ_COMPLEX.roofY);
  }

  // 3. Our Embassy + Private HQ + Advisors Council Wing Interior Floor (y = 0.25) vs Rooftop Vantage Deck (y = 6.55)
  if (x >= -14.2 && x <= 14.2 && z >= 11.0 && z <= 52.0) {
    if (currentFootY >= 3.4) {
      maxElev = Math.max(maxElev, OUR_HQ_COMPLEX.roofY);
    } else if (x >= -13.5 && x <= 13.5 && z >= 11.5 && z <= 51.5) {
      maxElev = Math.max(maxElev, 0.25);
    }
  }

  // 3a. Walkable Coastal Bridge + Pier + Gangway Ramp + Aircraft Carrier Flight Deck (East Sea)
  if (z >= -76 && z <= -68) {
    if (x >= 118 && x <= 126) {
      const t = (x - 118) / 8;
      maxElev = Math.max(maxElev, 0.04 + t * 4.86);
    } else if (x > 126 && x <= 160) {
      maxElev = Math.max(maxElev, 4.9);
    } else if (x > 160 && x <= 209) {
      const t = (x - 160) / 49;
      maxElev = Math.max(maxElev, 4.9 + t * 3.4);
    }
  }
  if (
    x >= AIRCRAFT_CARRIER_DECK_BOUNDS.minX &&
    x <= AIRCRAFT_CARRIER_DECK_BOUNDS.maxX &&
    z >= AIRCRAFT_CARRIER_DECK_BOUNDS.minZ &&
    z <= AIRCRAFT_CARRIER_DECK_BOUNDS.maxZ
  ) {
    const atGangwayEntry = x <= 212 && z >= -76.5 && z <= -67.5;
    if (currentFootY >= 6.4 || atGangwayEntry) {
      maxElev = Math.max(maxElev, AIRCRAFT_CARRIER_DECK_BOUNDS.deckY);
    }
  }

  // 3b. Foreign Presidential Palaces, Ministries of Defense, Luxury Prison & City Diplomatic Palaces/Embassies Interior Floors
  if (currentFootY < 2.5) {
    if (isInsideLuxuryPrison(x, z)) {
      maxElev = Math.max(maxElev, LUXURY_PRISON_SPEC.floorY);
    } else if (isInsideForeignPalace(x, z) !== null) {
      maxElev = Math.max(maxElev, 0.24);
    } else if (isInsideAnyMinistryOfDefense(x, z) !== null) {
      maxElev = Math.max(maxElev, 0.24);
    } else if (isInsideCityPalace(x, z) !== null || isInsideCityEmbassyHall(x, z) !== null) {
      maxElev = Math.max(maxElev, 0.22);
    }
  }

  // 4. Forward Tactical Command Concrete Platforms (Hesco sniper berms at x = ±9.2, z = -22..-16)
  for (const sideX of [-9.2, 9.2]) {
    if (Math.abs(x - sideX) <= 2.3) {
      if (z >= -16.0 && z <= -12.5) {
        const t = (-12.5 - z) / 3.5;
        maxElev = Math.max(maxElev, t * 2.2);
      } else if (z >= -21.5 && z < -16.0) {
        maxElev = Math.max(maxElev, 2.2);
      }
    }
  }

  // 5. Grand Military Parade VIP Reviewing Stand + Side Access Ramps (x = -223..-187, z = 630.5..641.5)
  if (Math.abs(z - PARADE_PLAZA.standZ) <= PARADE_PLAZA.standDepth * 0.5 + 0.4) {
    const dxStand = Math.abs(x - PARADE_PLAZA.centerX);
    const halfStandW = PARADE_PLAZA.standWidth * 0.5;
    if (dxStand <= halfStandW) {
      maxElev = Math.max(maxElev, PARADE_PLAZA.standHeight);
    } else if (Math.abs(z - PARADE_PLAZA.standZ) <= 2.4) {
      const distFromEdge = dxStand - halfStandW;
      if (distFromEdge > 0 && distFromEdge <= 7.2) {
        maxElev = Math.max(maxElev, (1 - distFromEdge / 7.2) * PARADE_PLAZA.standHeight);
      }
    }
  }

  // 5b. Foreign Nation VIP Parade Reviewing Grandstands (every nation's south promenade stand)
  for (const spec of NATION_SPECS) {
    const plaza = getForeignParadePlazaSpec(spec);
    if (Math.abs(z - plaza.standZ) <= plaza.standDepth * 0.5 + 0.4) {
      const dxStand = Math.abs(x - plaza.centerX);
      const halfW = plaza.standWidth * 0.5;
      if (dxStand <= halfW) {
        maxElev = Math.max(maxElev, plaza.standHeight);
      } else if (Math.abs(z - plaza.standZ) <= 2.2) {
        const distFromEdge = dxStand - halfW;
        if (distFromEdge > 0 && distFromEdge <= 6.2) {
          maxElev = Math.max(maxElev, (1 - distFromEdge / 6.2) * plaza.standHeight);
        }
      }
    }
  }

  // 6. Secret Underground Bunker Tunnel Complex (South Portal inside Base z=740..692 -> Deep Hall z=692..435 -> North Desert Exit z=435..385)
  const tun = SECRET_UNDERGROUND_TUNNEL;
  const inTunnelX = Math.abs(x - tun.centerX) <= (tun.maxX - tun.minX) * 0.5 - 0.6;
  const inPortalX = Math.abs(x - tun.centerX) <= tun.portalHalfW;
  const onRampOrUnderground = currentFootY <= -0.2 || inPortalX || tunnelRoofOpen;
  if (inTunnelX && onRampOrUnderground) {
    if (z <= tun.southPortalTopZ && z >= tun.southRampEndZ && (inPortalX || currentFootY <= -0.25)) {
      const t = (tun.southPortalTopZ - z) / (tun.southPortalTopZ - tun.southRampEndZ);
      return t * tun.floorY;
    }
    if (z < tun.southRampEndZ && z > tun.northRampEndZ && (currentFootY <= -0.35 || tunnelRoofOpen)) {
      return tun.floorY;
    }
    if (z <= tun.northRampEndZ && z >= tun.northPortalTopZ && (inPortalX || currentFootY <= -0.25)) {
      const t = (z - tun.northPortalTopZ) / (tun.northRampEndZ - tun.northPortalTopZ);
      return t * tun.floorY;
    }
  }

  return maxElev;
}

export function isInsideUndergroundTunnel(x: number, z: number, footY: number): boolean {
  const tun = SECRET_UNDERGROUND_TUNNEL;
  return (
    footY <= -0.8 &&
    x >= tun.minX &&
    x <= tun.maxX &&
    z >= tun.northPortalTopZ &&
    z <= tun.southPortalTopZ
  );
}

export function isNearTunnelBlastDoor(x: number, z: number): 'south_base' | 'north_exit' | null {
  const tun = SECRET_UNDERGROUND_TUNNEL;
  if (Math.hypot(x - tun.centerX, z - tun.southDoorZ) <= 15) return 'south_base';
  if (Math.hypot(x - tun.centerX, z - tun.northDoorZ) <= 15) return 'north_exit';
  return null;
}

const TUNNEL_SURFACE_RIM_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  // Side concrete retaining walls flanking the South & North portal ramps (never let surface players step into shaft cutouts)
  {
    minX: SECRET_UNDERGROUND_TUNNEL.centerX - SECRET_UNDERGROUND_TUNNEL.portalHalfW - 1.5,
    maxX: SECRET_UNDERGROUND_TUNNEL.centerX - SECRET_UNDERGROUND_TUNNEL.portalHalfW + 0.25,
    minZ: SECRET_UNDERGROUND_TUNNEL.southRampEndZ,
    maxZ: SECRET_UNDERGROUND_TUNNEL.southPortalTopZ,
    kind: 'training_wall',
  },
  {
    minX: SECRET_UNDERGROUND_TUNNEL.centerX + SECRET_UNDERGROUND_TUNNEL.portalHalfW - 0.25,
    maxX: SECRET_UNDERGROUND_TUNNEL.centerX + SECRET_UNDERGROUND_TUNNEL.portalHalfW + 1.5,
    minZ: SECRET_UNDERGROUND_TUNNEL.southRampEndZ,
    maxZ: SECRET_UNDERGROUND_TUNNEL.southPortalTopZ,
    kind: 'training_wall',
  },
  {
    minX: SECRET_UNDERGROUND_TUNNEL.centerX - SECRET_UNDERGROUND_TUNNEL.portalHalfW - 1.5,
    maxX: SECRET_UNDERGROUND_TUNNEL.centerX - SECRET_UNDERGROUND_TUNNEL.portalHalfW + 0.25,
    minZ: SECRET_UNDERGROUND_TUNNEL.northPortalTopZ,
    maxZ: SECRET_UNDERGROUND_TUNNEL.northRampEndZ,
    kind: 'training_wall',
  },
  {
    minX: SECRET_UNDERGROUND_TUNNEL.centerX + SECRET_UNDERGROUND_TUNNEL.portalHalfW - 0.25,
    maxX: SECRET_UNDERGROUND_TUNNEL.centerX + SECRET_UNDERGROUND_TUNNEL.portalHalfW + 1.5,
    minZ: SECRET_UNDERGROUND_TUNNEL.northPortalTopZ,
    maxZ: SECRET_UNDERGROUND_TUNNEL.northRampEndZ,
    kind: 'training_wall',
  },
];

export function getTunnelVehicleAvoidObstacles(tunnelRoofOpen: boolean): ObstacleBox[] {
  const tun = SECRET_UNDERGROUND_TUNNEL;
  const list: ObstacleBox[] = [
    {
      minX: tun.centerX - tun.portalHalfW - 1.2,
      maxX: tun.centerX + tun.portalHalfW + 1.2,
      minZ: tun.southRampEndZ - 1.0,
      maxZ: tun.southPortalTopZ + 1.0,
      kind: 'training_wall',
    },
    {
      minX: tun.centerX - tun.portalHalfW - 1.2,
      maxX: tun.centerX + tun.portalHalfW + 1.2,
      minZ: tun.northPortalTopZ - 1.0,
      maxZ: tun.northRampEndZ + 1.0,
      kind: 'training_wall',
    },
  ];
  if (tunnelRoofOpen) {
    list.push({
      minX: tun.minX - 1.0,
      maxX: tun.maxX + 1.0,
      minZ: tun.hallMinZ,
      maxZ: tun.hallMaxZ,
      kind: 'training_wall',
    });
  }
  return list;
}

export function resolveGroundPlayerObstacles(
  x: number,
  z: number,
  footY: number,
  radius: number,
  surfaceObstacles: ReadonlyArray<ObstacleBox> = WORLD_OBSTACLES,
  tunnelRoofOpen = false,
): { x: number; z: number; collided: boolean } {
  const tun = SECRET_UNDERGROUND_TUNNEL;
  const onSouthRampZ = z >= tun.southRampEndZ && z <= tun.southPortalTopZ + 0.6;
  const onNorthRampZ = z >= tun.northPortalTopZ - 0.6 && z <= tun.northRampEndZ;
  const inPortalX = Math.abs(x - tun.centerX) <= tun.portalHalfW + 0.35;
  const inTunnelShaftZ = z >= tun.northPortalTopZ - 1.5 && z <= tun.southPortalTopZ + 1.5;
  const inTunnelShaftX = x >= tun.minX - 2.0 && x <= tun.maxX + 2.0;

  // Immediately clamp X inside the portal ramp corridor as soon as a player enters either ramp mouth,
  // and keep full subterranean retaining walls + bay obstacles enforced across the whole underground hall.
  const enteringOrInsideRamp = (onSouthRampZ || onNorthRampZ) && (inPortalX || footY <= -0.1);
  if (enteringOrInsideRamp || (footY <= -0.25 && inTunnelShaftZ && inTunnelShaftX) || footY <= -1.2) {
    const onRamp = z > tun.southRampEndZ || z < tun.northRampEndZ;
    const wallMinX = onRamp
      ? tun.centerX - tun.portalHalfW + 0.65 + radius
      : tun.minX + 1.85 + radius;
    const wallMaxX = onRamp
      ? tun.centerX + tun.portalHalfW - 0.65 - radius
      : tun.maxX - 1.85 - radius;
    const clampedX = Math.max(wallMinX, Math.min(wallMaxX, x));
    let clampedZ = z;
    if (footY <= -1.0) {
      // Prevent walking laterally or longitudinally past tunnel shaft end walls while underground
      clampedZ = Math.max(tun.northPortalTopZ + 0.5, Math.min(tun.southPortalTopZ - 0.5, clampedZ));
    }
    const interior = resolveCircleObstacleCollision(clampedX, clampedZ, radius, TUNNEL_INTERIOR_OBSTACLES);
    const finalX = Math.max(wallMinX, Math.min(wallMaxX, interior.x));
    const collided =
      Math.abs(finalX - x) > 0.001 || Math.abs(interior.z - z) > 0.001 || interior.collided;
    return { x: finalX, z: interior.z, collided };
  }

  // Surface: protect player from walking over open shaft rim edges & resolve surface obstacles
  const surfaceWithRim =
    tunnelRoofOpen
      ? [
          ...surfaceObstacles,
          ...TUNNEL_SURFACE_RIM_OBSTACLES,
          { minX: tun.minX - 1.2, maxX: tun.minX + 0.5, minZ: tun.hallMinZ, maxZ: tun.hallMaxZ, kind: 'training_wall' as const },
          { minX: tun.maxX - 0.5, maxX: tun.maxX + 1.2, minZ: tun.hallMinZ, maxZ: tun.hallMaxZ, kind: 'training_wall' as const },
        ]
      : [...surfaceObstacles, ...TUNNEL_SURFACE_RIM_OBSTACLES];
  return resolveCircleObstacleCollision(x, z, radius, surfaceWithRim);
}

export function isInsideCityEmbassy(x: number, z: number): EmbassyId | null {
  for (const spec of EMBASSY_SPECS) {
    const cx = spec.position[0];
    const cz = spec.position[2];
    if (
      Math.abs(x - cx) <= EMBASSY_FENCE_HALF_W &&
      Math.abs(z - cz) <= EMBASSY_FENCE_HALF_D
    ) {
      return spec.id;
    }
  }
  return null;
}

/**
 * Checks outer fence collision while keeping the wide front gate (+Z, |dx| <= 4.0) open
 * so players and soldiers can enter, secure, or storm any embassy in the city.
 */
export function checkElectricFenceCollision(
  x: number,
  z: number,
  pad = 0.85,
): {
  blocked: boolean;
  embassyId: EmbassyId | null;
  safeX: number;
  safeZ: number;
} {
  for (const spec of EMBASSY_SPECS) {
    const cx = spec.position[0];
    const cz = spec.position[2];
    const hw = EMBASSY_FENCE_HALF_W + pad;
    const hd = EMBASSY_FENCE_HALF_D + pad;
    const dx = x - cx;
    const dz = z - cz;
    // Open front diplomatic gate + interior courtyard remain freely walkable
    if (Math.abs(dx) <= 4.0 && dz >= -EMBASSY_FENCE_HALF_D + 1.5 && dz <= hd + 0.5) {
      continue;
    }
    if (Math.abs(dx) < hw && Math.abs(dz) < hd) {
      const innerClear =
        Math.abs(dx) < EMBASSY_FENCE_HALF_W - 1.6 &&
        Math.abs(dz) < EMBASSY_FENCE_HALF_D - 1.6;
      if (innerClear) continue;
      const penX = hw - Math.abs(dx);
      const penZ = hd - Math.abs(dz);
      if (penX < penZ) {
        return {
          blocked: true,
          embassyId: spec.id,
          safeX: cx + (dx >= 0 ? hw : -hw),
          safeZ: z,
        };
      }
      return {
        blocked: true,
        embassyId: spec.id,
        safeX: x,
        safeZ: cz + (dz >= 0 ? hd : -hd),
      };
    }
  }
  return { blocked: false, embassyId: null, safeX: x, safeZ: z };
}

/**
 * Computes distance-attenuated nuclear blast damage around the player-selected ground impact point.
 */
export function computeNukeSplashDamage(
  impactX: number,
  impactZ: number,
  targetX: number,
  targetZ: number,
  blastRadius = NUKE_BLAST_RADIUS,
  centerDamage = 650,
): number {
  const dist = Math.hypot(targetX - impactX, targetZ - impactZ);
  if (dist > blastRadius) return 0;
  const falloff = 1 - (dist / blastRadius) * 0.65;
  return Math.round(centerDamage * falloff);
}

/**
 * Calculates how many soldiers to deploy for a 50-soldier battalion reinforcement while respecting FPS caps.
 */
export function computeReinforcementCount(
  currentAlliedAlive: number,
  batchSize = REINFORCE_SOLDIER_BATCH,
  maxCap = MAX_ALLIED_SOLDIERS,
): number {
  return Math.max(0, Math.min(batchSize, maxCap - currentAlliedAlive));
}

export function getWeaponStats(type: WeaponType, upgrades: UpgradeState): WeaponStats {
  switch (type) {
    case 'rifle': {
      const lv = upgrades.closeInLevel;
      return {
        type: 'rifle',
        shortLabel: 'بندقية',
        keyHint: '1',
        damage: 30 + (lv - 1) * 8,
        cooldown: 0.13,
        projectileSpeed: 295,
        homing: false,
        requiresLock: false,
        coldLaunch: false,
        turnRate: 0,
        blastRadius: 2.2,
        magSize: 30,
        reloadTime: 1.0,
      };
    }
    case 'manpads': {
      const lv = upgrades.closeInLevel;
      return {
        type: 'manpads',
        shortLabel: 'مانباد',
        keyHint: '2',
        damage: 125 + (lv - 1) * 28,
        cooldown: 0.65,
        projectileSpeed: 165 + (lv - 1) * 14,
        homing: true,
        requiresLock: true,
        coldLaunch: false,
        turnRate: 7.5 + (lv - 1) * 0.6,
        blastRadius: 8.5,
        magSize: 4 + (lv - 1),
        reloadTime: 1.5,
      };
    }
    case 'heavy_aa': {
      const lv = upgrades.closeInLevel;
      return {
        type: 'heavy_aa',
        shortLabel: 'رشاش',
        keyHint: '3',
        damage: 26 + (lv - 1) * 7,
        cooldown: 0.09,
        projectileSpeed: 320,
        homing: false,
        requiresLock: false,
        coldLaunch: false,
        turnRate: 0,
        blastRadius: 3.4,
        magSize: 60,
        reloadTime: 1.2,
      };
    }
    case 'patriot': {
      const lv = upgrades.usLevel;
      return {
        type: 'patriot',
        shortLabel: 'Patriot',
        keyHint: '4',
        damage: 165 + (lv - 1) * 35,
        cooldown: 0.72,
        projectileSpeed: 195 + (lv - 1) * 16,
        homing: true,
        requiresLock: false,
        coldLaunch: false,
        turnRate: 8.4 + (lv - 1) * 0.65,
        blastRadius: 12.5,
        magSize: 4 + (lv - 1),
        reloadTime: 1.85,
      };
    }
    case 'thaad': {
      const lv = upgrades.usLevel;
      return {
        type: 'thaad',
        shortLabel: 'THAAD',
        keyHint: '5',
        damage: 250 + (lv - 1) * 48,
        cooldown: 0.95,
        projectileSpeed: 240 + (lv - 1) * 18,
        homing: true,
        requiresLock: false,
        coldLaunch: false,
        turnRate: 9.4 + (lv - 1) * 0.7,
        blastRadius: 14.5,
        magSize: 2 + Math.floor(lv / 2),
        reloadTime: 2.2,
      };
    }
    case 's400': {
      const lv = upgrades.ruLevel;
      return {
        type: 's400',
        shortLabel: 'S-400',
        keyHint: '6',
        damage: 235 + (lv - 1) * 45,
        cooldown: 0.85,
        projectileSpeed: 210 + (lv - 1) * 16,
        homing: true,
        requiresLock: false,
        coldLaunch: true,
        turnRate: 8.9 + (lv - 1) * 0.65,
        blastRadius: 15,
        magSize: 4 + (lv - 1),
        reloadTime: 2.0,
      };
    }
    case 'hq9': {
      const lv = upgrades.cnLevel;
      return {
        type: 'hq9',
        shortLabel: 'HQ-9',
        keyHint: '7',
        damage: 205 + (lv - 1) * 40,
        cooldown: 0.78,
        projectileSpeed: 200 + (lv - 1) * 16,
        homing: true,
        requiresLock: false,
        coldLaunch: true,
        turnRate: 8.6 + (lv - 1) * 0.65,
        blastRadius: 14,
        magSize: 4 + (lv - 1),
        reloadTime: 1.95,
      };
    }
    case 'laser': {
      const lv = upgrades.radarLevel;
      return {
        type: 'laser',
        shortLabel: 'ليزر',
        keyHint: '8',
        damage: 58 + (lv - 1) * 16,
        cooldown: 0.14,
        projectileSpeed: 900,
        homing: false,
        requiresLock: false,
        coldLaunch: false,
        isLaser: true,
        turnRate: 0,
        blastRadius: 4.5,
        magSize: 45,
        reloadTime: 1.1,
      };
    }
    case 'hypersonic': {
      const lv = upgrades.forcesLevel;
      return {
        type: 'hypersonic',
        shortLabel: 'فرط صوتي',
        keyHint: '9',
        damage: 420 + (lv - 1) * 75,
        cooldown: 1.2,
        projectileSpeed: 365 + (lv - 1) * 24,
        homing: true,
        requiresLock: false,
        coldLaunch: true,
        isHypersonic: true,
        turnRate: 11.2,
        blastRadius: 20,
        magSize: 2 + Math.floor(lv / 2),
        reloadTime: 2.6,
      };
    }
  }
}

export type UpgradeSlotKey =
  | 'closeInLevel'
  | 'usLevel'
  | 'ruLevel'
  | 'cnLevel'
  | 'radarLevel'
  | 'forcesLevel';

export function getUpgradeMaxLevel(slot: UpgradeSlotKey): number {
  return slot === 'radarLevel' ? 4 : 5;
}

export function getUpgradeCost(
  slot: UpgradeSlotKey,
  currentLevel: number,
  costMultiplier = 1,
): number {
  const baseCosts: Record<UpgradeSlotKey, number> = {
    closeInLevel: 400,
    usLevel: 650,
    ruLevel: 650,
    cnLevel: 600,
    radarLevel: 550,
    forcesLevel: 500,
  };
  return Math.round(baseCosts[slot] * Math.pow(1.42, Math.max(0, currentLevel - 1)) * costMultiplier);
}

export function canPurchaseUpgrade(
  slot: UpgradeSlotKey,
  upgrades: UpgradeState,
  credits: number,
  costMultiplier = 1,
): boolean {
  const cur = upgrades[slot];
  if (cur >= getUpgradeMaxLevel(slot)) return false;
  return credits >= getUpgradeCost(slot, cur, costMultiplier);
}

export function purchaseUpgrade(
  slot: UpgradeSlotKey,
  upgrades: UpgradeState,
  credits: number,
  costMultiplier = 1,
): { upgrades: UpgradeState; credits: number; purchased: boolean } {
  if (!canPurchaseUpgrade(slot, upgrades, credits, costMultiplier)) {
    return { upgrades, credits, purchased: false };
  }
  const cost = getUpgradeCost(slot, upgrades[slot], costMultiplier);
  return {
    upgrades: {
      ...upgrades,
      [slot]: upgrades[slot] + 1,
    },
    credits: credits - cost,
    purchased: true,
  };
}

export function advanceSeekerLock(params: {
  currentLock: number;
  hasTargetInCone: boolean;
  ndcDist: number;
  isStealth: boolean;
  canHardLockStealth: boolean;
  radarLevel: number;
  dt: number;
}): number {
  const { currentLock, hasTargetInCone, ndcDist, isStealth, canHardLockStealth, radarLevel, dt } =
    params;
  if (!hasTargetInCone) {
    return Math.max(0, currentLock - dt * 1.9);
  }
  if (isStealth && !canHardLockStealth) {
    return Math.min(0.45, currentLock + dt * 0.35);
  }
  const centerBonus = Math.max(0.55, 1.35 - ndcDist * 2.2);
  const lockRate = (1.35 + (radarLevel - 1) * 0.42) * centerBonus;
  return Math.min(1, currentLock + dt * lockRate);
}

export function angleDiff(a: number, b: number): number {
  let d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return Math.abs(d);
}

export function computeRadarDetection(params: {
  enemyType: EnemyType;
  distance: number;
  bearingRad: number;
  radarAngleRad: number;
  radarLevel: number;
  previousStrength: number;
  dt: number;
  radarRangeFactor?: number;
}): { strength: number; canLockHoming: boolean } {
  const {
    enemyType,
    distance,
    bearingRad,
    radarAngleRad,
    radarLevel,
    previousStrength,
    dt,
    radarRangeFactor = 1.0,
  } = params;
  const cfg = ENEMY_CONFIGS[enemyType];
  const effectiveRange = RADAR_MAX_RANGE * (0.9 + radarLevel * 0.12) * radarRangeFactor;
  if (distance > effectiveRange) {
    return { strength: Math.max(0, previousStrength - dt * 1.2), canLockHoming: false };
  }
  const beamHalfWidth = 0.38 + (radarLevel - 1) * 0.16;
  const sweptByBeam = angleDiff(bearingRad, radarAngleRad) <= beamHalfWidth;

  if (enemyType !== 'stealth') {
    const baseStrength = sweptByBeam ? 1.0 : Math.max(0.6, previousStrength - dt * 0.25);
    return { strength: Math.min(1, baseStrength), canLockHoming: true };
  }
  if (radarLevel >= 3) {
    return {
      strength: sweptByBeam ? 1.0 : Math.max(0.72, previousStrength - dt * 0.2),
      canLockHoming: true,
    };
  }
  if (distance <= (radarLevel === 1 ? 85 : 135)) {
    return { strength: Math.max(0.85, previousStrength), canLockHoming: true };
  }
  if (sweptByBeam) {
    return { strength: radarLevel === 1 ? 0.9 : 1.0, canLockHoming: radarLevel >= 2 };
  }
  const decayRate = radarLevel === 1 ? 0.75 : 0.32;
  const next = Math.max(0, previousStrength - dt * decayRate * (1 / Math.max(cfg.rcs, 0.2)));
  return { strength: next, canLockHoming: next > 0.4 };
}

export function applyBaseDamage(currentHp: number, damage: number): {
  nextHp: number;
  isDefeated: boolean;
} {
  const nextHp = Math.max(MIN_SHIELDED_HP, Math.round(currentHp - Math.max(0, damage)));
  return { nextHp, isDefeated: false };
}

export function computeCarrierApproachStep(params: {
  x: number;
  y: number;
  z: number;
  speed: number;
  dt: number;
}): {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  speed: number;
  touchedDown: boolean;
} {
  const [tx, ty, tz] = CARRIER_OPERATIONS.touchdownPoint;
  const dx = tx - params.x;
  const dy = ty - params.y;
  const dz = tz - params.z;
  const horiz = Math.hypot(dx, dz);
  const dist3d = Math.hypot(dx, dy, dz);

  if (dist3d <= 3.6) {
    return {
      x: tx,
      y: ty,
      z: tz,
      yaw: 0,
      pitch: 0,
      speed: 0,
      touchedDown: true,
    };
  }

  const targetSpeed = horiz < 28 ? 22 : horiz < 90 ? 38 : 62;
  const nextSpeed = params.speed + (targetSpeed - params.speed) * Math.min(1, params.dt * 2.5);
  const step = Math.min(dist3d, nextSpeed * params.dt);
  const nx = params.x + (dx / dist3d) * step;
  const ny = Math.max(ty, params.y + (dy / dist3d) * step);
  const nz = params.z + (dz / dist3d) * step;
  const yaw = Math.atan2(-dx, -dz);
  const pitch = Math.atan2(dy, Math.max(0.1, horiz));

  return {
    x: nx,
    y: ny,
    z: nz,
    yaw,
    pitch,
    speed: nextSpeed,
    touchedDown: false,
  };
}

/**
 * Strict reserve discipline rule: Desert Base reserves remain 100% stationary inside
 * the fortified desert compound and NEVER mobilize or attack on Advance/Attack/Move/Strike;
 * ONLY the explicit Reserve button (directReserveOrder) deploys them.
 */
export function shouldMobilizeReserves(
  _squadOrder: 'follow' | 'advance' | 'attack',
  directReserveOrder = false,
): boolean {
  return Boolean(directReserveOrder);
}

/**
 * Determines whether Desert Base reserve SAM/AA batteries are allowed to engage targets.
 * Strictly dormant until the Reserve button (احتياط) is pressed, and paused during truce.
 */
export function shouldEngageReserveDefense(
  reservesMobilized: boolean,
  truceActive: boolean,
): boolean {
  return Boolean(reservesMobilized && !truceActive);
}

/**
 * Strict player-authority launch rule: missile launchers, SAM batteries, MLRS,
 * and ballistic TELs NEVER fire autonomously just because infantry reserves were summoned.
 * Launches require an explicit player command (`playerMissileCommanded`) while no truce is active.
 */
export function shouldPlayerAuthorizedMissileFire(params: {
  playerMissileCommanded: boolean;
  truceActive: boolean;
  reserveTroopsOnlySummoned?: boolean;
}): boolean {
  if (params.truceActive) return false;
  return Boolean(params.playerMissileCommanded);
}

/**
 * Resolves the active combat axis for mobilized Desert Reserve troops, armor, and MLRS.
 */
export function resolveReserveAxisTarget(params: {
  tankTargetPoint: readonly [number, number, number] | null;
  warNationPos: readonly [number, number, number] | null;
  warEmbassyPos: readonly [number, number, number] | null;
}): [number, number, number] {
  if (params.tankTargetPoint) {
    return [params.tankTargetPoint[0], params.tankTargetPoint[1], params.tankTargetPoint[2]];
  }
  if (params.warNationPos) {
    return [params.warNationPos[0], params.warNationPos[1], params.warNationPos[2]];
  }
  if (params.warEmbassyPos) {
    return [params.warEmbassyPos[0], params.warEmbassyPos[1], params.warEmbassyPos[2]];
  }
  return [0, 0.04, -46];
}

/**
 * Swept 3D segment-vs-AABB intersection so high-velocity shells, bullets, and missiles
 * reliably strike tall nation perimeter walls without tunneling.
 */
export function segmentIntersectsWallBox(
  x0: number,
  y0: number,
  z0: number,
  x1: number,
  y1: number,
  z1: number,
  box: { minX: number; maxX: number; minZ: number; maxZ: number },
  wallHeight = 14.5,
  pad = 1.0,
): { hit: boolean; hitX: number; hitY: number; hitZ: number } {
  const minX = box.minX - pad;
  const maxX = box.maxX + pad;
  const minY = -0.2;
  const maxY = wallHeight + pad;
  const minZ = box.minZ - pad;
  const maxZ = box.maxZ + pad;

  const dx = x1 - x0;
  const dy = y1 - y0;
  const dz = z1 - z0;

  let tMin = 0;
  let tMax = 1;

  const axes: Array<[number, number, number, number]> = [
    [x0, dx, minX, maxX],
    [y0, dy, minY, maxY],
    [z0, dz, minZ, maxZ],
  ];
  for (const [orig, dir, bMin, bMax] of axes) {
    if (Math.abs(dir) < 1e-8) {
      if (orig < bMin || orig > bMax) {
        return { hit: false, hitX: 0, hitY: 0, hitZ: 0 };
      }
    } else {
      const inv = 1 / dir;
      let t1 = (bMin - orig) * inv;
      let t2 = (bMax - orig) * inv;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) {
        return { hit: false, hitX: 0, hitY: 0, hitZ: 0 };
      }
    }
  }

  return {
    hit: true,
    hitX: x0 + dx * tMin,
    hitY: y0 + dy * tMin,
    hitZ: z0 + dz * tMin,
  };
}



/**
 * Enforces strict rule: No military commanders may be stationed inside city residential/urban quarters;
 * commanders belong strictly inside the Desert Mega-Base or Private HQ Complex.
 */
export function isCommanderPositionValid(x: number, z: number): boolean {
  const inDesertBase =
    x >= FORTIFIED_TRAINING_BASE.minX &&
    x <= FORTIFIED_TRAINING_BASE.maxX &&
    z >= FORTIFIED_TRAINING_BASE.minZ &&
    z <= FORTIFIED_TRAINING_BASE.maxZ;
  const inHq =
    x >= OUR_HQ_COMPLEX.minX &&
    x <= OUR_HQ_COMPLEX.maxX &&
    z >= OUR_HQ_COMPLEX.intelMinZ &&
    z <= OUR_HQ_COMPLEX.hqMaxZ;
  return inDesertBase || inHq;
}

/**
 * Computes whether a target coordinate lies within the 2000m Desert Underground Ballistic Tunnel range.
 */
export function isWithinDesertTunnelRange(
  targetX: number,
  targetZ: number,
  tunnelPos: readonly [number, number, number] = DESERT_TUNNEL_SPECS[0].position,
): boolean {
  const dist = Math.hypot(targetX - tunnelPos[0], targetZ - tunnelPos[2]);
  return dist <= DESERT_TUNNEL_MAX_RANGE;
}

/**
 * Selects the nearest tactical sandbag/Hesco cover barrier relative to a soldier & threat direction.
 */
export function findNearestCoverBarrier(
  x: number,
  z: number,
  maxRadius = 46,
): (typeof COVER_BARRIER_SPECS)[number] | null {
  let best: (typeof COVER_BARRIER_SPECS)[number] | null = null;
  let bestDist = maxRadius;
  for (const c of COVER_BARRIER_SPECS) {
    const d = Math.hypot(c.x - x, c.z - z);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return best;
}

export function createInitialSecretSites() {
  return SECRET_SITE_SPECS.map((s) => ({
    id: s.id,
    code: s.code,
    position: [...s.position] as [number, number, number],
    revealed: false,
    destroyed: false,
    hp: s.maxHp,
    maxHp: s.maxHp,
  }));
}

/**
 * Pure diplomacy & listening resolution for the Private Commander's HQ hotline.
 */
export function resolveNegotiationAction(params: {
  stance: 'truce' | 'escalate';
  warDeclared: boolean;
  credits: number;
  truceCooldown: number;
}): {
  accepted: boolean;
  truceDuration: number;
  cooldownSet: number;
  creditsSpent: number;
  moraleBoostDuration: number;
} {
  const { stance, warDeclared, credits, truceCooldown } = params;
  if (stance === 'truce') {
    if (!warDeclared || truceCooldown > 0 || credits < 350) {
      return {
        accepted: false,
        truceDuration: 0,
        cooldownSet: truceCooldown,
        creditsSpent: 0,
        moraleBoostDuration: 0,
      };
    }
    return {
      accepted: true,
      truceDuration: 15,
      cooldownSet: 26,
      creditsSpent: 350,
      moraleBoostDuration: 0,
    };
  }
  return {
    accepted: true,
    truceDuration: 0,
    cooldownSet: Math.max(truceCooldown, 6),
    creditsSpent: 0,
    moraleBoostDuration: 14,
  };
}

export type PresidentReceptionPhase =
  | 'hall_stand'
  | 'walk_welcome'
  | 'greeting'
  | 'walk_to_seat'
  | 'seated_negotiate';

export const PRESIDENT_STAND_POS = { x: 0, z: -19.2 } as const;
export const PRESIDENT_THRONESEAT_POS = { x: 0, z: -20.0 } as const;
export const PRESIDENT_WELCOME_POS = { x: 0, z: 3.2 } as const;

/**
 * Pure multi-stage state machine driving realistic State President reception & seating:
 * - Stands behind executive desk when idle (`hall_stand`)
 * - Walks smoothly around the executive desk and down the red carpet to the portico when a peaceful convoy/player approaches (`walk_welcome` -> `greeting`)
 * - Escorts back inside behind the executive desk when the guest enters the hall or takes the Guest Chair, sits cleanly onto the Throne Chair (`walk_to_seat` -> `seated_negotiate`), and gestures during talks.
 */
export function stepPresidentReceptionState(params: {
  currentPhase: PresidentReceptionPhase;
  currentX: number;
  currentZ: number;
  atWar: boolean;
  palaceDestroyed: boolean;
  playerNearReception: boolean;
  playerInsideHall: boolean;
  playerSeated: boolean;
  talkingNow: boolean;
  dt: number;
  walkSpeed?: number;
}): {
  phase: PresidentReceptionPhase;
  x: number;
  z: number;
  yaw: number;
  seatedPose: boolean;
  gesturing: boolean;
  moving: boolean;
} {
  const {
    atWar,
    palaceDestroyed,
    playerNearReception,
    playerInsideHall,
    playerSeated,
    talkingNow,
    dt,
    walkSpeed = 3.6,
  } = params;

  if (atWar || palaceDestroyed) {
    return {
      phase: 'hall_stand',
      x: PRESIDENT_STAND_POS.x,
      z: PRESIDENT_STAND_POS.z,
      yaw: 0,
      seatedPose: false,
      gesturing: false,
      moving: false,
    };
  }

  const wantsSeat = playerSeated || playerInsideHall || talkingNow;
  const wantsWelcome = !wantsSeat && playerNearReception;

  const targetFinal = wantsSeat
    ? PRESIDENT_THRONESEAT_POS
    : wantsWelcome
    ? PRESIDENT_WELCOME_POS
    : PRESIDENT_STAND_POS;

  // Waypoint around executive desk (desk sits at x=-2.3..+2.3, z=-18.4..-16.8)
  let wpX: number = targetFinal.x;
  let wpZ: number = targetFinal.z;
  const curNorthOfDesk = params.currentZ < -15.8;
  const targetSouthOfDesk = targetFinal.z > -15.8;
  const curSouthOfDesk = params.currentZ > -15.6;
  const targetNorthOfDesk = targetFinal.z <= -18.5;

  if (curNorthOfDesk && targetSouthOfDesk) {
    if (params.currentX < 2.8) {
      wpX = 3.0;
      wpZ = -19.0;
    } else {
      wpX = 3.0;
      wpZ = -14.2;
    }
  } else if (curSouthOfDesk && targetNorthOfDesk) {
    if (params.currentX < 2.8 && params.currentZ > -15.0) {
      wpX = 3.0;
      wpZ = -14.2;
    } else {
      wpX = 3.0;
      wpZ = -19.8;
    }
  }

  const dx = wpX - params.currentX;
  const dz = wpZ - params.currentZ;
  const distToWp = Math.hypot(dx, dz);
  const distToFinal = Math.hypot(targetFinal.x - params.currentX, targetFinal.z - params.currentZ);

  if (distToFinal <= 0.16) {
    if (wantsSeat) {
      return {
        phase: 'seated_negotiate',
        x: PRESIDENT_THRONESEAT_POS.x,
        z: PRESIDENT_THRONESEAT_POS.z,
        yaw: 0,
        seatedPose: true,
        gesturing: true,
        moving: false,
      };
    }
    if (wantsWelcome) {
      return {
        phase: 'greeting',
        x: PRESIDENT_WELCOME_POS.x,
        z: PRESIDENT_WELCOME_POS.z,
        yaw: 0,
        seatedPose: false,
        gesturing: true,
        moving: false,
      };
    }
    return {
      phase: 'hall_stand',
      x: PRESIDENT_STAND_POS.x,
      z: PRESIDENT_STAND_POS.z,
      yaw: 0,
      seatedPose: false,
      gesturing: false,
      moving: false,
    };
  }

  const step = Math.min(distToWp, Math.max(0.01, walkSpeed * Math.max(0, dt)));
  const dirX = distToWp > 1e-4 ? dx / distToWp : 0;
  const dirZ = distToWp > 1e-4 ? dz / distToWp : 0;
  const nextX = params.currentX + dirX * step;
  const nextZ = params.currentZ + dirZ * step;
  const yaw = distToWp > 1e-4 ? Math.atan2(dirX, dirZ) : 0;

  return {
    phase: wantsWelcome ? 'walk_welcome' : 'walk_to_seat',
    x: nextX,
    z: nextZ,
    yaw,
    seatedPose: false,
    gesturing: false,
    moving: true,
  };
}

export const RESERVE_DEPLOY_LIMITS = {
  maxSoldiers: PROFESSIONAL_RESERVE_SOLDIERS,
  maxTanks: 16,
  maxHumvees: 16,
} as const;

export function normalizeReserveSelection(
  input: Partial<ReserveDeploySelection>,
): ReserveDeploySelection {
  const clampInt = (val: unknown, max: number, fallback: number) => {
    const n = typeof val === 'number' && Number.isFinite(val) ? Math.round(val) : fallback;
    return Math.max(0, Math.min(max, n));
  };
  return {
    soldiers: clampInt(input.soldiers, RESERVE_DEPLOY_LIMITS.maxSoldiers, 50),
    tanks: clampInt(input.tanks, RESERVE_DEPLOY_LIMITS.maxTanks, 4),
    humvees: clampInt(input.humvees, RESERVE_DEPLOY_LIMITS.maxHumvees, 4),
  };
}

export const BALANCED_SOLDIER_STATS = {
  allyHp: 100,
  enemyHp: 100,
  sleeperHp: 155,
  infantryRange: 175,
  sniperRange: 220,
  infantryBaseDamage: 18,
  sniperBaseDamage: 34,
  sleeperBaseDamage: 36,
  coverDamageMultiplier: 0.55,
} as const;

/**
 * Pure symmetric soldier combat solver ensuring BOTH allied and hostile infantry
 * respect finite line-of-engagement ranges, cover protection, and realistic mutual mortality.
 */
export function computeBalancedSoldierShot(params: {
  attackerRole: 'infantry' | 'sniper';
  attackerIsSleeper?: boolean;
  distance: number;
  targetInCover: boolean;
  targetHp: number;
}): {
  inRange: boolean;
  damage: number;
  nextHp: number;
  killed: boolean;
} {
  const maxRange = params.attackerIsSleeper
    ? 110
    : params.attackerRole === 'sniper'
    ? BALANCED_SOLDIER_STATS.sniperRange
    : BALANCED_SOLDIER_STATS.infantryRange;

  if (params.distance > maxRange) {
    return {
      inRange: false,
      damage: 0,
      nextHp: params.targetHp,
      killed: false,
    };
  }

  const baseDmg = params.attackerIsSleeper
    ? BALANCED_SOLDIER_STATS.sleeperBaseDamage
    : params.attackerRole === 'sniper'
    ? BALANCED_SOLDIER_STATS.sniperBaseDamage
    : BALANCED_SOLDIER_STATS.infantryBaseDamage;

  const distFactor = Math.max(0.55, 1.05 - (params.distance / maxRange) * 0.45);
  const coverMult = params.targetInCover ? BALANCED_SOLDIER_STATS.coverDamageMultiplier : 1.0;
  const damage = Math.max(4, Math.round(baseDmg * distFactor * coverMult));
  const nextHp = Math.max(0, params.targetHp - damage);
  return {
    inRange: true,
    damage,
    nextHp,
    killed: nextHp <= 0,
  };
}

/**
 * Organized platoon formation slot calculator: arranges squads into vanguard rifles,
 * left/right flanking fireteams, and rear sniper overwatch instead of random scatter.
 */
export function computeOrganizedSquadSlot(params: {
  index: number;
  role: 'infantry' | 'sniper';
  anchorX: number;
  anchorZ: number;
  facingDirZ?: number;
}): { x: number; z: number } {
  const dirZ = params.facingDirZ ?? -1;
  const lane = params.index % 3; // 0 = center vanguard, 1 = west flank, 2 = east flank
  const rank = Math.floor(params.index / 3) % 6;
  const col = (Math.floor(params.index / 18) % 5) - 2;

  if (params.role === 'sniper') {
    const flankX = (params.index % 2 === 0 ? -1 : 1) * (16 + (params.index % 4) * 5.5);
    const rearZ = params.anchorZ - dirZ * (14 + (rank % 3) * 4.5);
    return { x: params.anchorX + flankX, z: rearZ };
  }

  const wingOffset = lane === 0 ? 0 : lane === 1 ? -18 : 18;
  const x = params.anchorX + wingOffset + col * 3.4;
  const z = params.anchorZ + dirZ * (4 + rank * 3.8);
  return { x, z };
}

/**
 * Structured ambush positions behind sandbag/Hesco barriers or city chokepoints facing inbound threats.
 */
export function resolveTacticalAmbushWaypoints(params: {
  unitX: number;
  unitZ: number;
  unitIndex: number;
  targetX: number;
  targetZ: number;
  isSniper: boolean;
}): { x: number; z: number; takeCover: boolean } {
  const nearestBarrier = findNearestCoverBarrier(params.unitX, params.unitZ, 68);
  if (nearestBarrier) {
    const toThreatX = params.targetX - nearestBarrier.x;
    const toThreatZ = params.targetZ - nearestBarrier.z;
    const len = Math.hypot(toThreatX, toThreatZ) || 1;
    const sideOffset = ((params.unitIndex % 3) - 1) * 1.6;
    const perpX = -toThreatZ / len;
    const perpZ = toThreatX / len;
    // Stand just behind the barrier relative to threat direction
    return {
      x: nearestBarrier.x - (toThreatX / len) * 2.2 + perpX * sideOffset,
      z: nearestBarrier.z - (toThreatZ / len) * 2.2 + perpZ * sideOffset,
      takeCover: true,
    };
  }
  const slot = computeOrganizedSquadSlot({
    index: params.unitIndex,
    role: params.isSniper ? 'sniper' : 'infantry',
    anchorX: params.targetX,
    anchorZ: params.targetZ + 28,
    facingDirZ: -1,
  });
  return { x: slot.x, z: slot.z, takeCover: false };
}

/**
 * Continuous realistic state machine for underground ballistic missile tunnels:
 * doors_opening -> emerging (slides up tunnel incline) -> elevating (tilts upright) ->
 * launching (salvo release) -> retracting (slides back underground) -> reloading -> repeat if active.
 */
export function stepUndergroundTunnelLaunch(params: {
  phase: UndergroundTunnelPhase;
  phaseTimer: number;
  doorProgress: number;
  emergeProgress: number;
  elevateProgress: number;
  activeCommandOrWar: boolean;
  dt: number;
}): {
  phase: UndergroundTunnelPhase;
  phaseTimer: number;
  doorProgress: number;
  emergeProgress: number;
  elevateProgress: number;
  shouldFireMissile: boolean;
} {
  const dt = Math.max(0, params.dt);
  let { phase, phaseTimer, doorProgress, emergeProgress, elevateProgress } = params;
  let shouldFireMissile = false;

  if (phase === 'retracted') {
    doorProgress = Math.max(0, doorProgress - dt * 1.2);
    emergeProgress = Math.max(0, emergeProgress - dt * 1.2);
    elevateProgress = Math.max(0, elevateProgress - dt * 1.5);
    if (params.activeCommandOrWar) {
      phase = 'doors_opening';
      phaseTimer = 0;
    }
  } else if (phase === 'doors_opening') {
    doorProgress = Math.min(1, doorProgress + dt * 2.2);
    if (doorProgress >= 1) {
      phase = 'emerging';
      phaseTimer = 0;
    }
  } else if (phase === 'emerging') {
    doorProgress = 1;
    emergeProgress = Math.min(1, emergeProgress + dt * 1.45);
    if (emergeProgress >= 1) {
      phase = 'elevating';
      phaseTimer = 0;
    }
  } else if (phase === 'elevating') {
    doorProgress = 1;
    emergeProgress = 1;
    elevateProgress = Math.min(1, elevateProgress + dt * 1.75);
    if (elevateProgress >= 1) {
      phase = 'launching';
      phaseTimer = 0.25;
      shouldFireMissile = true;
    }
  } else if (phase === 'launching') {
    doorProgress = 1;
    emergeProgress = 1;
    elevateProgress = 1;
    phaseTimer += dt;
    if (phaseTimer >= 1.85) {
      phase = 'retracting';
      phaseTimer = 0;
    }
  } else if (phase === 'retracting') {
    elevateProgress = Math.max(0, elevateProgress - dt * 1.15);
    if (elevateProgress <= 0.15) {
      emergeProgress = Math.max(0, emergeProgress - dt * 0.9);
    }
    if (emergeProgress <= 0.05) {
      doorProgress = Math.max(0, doorProgress - dt * 1.0);
      if (doorProgress <= 0) {
        phase = 'reloading';
        phaseTimer = 2.4;
      }
    }
  } else if (phase === 'reloading') {
    doorProgress = 0;
    emergeProgress = 0;
    elevateProgress = 0;
    phaseTimer = Math.max(0, phaseTimer - dt);
    if (phaseTimer <= 0) {
      phase = params.activeCommandOrWar ? 'doors_opening' : 'retracted';
    }
  }

  return {
    phase,
    phaseTimer,
    doorProgress,
    emergeProgress,
    elevateProgress,
    shouldFireMissile,
  };
}

/**
 * Grand Military Parade Plaza & VIP Reviewing Grandstand inside the 300,000 m² Mega-Base.
 */
export const PARADE_PLAZA = {
  centerX: -205,
  standZ: 636,
  standWidth: 36,
  standDepth: 11,
  standHeight: 1.55,
  seatPos: [-205, 1.55, 639.2] as [number, number, number],
  standWalkPos: [-203.2, 1.55, 639.2] as [number, number, number],
  avenueCenterZ: 682,
  avenueMinX: -282,
  avenueMaxX: -128,
  avenueMinZ: 650,
  avenueMaxZ: 722,
} as const;

export const DEFAULT_PARADE_CUSTOM_CONFIG: ParadeCustomConfig = {
  branchFilter: 'all',
  pace: 'normal',
  includeArmor: true,
  includeFlyby: false,
  formationRows: 5,
};

export const PARADE_PROGRAMS: ReadonlyArray<{ id: ParadeMode; label: string }> = [
  { id: 'infantry_march', label: 'استعراض المشاة والأعلام' },
  { id: 'armor_column', label: 'استعراض الدبابات والهمرات' },
  { id: 'honor_guard', label: 'استعراض الحرس والقوات الخاصة' },
  { id: 'joint_air_ground', label: 'الاستعراض الجوي المشترك' },
];

export function isNearParadeStand(x: number, z: number): boolean {
  return (
    Math.abs(x - PARADE_PLAZA.seatPos[0]) <= 16.5 &&
    Math.abs(z - PARADE_PLAZA.seatPos[2]) <= 8.5
  );
}

export function isPointNearParadeGate(
  x: number,
  z: number,
  gate: Pick<ParadeGateSpec, 'cx' | 'cz'>,
  radius = 15,
): boolean {
  return Math.hypot(x - gate.cx, z - gate.cz) <= radius;
}

export function cycleParadeProgram(current: ParadeMode, dir: 1 | -1 = 1): ParadeMode {
  const idx = PARADE_PROGRAMS.findIndex((p) => p.id === current);
  const safeIdx = idx < 0 ? 0 : idx;
  const nextIdx = (safeIdx + dir + PARADE_PROGRAMS.length) % PARADE_PROGRAMS.length;
  return PARADE_PROGRAMS[nextIdx].id;
}

/**
 * Organized motionless ceremonial staging ranks inside Parade Plaza before player starts the parade.
 */
export function computeParadeStagingPose(params: {
  slotIndex: number;
  totalSlots: number;
}): { x: number; z: number; yaw: number; speed: number } {
  const { slotIndex } = params;
  const cx = PARADE_PLAZA.centerX;
  const cols = 14;
  const col = slotIndex % cols;
  const row = Math.floor(slotIndex / cols);
  const wingGap = col < 7 ? -4.5 : 4.5;
  const x = cx + (col - 6.5) * 4.4 + wingGap;
  const z = 656 + row * 4.6;
  return { x, z, yaw: 0, speed: 0 };
}

/**
 * Continuous closed-loop oval stadium trajectory so ceremonial troops & armor
 * march seamlessly around the parade circuit with zero popping or teleporting.
 */
export function computeClosedLoopOvalPose(params: {
  distanceAlongLoop: number;
  centerX: number;
  halfStraight: number;
  frontZ: number;
  backZ: number;
}): { x: number; z: number; yaw: number; onFrontStraight: boolean } {
  const { distanceAlongLoop, centerX, halfStraight, frontZ, backZ } = params;
  const radius = Math.max(2.0, (backZ - frontZ) * 0.5);
  const centerZ = (frontZ + backZ) * 0.5;
  const straightLen = Math.max(8.0, halfStraight * 2);
  const arcLen = Math.PI * radius;
  const perimeter = straightLen * 2 + arcLen * 2;
  const u = ((distanceAlongLoop % perimeter) + perimeter) % perimeter;

  if (u < straightLen) {
    // Leg 1: Eastbound straight pass in front of the VIP Grandstand
    return {
      x: centerX - halfStraight + u,
      z: frontZ,
      yaw: -Math.PI * 0.5,
      onFrontStraight: true,
    };
  }
  if (u < straightLen + arcLen) {
    // Bend 1: East semicircular turn from frontZ -> backZ
    const theta = ((u - straightLen) / arcLen) * Math.PI;
    return {
      x: centerX + halfStraight + Math.sin(theta) * radius,
      z: centerZ - Math.cos(theta) * radius,
      yaw: Math.atan2(-Math.cos(theta), -Math.sin(theta)),
      onFrontStraight: false,
    };
  }
  if (u < straightLen * 2 + arcLen) {
    // Leg 2: Westbound return leg along back promenade
    const p = u - (straightLen + arcLen);
    return {
      x: centerX + halfStraight - p,
      z: backZ,
      yaw: Math.PI * 0.5,
      onFrontStraight: false,
    };
  }
  // Bend 2: West semicircular turn from backZ -> frontZ
  const theta = ((u - (straightLen * 2 + arcLen)) / arcLen) * Math.PI;
  return {
    x: centerX - halfStraight - Math.sin(theta) * radius,
    z: centerZ + Math.cos(theta) * radius,
    yaw: Math.atan2(Math.cos(theta), Math.sin(theta)),
    onFrontStraight: false,
  };
}

export interface ForeignParadePlazaSpec {
  nationId: NationId;
  centerX: number;
  standZ: number;
  standWidth: number;
  standDepth: number;
  standHeight: number;
  playerSeatPos: [number, number, number];
  presidentSeatPos: [number, number, number];
  commanderStandingPos: [number, number, number];
  avenueCenterZ: number;
  frontZ: number;
  backZ: number;
  halfStraight: number;
}

export function getForeignParadePlazaSpec(spec: NationSpec): ForeignParadePlazaSpec {
  const [px, , pz] = spec.palacePos;
  const standZ = pz + 52;
  const standHeight = spec.tier === 'superpower' ? 2.15 : 1.85;
  return {
    nationId: spec.id,
    centerX: px,
    standZ,
    standWidth: spec.tier === 'superpower' ? 32 : 26,
    standDepth: 9.2,
    standHeight,
    playerSeatPos: [px - 1.05, standHeight, standZ + 0.55],
    presidentSeatPos: [px + 1.05, standHeight, standZ + 2.85],
    commanderStandingPos: [px + 68, 0.04, pz - 32],
    avenueCenterZ: pz + 74,
    frontZ: pz + 64,
    backZ: pz + 84,
    halfStraight: spec.tier === 'superpower' ? 50 : 44,
  };
}

export function getForeignParadeStandPose(spec: NationSpec): {
  playerSeatPos: [number, number, number];
  presidentSeatPos: [number, number, number];
  lookTarget: [number, number, number];
} {
  const plaza = getForeignParadePlazaSpec(spec);
  return {
    playerSeatPos: plaza.playerSeatPos,
    presidentSeatPos: plaza.presidentSeatPos,
    lookTarget: [plaza.centerX + 4.8, plaza.standHeight + 0.4, plaza.frontZ + 4.0],
  };
}

export function computeParadeUnitPose(params: {
  slotIndex: number;
  totalSlots: number;
  mode: ParadeMode;
  paradeTime: number;
  custom?: Partial<ParadeCustomConfig>;
}): { x: number; z: number; yaw: number; speed: number } {
  const { slotIndex, mode, paradeTime, custom } = params;
  const cx = PARADE_PLAZA.centerX;
  const paceMult = custom?.pace === 'slow' ? 0.65 : custom?.pace === 'brisk' ? 1.45 : 1.0;

  if (mode === 'honor_guard') {
    // Dual-wing ceremonial review ranks facing North toward the VIP Reviewing Stand
    const cols = 24;
    const col = slotIndex % cols;
    const row = Math.floor(slotIndex / cols);
    const wingOffset = col < 12 ? -6 : 6;
    const px = cx + (col - 11.5) * 4.2 + wingOffset;
    const pz = 656 + row * 4.2;
    return { x: px, z: pz, yaw: 0, speed: 0 };
  }

  // Continuous concentric closed-loop marching circuit — troops never pop or disappear
  const laneRows = Math.max(3, Math.min(6, Math.round(custom?.formationRows ?? 5)));
  const rankIdx = Math.floor(slotIndex / laneRows);
  const laneIdx = slotIndex % laneRows;
  const speed = (mode === 'armor_column' ? 5.2 : 7.4) * paceMult;
  const frontZ = (mode === 'armor_column' ? 654 : 656) + laneIdx * 3.4;
  const backZ = 716 - laneIdx * 3.4;
  const pose = computeClosedLoopOvalPose({
    distanceAlongLoop: rankIdx * 5.8 + paradeTime * speed,
    centerX: cx,
    halfStraight: 54,
    frontZ,
    backZ,
  });
  return { x: pose.x, z: pose.z, yaw: pose.yaw, speed };
}

export function computeParadeVehiclePose(params: {
  vehicleIndex: number;
  mode: ParadeMode;
  paradeTime: number;
  custom?: Partial<ParadeCustomConfig>;
}): { x: number; z: number; yaw: number; turretYaw: number; active: boolean } {
  const { vehicleIndex, mode, paradeTime, custom } = params;
  const cx = PARADE_PLAZA.centerX;
  const paceMult = custom?.pace === 'slow' ? 0.65 : custom?.pace === 'brisk' ? 1.45 : 1.0;
  const customWantsArmor = custom?.includeArmor === true && mode === 'infantry_march';
  const active =
    mode === 'armor_column' ||
    mode === 'joint_air_ground' ||
    (customWantsArmor && custom?.includeArmor !== false);
  if (custom?.includeArmor === false && mode !== 'armor_column') {
    const side = vehicleIndex % 2 === 0 ? -1 : 1;
    const row = Math.floor(vehicleIndex / 2);
    return {
      x: cx + side * 66,
      z: 658 + row * 9.5,
      yaw: side < 0 ? -Math.PI * 0.5 : Math.PI * 0.5,
      turretYaw: 0,
      active: false,
    };
  }
  if (!active) {
    // Parked neatly along East-West ceremonial flank bays
    const side = vehicleIndex % 2 === 0 ? -1 : 1;
    const row = Math.floor(vehicleIndex / 2);
    return {
      x: cx + side * 66,
      z: 658 + row * 9.5,
      yaw: side < 0 ? -Math.PI * 0.5 : Math.PI * 0.5,
      turretYaw: 0,
      active: false,
    };
  }
  const lane = vehicleIndex % 2;
  const slot = Math.floor(vehicleIndex / 2);
  const speed = 11.2 * paceMult;
  const frontZ = 678 + lane * 8.2;
  const backZ = 724 - lane * 8.2;
  const pose = computeClosedLoopOvalPose({
    distanceAlongLoop: slot * 22 + paradeTime * speed,
    centerX: cx,
    halfStraight: 58,
    frontZ,
    backZ,
  });
  // Salute by turning turret toward VIP stand (-Z) when passing along front grandstand pass
  const distToStand = Math.abs(pose.x - cx);
  const turretYaw = pose.onFrontStraight && distToStand < 32 ? Math.PI * 0.5 : 0;
  return {
    x: pose.x,
    z: pose.z,
    yaw: pose.yaw,
    turretYaw,
    active: true,
  };
}

export const BALLISTIC_COUNT_PRESETS = [1, 2, 3, 6, 9] as const;
export const MAX_BALLISTIC_SALVO = 12;

export function normalizeBallisticCount(count: number): number {
  const n = Math.round(Number.isFinite(count) ? count : 3);
  return Math.max(1, Math.min(MAX_BALLISTIC_SALVO, n));
}

export function consumeBallisticQuota(remaining: number): {
  nextRemaining: number;
  keepCycleActive: boolean;
} {
  const nextRemaining = Math.max(0, Math.round(remaining) - 1);
  return {
    nextRemaining,
    keepCycleActive: nextRemaining > 0,
  };
}

export function computeIntelDroneOrbitPose(params: {
  index: number;
  total: number;
  elapsedTime: number;
  targetX: number;
  targetZ: number;
  orbitRadius?: number;
  altitude?: number;
}): { x: number; y: number; z: number; yaw: number } {
  const {
    index,
    total,
    elapsedTime,
    targetX,
    targetZ,
    orbitRadius = 38,
    altitude = 54,
  } = params;
  const safeTotal = Math.max(1, total);
  const ang = elapsedTime * 0.42 + (index / safeTotal) * Math.PI * 2;
  const r = orbitRadius + (index % 2) * 10;
  const x = targetX + Math.cos(ang) * r;
  const z = targetZ + Math.sin(ang) * r;
  const y = altitude + (index % 3) * 5.5 + Math.sin(elapsedTime * 1.4 + index) * 1.2;
  const yaw = Math.atan2(-Math.sin(ang), Math.cos(ang));
  return { x, y, z, yaw };
}

/**
 * Pure ballistic missile flight trajectory step:
 * - Boost climb (first 1.1s or below 130m): accelerates powerfully straight up & starts pitching toward target azimuth.
 * - Midcourse ballistic arc: climbs up to high apex (180..360m) while racing toward target XZ.
 * - Terminal dive: plunges steeply straight onto target coordinates.
 */
export function computeBallisticMissileStep(params: {
  pos: { x: number; y: number; z: number };
  vel: { x: number; y: number; z: number };
  target: { x: number; y: number; z: number };
  elapsedFlight: number;
  cruiseSpeed: number;
  dt: number;
}): {
  pos: { x: number; y: number; z: number };
  vel: { x: number; y: number; z: number };
  climbingClear: boolean;
} {
  const dt = Math.max(0.001, Math.min(0.05, params.dt));
  const dx = params.target.x - params.pos.x;
  const dz = params.target.z - params.pos.z;
  const horizDist = Math.hypot(dx, dz);
  const nx = horizDist > 0.5 ? dx / horizDist : 0;
  const nz = horizDist > 0.5 ? dz / horizDist : -1;

  let desiredVx = params.vel.x;
  let desiredVy = params.vel.y;
  let desiredVz = params.vel.z;
  let turnBlend = Math.min(1, dt * 3.8);

  if (params.elapsedFlight < 0.75) {
    // Pure vertical silo exit boost
    desiredVx = nx * 18;
    desiredVy = Math.max(110, params.cruiseSpeed * 0.45);
    desiredVz = nz * 18;
    turnBlend = Math.min(1, dt * 5.5);
  } else {
    const desiredApex = Math.min(340, Math.max(165, horizDist * 0.16));
    const diveRange = Math.max(220, params.pos.y * 1.15);
    if (horizDist > diveRange) {
      // High ballistic ascent / midcourse arc
      const altErr = desiredApex - params.pos.y;
      const climbVy = Math.max(-55, Math.min(135, altErr * 0.95));
      const horizSpeed = Math.sqrt(Math.max(400, params.cruiseSpeed * params.cruiseSpeed - climbVy * climbVy));
      desiredVx = nx * horizSpeed;
      desiredVy = climbVy;
      desiredVz = nz * horizSpeed;
      turnBlend = Math.min(1, dt * 3.2);
    } else {
      // Steep terminal dive directly onto target with crisp close-range lock
      const dy = params.target.y - params.pos.y;
      const dist3d = Math.hypot(dx, dy, dz) || 1;
      const termSpeed = params.cruiseSpeed * 1.15;
      desiredVx = (dx / dist3d) * termSpeed;
      desiredVy = (dy / dist3d) * termSpeed;
      desiredVz = (dz / dist3d) * termSpeed;
      turnBlend = Math.min(1, dt * (horizDist < 95 ? 12.0 : 7.5));
    }
  }

  const vx = params.vel.x + (desiredVx - params.vel.x) * turnBlend;
  const vy = params.vel.y + (desiredVy - params.vel.y) * turnBlend;
  const vz = params.vel.z + (desiredVz - params.vel.z) * turnBlend;

  return {
    pos: {
      x: params.pos.x + vx * dt,
      y: params.pos.y + vy * dt,
      z: params.pos.z + vz * dt,
    },
    vel: { x: vx, y: vy, z: vz },
    climbingClear: params.elapsedFlight < 1.35 || vy > 0,
  };
}

/**
 * Strict ballistic salvo discipline: NEVER auto-fires or launches continuously during war.
 * Only fires while an explicit player-selected salvo quota (> 0) remains.
 */
export function shouldAutoFireBallisticTunnel(
  _warDeclared: boolean,
  ballisticSalvoRemaining: number,
): boolean {
  return Number.isFinite(ballisticSalvoRemaining) && ballisticSalvoRemaining > 0;
}

/**
 * Ensures only the exact number of silos needed for the remaining ballistic salvo
 * open their blast doors and elevate, preventing wasted empty silo cycles when e.g. 1 missile is selected.
 */
export function shouldSiloEngageForSalvo(params: {
  siloIndex: number;
  totalSilos: number;
  ballisticSalvoRemaining: number;
}): boolean {
  const remaining = Number.isFinite(params.ballisticSalvoRemaining)
    ? Math.max(0, Math.round(params.ballisticSalvoRemaining))
    : 0;
  if (remaining <= 0 || params.totalSilos <= 0) return false;
  const neededSilos = Math.min(params.totalSilos, remaining);
  return params.siloIndex >= 0 && params.siloIndex < neededSilos;
}

export function getBallisticStrikeProfile(params: {
  targetKind?: DesignatedStrikeTarget['kind'] | 'generic';
}): {
  damage: number;
  splashRadius: number;
  blastScale: number;
  cruiseSpeed: number;
  maxRange: number;
} {
  switch (params.targetKind) {
    case 'secret_site':
    case 'isis_block':
      return {
        damage: 420,
        splashRadius: 56,
        blastScale: 1.55,
        cruiseSpeed: 295,
        maxRange: DESERT_TUNNEL_MAX_RANGE,
      };
    case 'enemy_unit':
      return {
        damage: 290,
        splashRadius: 34,
        blastScale: 1.18,
        cruiseSpeed: 315,
        maxRange: DESERT_TUNNEL_MAX_RANGE,
      };
    case 'nation':
    case 'embassy':
      return {
        damage: 360,
        splashRadius: 48,
        blastScale: 1.4,
        cruiseSpeed: 280,
        maxRange: DESERT_TUNNEL_MAX_RANGE,
      };
    default:
      return {
        damage: 260,
        splashRadius: 38,
        blastScale: 1.25,
        cruiseSpeed: 270,
        maxRange: DESERT_TUNNEL_MAX_RANGE,
      };
  }
}

/**
 * Resolves the active strike target coordinate, prioritizing the player-designated target
 * (from recon drone monitor, crosshair lock, or tactical sector map) over fallback targets.
 */
export function resolveDesignatedTargetPoint(params: {
  designatedTarget: DesignatedStrikeTarget | null;
  fallbackTarget: { x: number; z: number } | null;
}): { x: number; z: number; isDesignated: boolean } | null {
  if (params.designatedTarget) {
    return {
      x: params.designatedTarget.x,
      z: params.designatedTarget.z,
      isDesignated: true,
    };
  }
  if (params.fallbackTarget) {
    return {
      x: params.fallbackTarget.x,
      z: params.fallbackTarget.z,
      isDesignated: false,
    };
  }
  return null;
}

/**
 * Returns the maximum peacetime city garrison slot count (strictly 5 guards).
 */
export function getCityGuardMaxCount(): number {
  return Math.min(CITY_GUARD_LIMIT, FRONTLINE_SOLDIER_SLOTS.length);
}

/**
 * Gate-aware direct war pathfinder:
 * Routes soldiers cleanly out of Parade Plaza (East Gate) -> Mega-Base North Gate ->
 * Iraq Border Gate (North / West / South Gulf) -> Foreign Nation Open Highway Gate -> Objective
 * without colliding into perimeter walls or pulling backward to old city sandbags.
 */
export function computeGateAwareWarWaypoint(params: {
  unitX: number;
  unitZ: number;
  destX: number;
  destZ: number;
}): { x: number; z: number; passingGate: boolean } {
  const { unitX, unitZ, destX, destZ } = params;

  const inParade =
    unitX >= PARADE_PERIMETER.minX - 0.5 &&
    unitX <= PARADE_PERIMETER.maxX + 0.5 &&
    unitZ >= PARADE_PERIMETER.minZ - 0.5 &&
    unitZ <= PARADE_PERIMETER.maxZ + 0.5;

  const destInParade =
    destX >= PARADE_PERIMETER.minX &&
    destX <= PARADE_PERIMETER.maxX &&
    destZ >= PARADE_PERIMETER.minZ &&
    destZ <= PARADE_PERIMETER.maxZ;

  // 1. Exit Parade Plaza through its East Gate (-122, 682) onto open Mega-Base East lane
  if (inParade && !destInParade) {
    if (unitX < PARADE_PERIMETER.maxX - 10) {
      return { x: PARADE_PERIMETER.maxX - 6, z: 682, passingGate: true };
    }
    return { x: PARADE_PERIMETER.maxX + 12, z: 682, passingGate: true };
  }

  const inMegaBase =
    unitX >= FORTIFIED_TRAINING_BASE.minX - 1 &&
    unitX <= FORTIFIED_TRAINING_BASE.maxX + 1 &&
    unitZ >= FORTIFIED_TRAINING_BASE.minZ - 1 &&
    unitZ <= FORTIFIED_TRAINING_BASE.maxZ + 1;

  const destInMegaBase =
    destX >= FORTIFIED_TRAINING_BASE.minX &&
    destX <= FORTIFIED_TRAINING_BASE.maxX &&
    destZ >= FORTIFIED_TRAINING_BASE.minZ &&
    destZ <= FORTIFIED_TRAINING_BASE.maxZ;

  // 2. Exit 300,000 m² Mega-Base cleanly through North Gate (-205, 460)
  if (inMegaBase && !destInMegaBase) {
    // Route around Base HQ block (-226..-184, 562..580) if south of it
    if (unitZ > 558 && Math.abs(unitX - FORTIFIED_TRAINING_BASE.centerX) <= 34) {
      const sideX = unitX <= FORTIFIED_TRAINING_BASE.centerX ? -242 : -168;
      return { x: sideX, z: 542, passingGate: true };
    }
    if (unitZ > FORTIFIED_TRAINING_BASE.gateZ + 16) {
      return { x: FORTIFIED_TRAINING_BASE.centerX, z: FORTIFIED_TRAINING_BASE.gateZ + 12, passingGate: true };
    }
    return { x: FORTIFIED_TRAINING_BASE.centerX, z: FORTIFIED_TRAINING_BASE.gateZ - 16, passingGate: true };
  }

  // 3. Exit Iraq National Border through the appropriate open diplomatic highway gate
  const inIraq =
    unitX >= IRAQ_BORDER_PERIMETER.minX &&
    unitX <= IRAQ_BORDER_PERIMETER.maxX &&
    unitZ >= IRAQ_BORDER_PERIMETER.minZ &&
    unitZ <= IRAQ_BORDER_PERIMETER.maxZ;

  const destOutsideIraq =
    destX < IRAQ_BORDER_PERIMETER.minX ||
    destX > IRAQ_BORDER_PERIMETER.maxX ||
    destZ < IRAQ_BORDER_PERIMETER.minZ ||
    destZ > IRAQ_BORDER_PERIMETER.maxZ;

  if (inIraq && destOutsideIraq) {
    if (destZ > IRAQ_BORDER_PERIMETER.maxZ) {
      // South Gulf corridor (x = 112, between Mega-Base East Wall x=95 and Iraq East Wall x=128)
      if (unitX < 98) {
        const safeCorridorZ = unitZ > 442 ? 435 : unitZ;
        return { x: 112, z: safeCorridorZ, passingGate: true };
      }
      if (unitZ < IRAQ_BORDER_PERIMETER.maxZ - 8) {
        return { x: 112, z: IRAQ_BORDER_PERIMETER.maxZ - 4, passingGate: true };
      }
      return { x: 112, z: IRAQ_BORDER_PERIMETER.maxZ + 18, passingGate: true };
    }
    if (destX < IRAQ_BORDER_PERIMETER.minX) {
      // West Diplomatic Highway Gate (-425, -240)
      if (unitX > IRAQ_BORDER_PERIMETER.minX + 18) {
        return { x: IRAQ_BORDER_PERIMETER.minX + 14, z: -240, passingGate: true };
      }
      return { x: IRAQ_BORDER_PERIMETER.minX - 18, z: -240, passingGate: true };
    }
    // North Diplomatic Highway Gate (0, -455)
    if (unitZ > IRAQ_BORDER_PERIMETER.minZ + 18) {
      return { x: 0, z: IRAQ_BORDER_PERIMETER.minZ + 14, passingGate: true };
    }
    return { x: 0, z: IRAQ_BORDER_PERIMETER.minZ - 18, passingGate: true };
  }

  // 4. Enter Target Foreign Nation compound through its open highway gate
  for (const spec of NATION_SPECS) {
    const [px, , pz] = spec.palacePos;
    const destInsideNation =
      Math.abs(destX - px) <= NATION_COMPOUND_HALF_W &&
      Math.abs(destZ - pz) <= NATION_COMPOUND_HALF_D;
    if (!destInsideNation) continue;

    const unitInsideNation =
      Math.abs(unitX - px) <= NATION_COMPOUND_HALF_W - 4 &&
      Math.abs(unitZ - pz) <= NATION_COMPOUND_HALF_D - 4;
    if (unitInsideNation) {
      return { x: destX, z: destZ, passingGate: false };
    }

    const approach = getForeignPalaceApproachPoint(spec);
    const gateSide = getNationGateSide(spec);
    const innerMouth =
      gateSide === 'east'
        ? { x: px + NATION_COMPOUND_HALF_W - 14, z: pz }
        : gateSide === 'north'
        ? { x: px, z: pz - NATION_COMPOUND_HALF_D + 14 }
        : { x: px, z: pz + NATION_COMPOUND_HALF_D - 14 };

    const distToApproach = Math.hypot(unitX - approach[0], unitZ - approach[2]);
    const alignedWithGate =
      gateSide === 'east'
        ? unitX >= px + NATION_COMPOUND_HALF_W - 4 && Math.abs(unitZ - pz) <= 11
        : gateSide === 'north'
        ? unitZ <= pz - NATION_COMPOUND_HALF_D + 4 && Math.abs(unitX - px) <= 11
        : unitZ >= pz + NATION_COMPOUND_HALF_D - 4 && Math.abs(unitX - px) <= 11;

    if (distToApproach <= 18 || alignedWithGate) {
      return { x: innerMouth.x, z: innerMouth.z, passingGate: true };
    }
    return { x: approach[0], z: approach[2], passingGate: true };
  }

  return { x: destX, z: destZ, passingGate: false };
}

export function createInitialCaptureSectors(): CaptureSectorState[] {
  const sectors: CaptureSectorState[] = [];
  for (const s of SECRET_SITE_SPECS) {
    sectors.push({
      id: `cap_${s.id}`,
      code: s.code,
      kind: 'secret_site',
      x: s.position[0],
      z: s.position[2],
      radius: 26,
      progress: 0,
      captured: false,
      siteId: s.id,
    });
  }
  ISIS_BLOCK_SPECS.forEach((b, idx) => {
    sectors.push({
      id: `cap_${b.id}`,
      code: `BLK-${idx + 1}`,
      kind: 'isis_block',
      x: b.position[0],
      z: b.position[2],
      radius: 24,
      progress: 0,
      captured: false,
      siteId: b.id,
    });
  });
  for (const n of NATION_SPECS) {
    sectors.push({
      id: `cap_nation_${n.id}`,
      code: n.code,
      kind: 'nation',
      x: n.palacePos[0],
      z: n.palacePos[2],
      radius: 42,
      progress: 0,
      captured: false,
      nationId: n.id,
    });
  }
  return sectors;
}

/**
 * Advances territorial sector capture/occupation progress (0..100%) when allied troops or player
 * hold superiority inside a hostile stronghold or war nation compound.
 */
export function stepCaptureSectorProgress(params: {
  sector: CaptureSectorState;
  alliedCount: number;
  hostileCount: number;
  playerInside: boolean;
  eligibleToCapture: boolean;
  dt: number;
}): {
  nextSector: CaptureSectorState;
  justCaptured: boolean;
  rewardCredits: number;
  rewardScore: number;
} {
  const { sector, alliedCount, hostileCount, playerInside, eligibleToCapture, dt } = params;
  if (sector.captured) {
    return { nextSector: sector, justCaptured: false, rewardCredits: 0, rewardScore: 0 };
  }
  if (!eligibleToCapture) {
    return { nextSector: sector, justCaptured: false, rewardCredits: 0, rewardScore: 0 };
  }

  const effectiveAllies = alliedCount + (playerInside ? 2 : 0);
  const clampedDt = Math.max(0, Math.min(0.2, dt));

  if (effectiveAllies > 0 && (hostileCount === 0 || (hostileCount <= 2 && effectiveAllies >= hostileCount * 2))) {
    const rate = 14 + Math.min(22, effectiveAllies * 3.8);
    const nextProgress = Math.min(100, sector.progress + rate * clampedDt);
    const captured = nextProgress >= 100;
    return {
      nextSector: {
        ...sector,
        progress: Number(nextProgress.toFixed(1)),
        captured,
      },
      justCaptured: captured,
      rewardCredits: captured ? (sector.kind === 'nation' ? 750 : 380) : 0,
      rewardScore: captured ? (sector.kind === 'nation' ? 1400 : 650) : 0,
    };
  }

  if (hostileCount > 0 && effectiveAllies === 0 && sector.progress > 0) {
    const decayed = Math.max(0, sector.progress - 6 * clampedDt);
    return {
      nextSector: { ...sector, progress: Number(decayed.toFixed(1)) },
      justCaptured: false,
      rewardCredits: 0,
      rewardScore: 0,
    };
  }

  return { nextSector: sector, justCaptured: false, rewardCredits: 0, rewardScore: 0 };
}

/**
 * Evaluates enemy surrender and detention/arrest transitions when weakened or isolated
 * in captured/overwhelmed sectors.
 */
export function evaluateEnemySurrenderAndArrest(params: {
  hp: number;
  maxHp: number;
  captureStatus: EnemyCaptureStatus;
  alliedNearCount: number;
  hostileNearCount: number;
  inCapturedSector: boolean;
  nearestAllyDist: number;
  playerDist: number;
  arrestOrderIssued: boolean;
}): {
  nextStatus: EnemyCaptureStatus;
  justSurrendered: boolean;
  justArrested: boolean;
  rewardCredits: number;
  rewardScore: number;
} {
  const {
    hp,
    maxHp,
    captureStatus,
    alliedNearCount,
    hostileNearCount,
    inCapturedSector,
    nearestAllyDist,
    playerDist,
    arrestOrderIssued,
  } = params;

  if (captureStatus === 'arrested' || hp <= 0) {
    return {
      nextStatus: captureStatus,
      justSurrendered: false,
      justArrested: false,
      rewardCredits: 0,
      rewardScore: 0,
    };
  }

  if (captureStatus === 'active') {
    const lowHpOverwhelmed = hp <= maxHp * 0.28 && alliedNearCount >= Math.max(1, hostileNearCount);
    const isolatedInCaptured = inCapturedSector && alliedNearCount >= 1;
    if (lowHpOverwhelmed || isolatedInCaptured) {
      return {
        nextStatus: 'surrendering',
        justSurrendered: true,
        justArrested: false,
        rewardCredits: 0,
        rewardScore: 0,
      };
    }
    return {
      nextStatus: 'active',
      justSurrendered: false,
      justArrested: false,
      rewardCredits: 0,
      rewardScore: 0,
    };
  }

  // Already 'surrendering' -> detain when allied soldier or player closes in (or arrest command sweeps nearby)
  const closeCapture = nearestAllyDist <= 8.5 || playerDist <= 9.5;
  const orderCapture = arrestOrderIssued && (nearestAllyDist <= 28 || playerDist <= 28);
  if (closeCapture || orderCapture) {
    return {
      nextStatus: 'arrested',
      justSurrendered: false,
      justArrested: true,
      rewardCredits: 95,
      rewardScore: 160,
    };
  }

  return {
    nextStatus: 'surrendering',
    justSurrendered: false,
    justArrested: false,
    rewardCredits: 0,
    rewardScore: 0,
  };
}

// =============================================================================
// 12 AUTHENTIC FIREARMS + BRANCH COMMAND FILTER + DUAL-PHONE PRESIDENT SYSTEM
// =============================================================================

export const FIREARM_ORDER: readonly FirearmId[] = [
  'ak47',
  'm4a1',
  'm16',
  'scar_l',
  'famas',
  'aug',
  'g36',
  'mp5',
  'ump45',
  'p90',
  'svd',
  'm24',
];

export const FIREARM_SPECS: Record<FirearmId, FirearmStats> = {
  ak47: {
    id: 'ak47',
    label: 'AK-47',
    category: 'rifle',
    caliber: '7.62×39mm',
    damage: 38,
    cooldown: 0.12,
    projectileSpeed: 330,
    magSize: 30,
    reloadTime: 1.5,
    spread: 0.011,
    zoomFov: 38,
    recoil: 0.055,
    automatic: true,
  },
  m4a1: {
    id: 'm4a1',
    label: 'M4A1',
    category: 'rifle',
    caliber: '5.56×45mm',
    damage: 32,
    cooldown: 0.095,
    projectileSpeed: 360,
    magSize: 30,
    reloadTime: 1.35,
    spread: 0.007,
    zoomFov: 36,
    recoil: 0.04,
    automatic: true,
  },
  m16: {
    id: 'm16',
    label: 'M16',
    category: 'rifle',
    caliber: '5.56×45mm',
    damage: 35,
    cooldown: 0.11,
    projectileSpeed: 380,
    magSize: 30,
    reloadTime: 1.4,
    spread: 0.0055,
    zoomFov: 34,
    recoil: 0.042,
    automatic: true,
  },
  scar_l: {
    id: 'scar_l',
    label: 'SCAR-L',
    category: 'rifle',
    caliber: '5.56×45mm',
    damage: 37,
    cooldown: 0.105,
    projectileSpeed: 370,
    magSize: 30,
    reloadTime: 1.45,
    spread: 0.006,
    zoomFov: 34,
    recoil: 0.045,
    automatic: true,
  },
  famas: {
    id: 'famas',
    label: 'FAMAS',
    category: 'bullpup',
    caliber: '5.56×45mm',
    damage: 29,
    cooldown: 0.08,
    projectileSpeed: 365,
    magSize: 25,
    reloadTime: 1.35,
    spread: 0.0085,
    zoomFov: 38,
    recoil: 0.038,
    automatic: true,
  },
  aug: {
    id: 'aug',
    label: 'AUG',
    category: 'bullpup',
    caliber: '5.56×45mm',
    damage: 34,
    cooldown: 0.1,
    projectileSpeed: 375,
    magSize: 30,
    reloadTime: 1.4,
    spread: 0.006,
    zoomFov: 28,
    recoil: 0.04,
    automatic: true,
  },
  g36: {
    id: 'g36',
    label: 'G36',
    category: 'rifle',
    caliber: '5.56×45mm',
    damage: 34,
    cooldown: 0.098,
    projectileSpeed: 368,
    magSize: 30,
    reloadTime: 1.38,
    spread: 0.0065,
    zoomFov: 30,
    recoil: 0.04,
    automatic: true,
  },
  mp5: {
    id: 'mp5',
    label: 'MP5',
    category: 'smg',
    caliber: '9×19mm',
    damage: 23,
    cooldown: 0.075,
    projectileSpeed: 295,
    magSize: 30,
    reloadTime: 1.15,
    spread: 0.01,
    zoomFov: 44,
    recoil: 0.026,
    automatic: true,
  },
  ump45: {
    id: 'ump45',
    label: 'UMP45',
    category: 'smg',
    caliber: '.45 ACP',
    damage: 28,
    cooldown: 0.1,
    projectileSpeed: 285,
    magSize: 25,
    reloadTime: 1.2,
    spread: 0.0095,
    zoomFov: 44,
    recoil: 0.034,
    automatic: true,
  },
  p90: {
    id: 'p90',
    label: 'P90',
    category: 'smg',
    caliber: '5.7×28mm',
    damage: 22,
    cooldown: 0.068,
    projectileSpeed: 325,
    magSize: 50,
    reloadTime: 1.45,
    spread: 0.011,
    zoomFov: 42,
    recoil: 0.024,
    automatic: true,
  },
  svd: {
    id: 'svd',
    label: 'SVD',
    category: 'sniper',
    caliber: '7.62×54mmR',
    damage: 88,
    cooldown: 0.42,
    projectileSpeed: 480,
    magSize: 10,
    reloadTime: 1.85,
    spread: 0.0018,
    zoomFov: 18,
    recoil: 0.085,
    automatic: false,
  },
  m24: {
    id: 'm24',
    label: 'M24',
    category: 'sniper',
    caliber: '7.62×51mm',
    damage: 130,
    cooldown: 0.78,
    projectileSpeed: 540,
    magSize: 5,
    reloadTime: 2.1,
    spread: 0.0008,
    zoomFov: 14,
    recoil: 0.11,
    automatic: false,
  },
};

export function getFirearmStats(id: FirearmId, upgrades: UpgradeState): FirearmStats {
  const base = FIREARM_SPECS[id];
  const dmgBoost = 1 + (upgrades.forcesLevel - 1) * 0.12;
  return {
    ...base,
    damage: Math.round(base.damage * dmgBoost),
  };
}

export function createInitialFirearmMag(_upgrades?: UpgradeState): Record<FirearmId, number> {
  return {
    ak47: FIREARM_SPECS.ak47.magSize,
    m4a1: FIREARM_SPECS.m4a1.magSize,
    m16: FIREARM_SPECS.m16.magSize,
    scar_l: FIREARM_SPECS.scar_l.magSize,
    famas: FIREARM_SPECS.famas.magSize,
    aug: FIREARM_SPECS.aug.magSize,
    g36: FIREARM_SPECS.g36.magSize,
    mp5: FIREARM_SPECS.mp5.magSize,
    ump45: FIREARM_SPECS.ump45.magSize,
    p90: FIREARM_SPECS.p90.magSize,
    svd: FIREARM_SPECS.svd.magSize,
    m24: FIREARM_SPECS.m24.magSize,
  };
}

export function getDefaultFirearmForSoldier(
  branch: AlliedForceBranch,
  role: 'sniper' | 'infantry',
  index: number,
): FirearmId {
  if (role === 'sniper') {
    return branch === 'pmf' || index % 2 === 0 ? 'svd' : 'm24';
  }
  if (branch === 'ctu') {
    const ctuPool: readonly FirearmId[] = ['m4a1', 'scar_l', 'mp5', 'p90', 'g36'];
    return ctuPool[Math.abs(index) % ctuPool.length];
  }
  if (branch === 'pmf') {
    const pmfPool: readonly FirearmId[] = ['ak47', 'ak47', 'ump45', 'g36'];
    return pmfPool[Math.abs(index) % pmfPool.length];
  }
  const armyPool: readonly FirearmId[] = ['m16', 'm4a1', 'ak47', 'aug', 'famas', 'ump45'];
  return armyPool[Math.abs(index) % armyPool.length];
}

export function doesSoldierMatchBranchCommand(
  branch: AlliedForceBranch,
  role: 'sniper' | 'infantry',
  filter: TroopBranchFilter,
): boolean {
  if (filter === 'all') return true;
  if (filter === 'snipers') return role === 'sniper';
  return branch === filter;
}

export const PRESIDENT_DEAL_PRESETS: ReadonlyArray<PresidentDealPreset> = [
  { id: 'oil_trade', label: 'صفقة نفط وتجارة', defaultPrice: 2500, kind: 'trade' },
  { id: 'reconstruction', label: 'عقد إعمار وبنية تحتية', defaultPrice: 4000, kind: 'aid' },
  { id: 'joint_defense', label: 'اتفاقية دفاع وتحالف', defaultPrice: 3200, kind: 'alliance' },
  { id: 'arms_exchange', label: 'صفقة تسليح وتدريب', defaultPrice: 5000, kind: 'armaments' },
  { id: 'ceasefire_pact', label: 'مبادرة سلام وتهدئة', defaultPrice: 1800, kind: 'ceasefire' },
];

function extractExplicitDealPriceFromText(text: string): number {
  const hasPriceContext =
    /سعر|مبلغ|دولار|\$|بـ\s*\d+|مقابل\s*\d+|قيم|بقيمة|بكم/.test(text);
  if (!hasPriceContext) return 0;
  const m = text.match(/(\d{2,6})/);
  if (!m) return 0;
  const n = Number(m[1]);
  return Number.isFinite(n) && n >= 50 ? Math.round(n) : 0;
}

export function resolvePresidentPhoneTurn(params: {
  nation: NationStatus;
  messageText: string;
  proposedPrice?: number;
  dealLabel?: string;
  isExplicitDealRequest?: boolean;
  pendingProposal?: PendingPresidentTransfer | null;
}): {
  replyText: string;
  dealAccepted: boolean;
  transferAmount: number;
  makeAllied: boolean;
  makePeace: boolean;
  confirmPendingProposal: boolean;
  proposal: {
    label: string;
    amount: number;
    isCounterOffer: boolean;
  } | null;
} {
  const {
    nation,
    messageText,
    proposedPrice = 0,
    dealLabel,
    isExplicitDealRequest = false,
    pendingProposal = null,
  } = params;
  const cleanMsg = messageText.trim();
  const lower = cleanMsg.toLowerCase();

  const maxFairBudget =
    (nation.tier === 'luxury_modern' ? 18000 : 9500) +
    (nation.allied ? 6500 : 0) +
    nation.militaryPower * 900;

  const isGreeting =
    /^(ال)?سلام|وعليكم|مرحب|اهلا|أهلا|هلا|صباح الخير|مساء الخير|تحي|كيف حال|شلونك|شخبارك|أخبارك|hello|hi/.test(
      lower,
    ) ||
    (/سلام|مرحب|اهلا|أهلا|كيف حال|شلونك|شخبارك/.test(lower) && cleanMsg.split(/\s+/).length <= 7);

  const isHostile = /حرب|تدمير|هجوم|قصف|تهديد|غزو|war|attack|destroy/.test(lower);
  const wantsPeaceTalk = /صلح|هدن|وقف إطلاق|وقف الحرب|إنهاء الحرب|انهاء الحرب|تهدئ|ceasefire|truce/.test(
    lower,
  );
  const asksSecurityOrBorders =
    /حدود|أمن|امن|جيش|قوات|عسكر|دفاع|تحصين|صاروخ|حراسة|وضع ميداني/.test(lower);
  const asksEconomyOrTrade =
    /نفط|اقتصاد|تجارة|إعمار|اعمار|بنية|تمويل|سوق|مشاريع|استثمار/.test(lower);
  const asksAllianceTalk = /تحالف|حلف|شراك|تعاون|تنسيق/.test(lower);

  const parsedInlinePrice = extractExplicitDealPriceFromText(cleanMsg);
  const explicitPrice =
    proposedPrice > 0 ? Math.round(proposedPrice) : parsedInlinePrice > 0 ? parsedInlinePrice : 0;

  const hasExplicitSellOrDealIntent =
    isExplicitDealRequest ||
    explicitPrice > 0 ||
    /أبيع|ابيع|نبيع|بيع|أشتري|نشتري|شراء|صفقة|اتفاقية مالية|عقد رسمي|تحديد السعر|أقترح سعر|أعرض عليكم/.test(
      lower,
    );

  // 1. Confirmation of an already-negotiated pending offer waiting for commander approval
  const isConfirmingPending =
    Boolean(pendingProposal && pendingProposal.stage === 'awaiting_confirm') &&
    !hasExplicitSellOrDealIntent &&
    /^(نعم|موافق|أوافق|اوافق|أقبل|اقبل|أؤكد|اؤكد|تأكيد|تاكيد|تم|اعتمد|اتفقنا|yes|confirm|ok)/.test(
      lower,
    );

  if (isConfirmingPending && pendingProposal) {
    return {
      replyText: `رئيس ${nation.nameAr}: ممتاز سيادة القائد، تم اعتماد "${pendingProposal.label}" بمبلغ ${pendingProposal.amount.toLocaleString()}$ بشكل رسمي. يمكنك الآن الضغط على زر التحويل لاستلام المبلغ فوراً في رصيدك.`,
      dealAccepted: false,
      transferAmount: 0,
      makeAllied: /تحالف|دفاع/.test(pendingProposal.label),
      makePeace: nation.atWar ? true : false,
      confirmPendingProposal: true,
      proposal: {
        label: pendingProposal.label,
        amount: pendingProposal.amount,
        isCounterOffer: Boolean(pendingProposal.isCounterOffer),
      },
    };
  }

  // 2. Hostile threats without peace intent -> firm diplomatic rejection (no deals)
  if (isHostile && !wantsPeaceTalk) {
    return {
      replyText: `رئيس ${nation.nameAr}: نرفض لغة التهديد والوعيد. قوات ${nation.nameAr} متأهبة لحماية سيادتها، وإذا كنت ترغب في حوار دبلوماسي محترم أو تفاوض حقيقي فباب الحوار مفتوح.`,
      dealAccepted: false,
      transferAmount: 0,
      makeAllied: false,
      makePeace: false,
      confirmPendingProposal: false,
      proposal: null,
    };
  }

  // 3. Explicit Deal / Sale Negotiation (ONLY when player actually proposes a deal or price)
  if (hasExplicitSellOrDealIntent) {
    const title = dealLabel && dealLabel.trim() ? dealLabel.trim() : 'الاتفاقية الثنائية';
    if (explicitPrice <= 0) {
      return {
        replyText: `رئيس ${nation.nameAr}: نرحب ببحث موضوع "${cleanMsg.slice(0, 50)}"، لكن لتقييم الطلب أرجو تحديد السعر المطلوب بالدولار ($) بوضوح قبل أي اتفاق.`,
        dealAccepted: false,
        transferAmount: 0,
        makeAllied: false,
        makePeace: false,
        confirmPendingProposal: false,
        proposal: null,
      };
    }

    const cleanPrice = Math.max(50, explicitPrice);

    if (nation.atWar && !wantsPeaceTalk && cleanPrice > maxFairBudget * 0.6) {
      const counter = Math.round(Math.min(maxFairBudget * 0.55, cleanPrice * 0.6));
      return {
        replyText: `رئيس ${nation.nameAr}: في ظل حالة التوتر الراهنة، السعر ${cleanPrice.toLocaleString()}$ مرتفع جداً لـ "${title}". عرضنا المقابل هو ${counter.toLocaleString()}$ مع تهدئة فورية — هل تؤكد هذا السعر؟`,
        dealAccepted: true,
        transferAmount: counter,
        makeAllied: false,
        makePeace: true,
        confirmPendingProposal: false,
        proposal: {
          label: title,
          amount: counter,
          isCounterOffer: true,
        },
      };
    }

    if (cleanPrice > maxFairBudget) {
      const counterOffer = Math.round(maxFairBudget * 0.85);
      return {
        replyText: `رئيس ${nation.nameAr}: المبلغ ${cleanPrice.toLocaleString()}$ يتجاوز السقف المالي لخزينتنا بخصوص "${title}". نستطيع عرض ${counterOffer.toLocaleString()}$ فقط — إذا وافقت فأكّد السعر لإتمام التحويل.`,
        dealAccepted: true,
        transferAmount: counterOffer,
        makeAllied: false,
        makePeace: false,
        confirmPendingProposal: false,
        proposal: {
          label: title,
          amount: counterOffer,
          isCounterOffer: true,
        },
      };
    }

    return {
      replyText: `رئيس ${nation.nameAr}: درسنا عرضك لـ "${title}" بمبلغ ${cleanPrice.toLocaleString()}$ وهو مقبول لدينا مبدئياً. يرجى تأكيد السعر والصفقة من طرفك قبل تحويل المبلغ.`,
      dealAccepted: true,
      transferAmount: cleanPrice,
      makeAllied: asksAllianceTalk || /تحالف|دفاع/.test(title) || nation.allied,
      makePeace: nation.atWar ? true : false,
      confirmPendingProposal: false,
      proposal: {
        label: title,
        amount: cleanPrice,
        isCounterOffer: false,
      },
    };
  }

  // 4. Greetings & Casual Check-ins -> Natural reply ONLY (Zero deals, Zero transfers)
  if (isGreeting) {
    if (nation.atWar) {
      return {
        replyText: `رئيس ${nation.nameAr}: وعليكم السلام. رغم التوتر العسكري القائم بيننا، أستمع إليك على هذا الخط المباشر؛ ما الذي تود مناقشته؟`,
        dealAccepted: false,
        transferAmount: 0,
        makeAllied: false,
        makePeace: false,
        confirmPendingProposal: false,
        proposal: null,
      };
    }
    return {
      replyText: nation.allied
        ? `رئيس ${nation.nameAr}: وعليكم السلام ورحمة الله يا سيادة القائد، أهلاً وسهلاً بك. علاقاتنا في ${nation.nameAr} ممتازة مع العراق؛ تفضل، كيف يمكننا المضي قدماً اليوم؟`
        : `رئيس ${nation.nameAr}: وعليكم السلام ورحمة الله سيادة القائد، أهلاً بك. يسعدني سماع صوتك والتحدث معك في أي ملف يهم البلدين.`,
      dealAccepted: false,
      transferAmount: 0,
      makeAllied: false,
      makePeace: false,
      confirmPendingProposal: false,
      proposal: null,
    };
  }

  // 5. Peace / Ceasefire dialogue (no automatic money grant!)
  if (wantsPeaceTalk) {
    if (nation.atWar) {
      return {
        replyText: `رئيس ${nation.nameAr}: نرحب بطرحكم لوقف التصعيد وتهدئة الجبهات. نحن مستعدون لإعلان وقف إطلاق النار فور التزام الجانبين بسحب الآليات من خطوط التماس.`,
        dealAccepted: false,
        transferAmount: 0,
        makeAllied: false,
        makePeace: true,
        confirmPendingProposal: false,
        proposal: null,
      };
    }
    return {
      replyText: `رئيس ${nation.nameAr}: السلام والاستقرار بيننا قائمان ولله الحمد، وسنواصل العمل للحفاظ على هدوء الحدود واحترام السيادة المتبادلة.`,
      dealAccepted: false,
      transferAmount: 0,
      makeAllied: false,
      makePeace: false,
      confirmPendingProposal: false,
      proposal: null,
    };
  }

  // 6. Security / Military / Border dialogue (Zero auto-deals)
  if (asksSecurityOrBorders) {
    return {
      replyText: nation.atWar
        ? `رئيس ${nation.nameAr}: الأوضاع الميدانية متوترة على الحدود، لكن إن أردت طرح تفاهم لتأمين المعابر أو تسوية محددة فنحن مستعدون للاستماع.`
        : `رئيس ${nation.nameAr}: بخصوص الملف الأمني والحدود، قواتنا في ${nation.nameAr} تحافظ على الانضباط والهدوء التام بالتنسيق مع حرس الحدود، ويسعدنا سماع ملاحظاتك حول "${cleanMsg.slice(0, 42)}".`,
      dealAccepted: false,
      transferAmount: 0,
      makeAllied: false,
      makePeace: false,
      confirmPendingProposal: false,
      proposal: null,
    };
  }

  // 7. Economy / Trade / Oil conversation without price (invites negotiation, zero auto-transfer)
  if (asksEconomyOrTrade) {
    return {
      replyText: `رئيس ${nation.nameAr}: ملف الاقتصاد والتبادل التجاري مهم جداً لـ ${nation.nameAr}. إذا كان لديك عرض بيع أو مشروع محدد في "${cleanMsg.slice(0, 42)}"، افتح خانة طرح الصفقة وحدّد السعر لنناقشه بالتفصيل.`,
      dealAccepted: false,
      transferAmount: 0,
      makeAllied: false,
      makePeace: false,
      confirmPendingProposal: false,
      proposal: null,
    };
  }

  // 8. Alliance conversation without deal terms (discusses cooperation, zero auto-signing/money)
  if (asksAllianceTalk) {
    return {
      replyText: nation.allied
        ? `رئيس ${nation.nameAr}: تحالفنا الاستراتيجي راسخ بالفعل يا سيادة القائد، وأي تنسيق جديد حول "${cleanMsg.slice(0, 42)}" مرحّب به في أي وقت.`
        : `رئيس ${nation.nameAr}: فكرة التعاون والتحالف مع العراق تستحق النقاش الجاد. ما هي شروطك أو البنود التي تقترحها لنبني عليها اتفاقاً واضحاً؟`,
      dealAccepted: false,
      transferAmount: 0,
      makeAllied: false,
      makePeace: false,
      confirmPendingProposal: false,
      proposal: null,
    };
  }

  // 9. General free-text dialogue directly referencing the user's message (Zero auto-deals)
  const topicSnippet = cleanMsg.length > 52 ? `${cleanMsg.slice(0, 52)}...` : cleanMsg;
  return {
    replyText: `رئيس ${nation.nameAr}: فهمت حديثك حول "${topicSnippet}". من جانبنا في ${nation.nameAr} نتابع هذا الملف باهتمام، أخبرني برأيك أو تفاصيل ما تقترحه لنتحاور بشأنه.`,
    dealAccepted: false,
    transferAmount: 0,
    makeAllied: false,
    makePeace: false,
    confirmPendingProposal: false,
    proposal: null,
  };
}

/**
 * Detects whether the commander is near any peaceful nation's royal plaza, reception gate,
 * or palace interior so the HUD surfaces a direct dual-phone call button immediately.
 */
export function findClosestPeacefulPresidentInRange(params: {
  playerX: number;
  playerZ: number;
  nations: ReadonlyArray<NationStatus>;
  maxDist?: number;
}): NationId | null {
  const maxDist = params.maxDist ?? 56;
  let bestId: NationId | null = null;
  let bestDist = Infinity;
  for (const n of params.nations) {
    if (n.atWar) continue;
    const spec = NATION_SPECS.find((s) => s.id === n.id);
    if (!spec) continue;
    const [px, , pz] = spec.palacePos;
    const dist = Math.hypot(params.playerX - px, params.playerZ - (pz + 6));
    if (dist <= maxDist && dist < bestDist) {
      bestDist = dist;
      bestId = n.id;
    }
  }
  return bestId;
}

/**
 * Resolves enemy visual & doctrinal identity strictly by combat context:
 * Embassies and Diplomatic Palaces deploy regular security guards ('embassy_security') — NEVER ISIS.
 * Sovereign nation capitals deploy 'nation_regular'; ISIS appears exclusively at ISIS strongholds/secret sites.
 */
export function resolveEnemyProfileForContext(
  context: 'embassy' | 'palace' | 'nation' | 'border' | 'secret_site' | 'isis_block',
): EnemyUnitProfile {
  if (context === 'secret_site' || context === 'isis_block') {
    return 'isis';
  }
  if (context === 'embassy' || context === 'palace') {
    return 'embassy_security';
  }
  return 'nation_regular';
}

/**
 * Organizes summoned reserves cleanly into Humvee-mounted dismount squads + disciplined
 * marching columns led by a Field Commander instead of a chaotic single-cluster rush.
 */
export function computeReserveArrivalPlan(selection: Partial<ReserveDeploySelection>): {
  humveeCount: number;
  tankCount: number;
  mountedSoldiers: number;
  marchingSoldiers: number;
  soldiersPerHumvee: number;
  columnCount: number;
} {
  const norm = normalizeReserveSelection(selection);
  const soldiersPerHumvee = 4;
  const maxByHumvees = norm.humvees * soldiersPerHumvee;
  const mountedSoldiers =
    norm.humvees > 0 ? Math.min(norm.soldiers, Math.max(Math.floor(norm.soldiers * 0.45), Math.min(norm.soldiers, maxByHumvees))) : 0;
  const actualMounted = Math.min(mountedSoldiers, maxByHumvees);
  const marchingSoldiers = Math.max(0, norm.soldiers - actualMounted);
  const columnCount = marchingSoldiers >= 24 ? 3 : marchingSoldiers >= 8 ? 2 : 1;
  return {
    humveeCount: norm.humvees,
    tankCount: norm.tanks,
    mountedSoldiers: actualMounted,
    marchingSoldiers,
    soldiersPerHumvee,
    columnCount,
  };
}

/**
 * Computes disciplined platoon positions guided by the Field Commander according to tactical order:
 * - 'advance': staggered echelon columns advancing steadily toward the assigned axis
 * - 'hold_cover': curved perimeter arc behind nearby sandbag barriers or commander's rally line
 * - 'secure_location': protective 360-degree security ring guarding the target objective/building
 */
export function computeCommanderFormationTarget(params: {
  unitIndex: number;
  totalUnits: number;
  order: CommanderTacticalOrder;
  commanderX: number;
  commanderZ: number;
  objectiveX: number;
  objectiveZ: number;
}): { x: number; z: number } {
  const { unitIndex, totalUnits, order, commanderX, commanderZ, objectiveX, objectiveZ } = params;
  const safeTotal = Math.max(1, totalUnits);

  if (order === 'secure_location') {
    const ring = Math.floor(unitIndex / 16);
    const slotInRing = unitIndex % 16;
    const countInRing = Math.min(16, safeTotal - ring * 16);
    const angle = (slotInRing / Math.max(1, countInRing)) * Math.PI * 2;
    const radius = 14 + ring * 6.5;
    return {
      x: objectiveX + Math.cos(angle) * radius,
      z: objectiveZ + Math.sin(angle) * radius,
    };
  }

  const dx = objectiveX - commanderX;
  const dz = objectiveZ - commanderZ;
  const dist = Math.hypot(dx, dz) || 1;
  const fwdX = dx / dist;
  const fwdZ = dz / dist;
  const rightX = -fwdZ;
  const rightZ = fwdX;

  if (order === 'hold_cover') {
    const file = (unitIndex % 7) - 3;
    const rank = Math.floor(unitIndex / 7);
    const lateral = file * 4.2;
    const setback = -3.0 - rank * 3.8;
    return {
      x: commanderX + rightX * lateral + fwdX * setback,
      z: commanderZ + rightZ * lateral + fwdZ * setback,
    };
  }

  // 'advance' — 3 disciplined echelon columns flanking ahead/beside the Field Commander
  const cols = 3;
  const lane = unitIndex % cols; // 0 = center, 1 = left, 2 = right
  const rank = Math.floor(unitIndex / cols);
  const lateral = lane === 0 ? 0 : lane === 1 ? -11.5 : 11.5;
  const forwardShift = Math.min(dist, 16) - (rank % 8) * 3.6;
  return {
    x: commanderX + rightX * lateral + fwdX * forwardShift,
    z: commanderZ + rightZ * lateral + fwdZ * forwardShift,
  };
}

/**
 * Progressive security cordon alert escalation around Embassies and Luxury Prison:
 * - 'patrol': calm perimeter watch
 * - 'warn': unauthorized intruder inside outer cordon without gunfire
 * - 'engage': hostile fire or cordon breach triggers full defensive response
 */
export function computeProgressiveCordonAlert(params: {
  intruderCount: number;
  hostileShotsNear: number;
  cordonUnderAttack: boolean;
}): 'patrol' | 'warn' | 'engage' {
  if (params.cordonUnderAttack || params.hostileShotsNear > 0) {
    return 'engage';
  }
  if (params.intruderCount > 0) {
    return 'warn';
  }
  return 'patrol';
}

/**
 * Deterministic cell assignment inside the 12 barred cells of the Luxury Prison.
 */
export function assignPrisonCellSlot(prisonerIndex: number) {
  const idx = Math.abs(Math.round(prisonerIndex)) % PRISON_CELL_SLOTS.length;
  return PRISON_CELL_SLOTS[idx];
}

// =============================================================================
// 1. Dynamic Destructible World Obstacles
// =============================================================================

const STATIC_OUR_AND_SUPPORT_OBSTACLES: ReadonlyArray<ObstacleBox> = [
  { minX: OUR_MINISTRY_OF_DEFENSE.cx - OUR_MINISTRY_OF_DEFENSE.halfW, maxX: OUR_MINISTRY_OF_DEFENSE.cx + OUR_MINISTRY_OF_DEFENSE.halfW, minZ: OUR_MINISTRY_OF_DEFENSE.cz + OUR_MINISTRY_OF_DEFENSE.halfD - 1.0, maxZ: OUR_MINISTRY_OF_DEFENSE.cz + OUR_MINISTRY_OF_DEFENSE.halfD, kind: 'our_wall' as const },
  { minX: OUR_MINISTRY_OF_DEFENSE.cx - OUR_MINISTRY_OF_DEFENSE.halfW, maxX: OUR_MINISTRY_OF_DEFENSE.cx - OUR_MINISTRY_OF_DEFENSE.halfW + 1.0, minZ: OUR_MINISTRY_OF_DEFENSE.cz - OUR_MINISTRY_OF_DEFENSE.halfD, maxZ: OUR_MINISTRY_OF_DEFENSE.cz + OUR_MINISTRY_OF_DEFENSE.halfD, kind: 'our_wall' as const },
  { minX: OUR_MINISTRY_OF_DEFENSE.cx + OUR_MINISTRY_OF_DEFENSE.halfW - 1.0, maxX: OUR_MINISTRY_OF_DEFENSE.cx + OUR_MINISTRY_OF_DEFENSE.halfW, minZ: OUR_MINISTRY_OF_DEFENSE.cz - OUR_MINISTRY_OF_DEFENSE.halfD, maxZ: OUR_MINISTRY_OF_DEFENSE.cz + OUR_MINISTRY_OF_DEFENSE.halfD, kind: 'our_wall' as const },
  { minX: OUR_MINISTRY_OF_DEFENSE.cx - OUR_MINISTRY_OF_DEFENSE.halfW, maxX: OUR_MINISTRY_OF_DEFENSE.cx - OUR_MINISTRY_OF_DEFENSE.doorHalfW, minZ: OUR_MINISTRY_OF_DEFENSE.doorZ - 0.5, maxZ: OUR_MINISTRY_OF_DEFENSE.doorZ + 0.5, kind: 'our_wall' as const },
  { minX: OUR_MINISTRY_OF_DEFENSE.cx + OUR_MINISTRY_OF_DEFENSE.doorHalfW, maxX: OUR_MINISTRY_OF_DEFENSE.cx + OUR_MINISTRY_OF_DEFENSE.halfW, minZ: OUR_MINISTRY_OF_DEFENSE.doorZ - 0.5, maxZ: OUR_MINISTRY_OF_DEFENSE.doorZ + 0.5, kind: 'our_wall' as const },
  { minX: OUR_MINISTRY_OF_DEFENSE.cx - 2.3, maxX: OUR_MINISTRY_OF_DEFENSE.cx + 2.3, minZ: OUR_MINISTRY_OF_DEFENSE.cz - 1.4, maxZ: OUR_MINISTRY_OF_DEFENSE.cz + 1.4, kind: 'our_wall' as const },
  ...PRISON_WALL_OBSTACLES,
  ...TRAINING_BASE_WALL_OBSTACLES,
  { minX: -40.5, maxX: -35.5, minZ: -31.0, maxZ: -25.0, kind: 'infra' as const },
  { minX: 35.5, maxX: 40.5, minZ: -31.0, maxZ: -25.0, kind: 'infra' as const },
  { minX: -70.5, maxX: -65.5, minZ: -31.0, maxZ: -25.0, kind: 'infra' as const },
  { minX: 53.5, maxX: 58.5, minZ: -31.0, maxZ: -25.0, kind: 'infra' as const },
  { minX: -28.5, maxX: -23.5, minZ: 21.5, maxZ: 26.5, kind: 'infra' as const },
  { minX: 23.5, maxX: 28.5, minZ: 21.5, maxZ: 26.5, kind: 'infra' as const },
];

export function buildEffectiveWorldObstacles(params: {
  destroyedBuildings?: ReadonlySet<number>;
  destroyedHouses?: ReadonlySet<number>;
  destroyedMosques?: ReadonlySet<number>;
  destroyedEmbassies?: ReadonlySet<EmbassyId>;
  destroyedPalaces?: ReadonlySet<EmbassyId>;
  destroyedNationPalaces?: ReadonlySet<NationId>;
  destroyedInfra?: ReadonlySet<InfraId>;
  destroyedMinistries?: ReadonlySet<NationId>;
  destroyedBases?: ReadonlySet<NationId>;
  intactNationWalls?: ReadonlyArray<NationWallSegmentSpec>;
}): ObstacleBox[] {
  const {
    destroyedBuildings,
    destroyedHouses,
    destroyedMosques,
    destroyedEmbassies,
    destroyedPalaces,
    destroyedNationPalaces,
    destroyedInfra,
    destroyedMinistries,
    destroyedBases,
    intactNationWalls = [],
  } = params;

  const list: ObstacleBox[] = [...STATIC_OUR_AND_SUPPORT_OBSTACLES];

  for (const b of CITY_BUILDING_SPECS) {
    if (destroyedBuildings?.has(b.id)) continue;
    list.push({
      minX: b.x - (b.w * 0.5 + 0.7),
      maxX: b.x + (b.w * 0.5 + 0.7),
      minZ: b.z - (b.d * 0.5 + 0.7),
      maxZ: b.z + (b.d * 0.5 + 0.7),
      kind: 'skyscraper',
    });
  }

  for (const e of EMBASSY_SPECS) {
    const [ex, , ez] = e.position;
    const [px, , pz] = e.palacePosition;
    if (!destroyedEmbassies?.has(e.id)) {
      list.push(
        { minX: ex - EMBASSY_FENCE_HALF_W, maxX: ex - EMBASSY_FENCE_HALF_W + 1.4, minZ: ez - EMBASSY_FENCE_HALF_D, maxZ: ez + EMBASSY_FENCE_HALF_D, kind: 'embassy' },
        { minX: ex + EMBASSY_FENCE_HALF_W - 1.4, maxX: ex + EMBASSY_FENCE_HALF_W, minZ: ez - EMBASSY_FENCE_HALF_D, maxZ: ez + EMBASSY_FENCE_HALF_D, kind: 'embassy' },
        { minX: ex - EMBASSY_FENCE_HALF_W, maxX: ex + EMBASSY_FENCE_HALF_W, minZ: ez - EMBASSY_FENCE_HALF_D, maxZ: ez - EMBASSY_FENCE_HALF_D + 1.4, kind: 'embassy' },
        { minX: ex - EMBASSY_FENCE_HALF_W, maxX: ex - 4.2, minZ: ez + EMBASSY_FENCE_HALF_D - 1.4, maxZ: ez + EMBASSY_FENCE_HALF_D, kind: 'embassy' },
        { minX: ex + 4.2, maxX: ex + EMBASSY_FENCE_HALF_W, minZ: ez + EMBASSY_FENCE_HALF_D - 1.4, maxZ: ez + EMBASSY_FENCE_HALF_D, kind: 'embassy' },
        { minX: ex - 8.2, maxX: ex + 8.2, minZ: ez - 5.7, maxZ: ez - 4.8, kind: 'embassy' },
        { minX: ex - 8.2, maxX: ex - 7.3, minZ: ez - 5.7, maxZ: ez + 5.7, kind: 'embassy' },
        { minX: ex + 7.3, maxX: ex + 8.2, minZ: ez - 5.7, maxZ: ez + 5.7, kind: 'embassy' },
        { minX: ex - 8.2, maxX: ex - 3.0, minZ: ez + 4.8, maxZ: ez + 5.7, kind: 'embassy' },
        { minX: ex + 3.0, maxX: ex + 8.2, minZ: ez + 4.8, maxZ: ez + 5.7, kind: 'embassy' },
      );
    }
    if (!destroyedPalaces?.has(e.id)) {
      list.push(
        { minX: px - 14.0, maxX: px - 13.0, minZ: pz - 13.5, maxZ: pz + 13.5, kind: 'palace' },
        { minX: px + 13.0, maxX: px + 14.0, minZ: pz - 13.5, maxZ: pz + 13.5, kind: 'palace' },
        { minX: px - 14.0, maxX: px + 14.0, minZ: pz - 13.5, maxZ: pz - 12.5, kind: 'palace' },
        { minX: px - 14.0, maxX: px - 4.0, minZ: pz + 12.5, maxZ: pz + 13.5, kind: 'palace' },
        { minX: px + 4.0, maxX: px + 14.0, minZ: pz + 12.5, maxZ: pz + 13.5, kind: 'palace' },
        { minX: px - 9.2, maxX: px + 9.2, minZ: pz - 8.7, maxZ: pz - 7.8, kind: 'palace_wall' },
        { minX: px - 9.2, maxX: px - 8.3, minZ: pz - 8.7, maxZ: pz + 3.7, kind: 'palace_wall' },
        { minX: px + 8.3, maxX: px + 9.2, minZ: pz - 8.7, maxZ: pz + 3.7, kind: 'palace_wall' },
        { minX: px - 9.2, maxX: px - 3.0, minZ: pz + 2.8, maxZ: pz + 3.7, kind: 'palace_wall' },
        { minX: px + 3.0, maxX: px + 9.2, minZ: pz + 2.8, maxZ: pz + 3.7, kind: 'palace_wall' },
      );
    }
  }

  if (!destroyedInfra?.has('power_plant')) {
    list.push({ minX: -110.5, maxX: -93.5, minZ: -64, maxZ: -49, kind: 'infra' });
  }
  if (!destroyedInfra?.has('comms_radar')) {
    list.push({ minX: 67.5, maxX: 80.5, minZ: -172.5, maxZ: -159.5, kind: 'infra' });
  }
  if (!destroyedInfra?.has('fuel_depot')) {
    list.push({ minX: -111.5, maxX: -96.5, minZ: -159, maxZ: -145, kind: 'infra' });
  }

  for (const h of RESIDENTIAL_HOUSE_SPECS) {
    if (destroyedHouses?.has(h.id)) continue;
    list.push({
      minX: h.x - (h.w * 0.5 + 0.5),
      maxX: h.x + (h.w * 0.5 + 0.5),
      minZ: h.z - (h.d * 0.5 + 0.5),
      maxZ: h.z + (h.d * 0.5 + 0.5),
      kind: 'house',
    });
  }

  for (const m of MOSQUE_SPECS) {
    if (destroyedMosques?.has(m.id)) continue;
    list.push({
      minX: m.x - (m.w * 0.5 + 0.8),
      maxX: m.x + (m.w * 0.5 + 0.8),
      minZ: m.z - (m.d * 0.5 + 0.8),
      maxZ: m.z + (m.d * 0.5 + 0.8),
      kind: 'mosque',
    });
  }

  for (const n of NATION_SPECS) {
    const [px, , pz] = n.palacePos;
    const [mx, , mz] = getNationMinistryOfDefensePos(n);
    const [bx, , bz] = getNationMilitaryBasePos(n);
    if (!destroyedNationPalaces?.has(n.id)) {
      list.push(
        { minX: px - 14.2, maxX: px + 14.2, minZ: pz - 24.2, maxZ: pz - 23.0, kind: 'palace_wall' },
        { minX: px - 14.2, maxX: px - 13.0, minZ: pz - 24.2, maxZ: pz + 0.2, kind: 'palace_wall' },
        { minX: px + 13.0, maxX: px + 14.2, minZ: pz - 24.2, maxZ: pz + 0.2, kind: 'palace_wall' },
        { minX: px - 14.2, maxX: px - 4.0, minZ: pz - 1.1, maxZ: pz + 0.2, kind: 'palace_wall' },
        { minX: px + 4.0, maxX: px + 14.2, minZ: pz - 1.1, maxZ: pz + 0.2, kind: 'palace_wall' },
        { minX: px - 2.3, maxX: px + 2.3, minZ: pz - 18.4, maxZ: pz - 16.8, kind: 'palace_wall' },
      );
      if (n.tier === 'luxury_modern') {
        list.push(
          { minX: px - 23.2, maxX: px - 14.2, minZ: pz - 13.5, maxZ: pz - 1.0, kind: 'palace_wall' },
          { minX: px + 14.2, maxX: px + 23.2, minZ: pz - 13.5, maxZ: pz - 1.0, kind: 'palace_wall' },
        );
      }
    }
    if (!destroyedMinistries?.has(n.id)) {
      list.push(
        { minX: mx - 14.0, maxX: mx + 14.0, minZ: mz - 11.0, maxZ: mz - 9.9, kind: 'infra' },
        { minX: mx - 14.0, maxX: mx - 12.9, minZ: mz - 11.0, maxZ: mz + 11.0, kind: 'infra' },
        { minX: mx + 12.9, maxX: mx + 14.0, minZ: mz - 11.0, maxZ: mz + 11.0, kind: 'infra' },
        { minX: mx - 14.0, maxX: mx - 3.6, minZ: mz + 9.9, maxZ: mz + 11.0, kind: 'infra' },
        { minX: mx + 3.6, maxX: mx + 14.0, minZ: mz + 9.9, maxZ: mz + 11.0, kind: 'infra' },
        { minX: mx - 2.2, maxX: mx + 2.2, minZ: mz - 1.5, maxZ: mz + 1.5, kind: 'infra' },
      );
    }
    if (!destroyedBases?.has(n.id)) {
      list.push(
        { minX: bx - 8.0, maxX: bx + 8.0, minZ: bz - 6.0, maxZ: bz - 5.0, kind: 'infra' },
        { minX: bx - 8.0, maxX: bx - 7.0, minZ: bz - 6.0, maxZ: bz + 6.0, kind: 'infra' },
        { minX: bx + 7.0, maxX: bx + 8.0, minZ: bz - 6.0, maxZ: bz + 6.0, kind: 'infra' },
        { minX: bx - 8.0, maxX: bx - 3.0, minZ: bz + 5.0, maxZ: bz + 6.0, kind: 'infra' },
        { minX: bx + 3.0, maxX: bx + 8.0, minZ: bz + 5.0, maxZ: bz + 6.0, kind: 'infra' },
        { minX: bx - 17.5, maxX: bx - 10.5, minZ: bz - 6.0, maxZ: bz + 7.0, kind: 'infra' },
        { minX: bx + 10.5, maxX: bx + 17.5, minZ: bz - 6.0, maxZ: bz + 7.0, kind: 'infra' },
      );
    }
  }

  list.push(...HQ_WALL_OBSTACLES, ...IRAQ_BORDER_WALL_OBSTACLES, ...PARADE_WALL_OBSTACLES);

  for (const w of intactNationWalls) {
    list.push({
      minX: w.minX,
      maxX: w.maxX,
      minZ: w.minZ,
      maxZ: w.maxZ,
      kind: 'nation_wall',
    });
  }

  return list;
}

// =============================================================================
// 2. Organized Reserve Battalions (3 Distinct Tactical Battalions)
// =============================================================================

export const RESERVE_BATTALIONS: ReadonlyArray<ReserveBattalionId> = [
  'spearhead_armor',
  'overwatch_support',
  'flank_capture',
  'special_intel',
];

export function assignReserveBattalions(params: {
  soldierIndices: ReadonlyArray<number>;
  tankCount: number;
  humveeCount: number;
  mlrsCount: number;
}): {
  soldierBattalions: Record<number, ReserveBattalionId>;
  tankBattalions: ReserveBattalionId[];
  humveeBattalions: ReserveBattalionId[];
  mlrsBattalions: ReserveBattalionId[];
} {
  const soldierBattalions: Record<number, ReserveBattalionId> = {};
  params.soldierIndices.forEach((id, orderIdx) => {
    const mod = orderIdx % 3;
    soldierBattalions[id] = mod === 0 ? 'spearhead_armor' : mod === 1 ? 'overwatch_support' : 'flank_capture';
  });
  const tankBattalions: ReserveBattalionId[] = Array.from({ length: Math.max(0, params.tankCount) }, (_, i) =>
    i % 3 === 2 ? 'flank_capture' : 'spearhead_armor',
  );
  const humveeBattalions: ReserveBattalionId[] = Array.from({ length: Math.max(0, params.humveeCount) }, (_, i) =>
    i % 2 === 0 ? 'spearhead_armor' : 'flank_capture',
  );
  const mlrsBattalions: ReserveBattalionId[] = Array.from(
    { length: Math.max(0, params.mlrsCount) },
    () => 'overwatch_support',
  );
  return { soldierBattalions, tankBattalions, humveeBattalions, mlrsBattalions };
}

export function computeBattalionWaypoint(params: {
  battalionId: ReserveBattalionId;
  unitIndex: number;
  unitX: number;
  unitZ: number;
  objectiveX: number;
  objectiveZ: number;
  missionOverride?: SquadMissionTarget;
}): { x: number; z: number; roleStandoff: number } {
  const { battalionId, unitIndex, unitX, unitZ, objectiveX, objectiveZ, missionOverride } = params;
  const dx = objectiveX - unitX;
  const dz = objectiveZ - unitZ;
  const dist = Math.hypot(dx, dz) || 1;
  const fwdX = dx / dist;
  const fwdZ = dz / dist;
  const rightX = -fwdZ;
  const rightZ = fwdX;

  let lateral = 0;
  let standoff = 24;
  if (missionOverride === 'flank_left') {
    lateral = -(28 + (unitIndex % 4) * 5.5);
    standoff = 22 + (unitIndex % 3) * 5;
  } else if (missionOverride === 'flank_right') {
    lateral = 28 + (unitIndex % 4) * 5.5;
    standoff = 22 + (unitIndex % 3) * 5;
  } else if (missionOverride === 'overwatch') {
    const side = unitIndex % 2 === 0 ? -1 : 1;
    lateral = side * (16 + (unitIndex % 3) * 4.5);
    standoff = 46 + (unitIndex % 4) * 5;
  } else if (missionOverride === 'palace_assault') {
    const file = (unitIndex % 5) - 2;
    lateral = file * 4.5;
    standoff = 14 + (unitIndex % 3) * 3.5;
  } else if (missionOverride === 'special_recon' || battalionId === 'special_intel') {
    const side = unitIndex % 2 === 0 ? -1 : 1;
    lateral = side * (22 + (unitIndex % 3) * 5);
    standoff = 32 + (unitIndex % 3) * 4;
  } else if (battalionId === 'spearhead_armor') {
    const file = (unitIndex % 4) - 1.5;
    lateral = file * 5.2;
    standoff = 18 + (unitIndex % 3) * 4;
  } else if (battalionId === 'overwatch_support') {
    const side = unitIndex % 2 === 0 ? -1 : 1;
    lateral = side * (16 + (unitIndex % 3) * 4.5);
    standoff = 44 + (unitIndex % 4) * 5;
  } else {
    // flank_capture sweeps wide on outer right/left wing to encircle & capture
    const side = unitIndex % 2 === 0 ? 1 : -1;
    lateral = side * (26 + (unitIndex % 3) * 5);
    standoff = 22 + (unitIndex % 3) * 5;
  }

  const tx = objectiveX - fwdX * standoff + rightX * lateral;
  const tz = objectiveZ - fwdZ * standoff + rightZ * lateral;
  return { x: tx, z: tz, roleStandoff: standoff };
}

// =============================================================================
// 3. Embassy Defense: 50 Regular Defenders + Finite 2 Relief Waves
// =============================================================================

export const EMBASSY_GARRISON_COUNT = 50;
export const EMBASSY_MAX_RELIEF_WAVES = 2;
export const EMBASSY_RELIEF_WAVE_SIZE = 20;

export function createInitialEmbassyDefensePools(): Record<EmbassyId, EmbassyDefensePool> {
  return {
    us_embassy: {
      embassyId: 'us_embassy',
      initialGarrison: EMBASSY_GARRISON_COUNT,
      deployedInitial: false,
      aliveCount: 0,
      deadCount: 0,
      reliefWavesUsed: 0,
      maxReliefWaves: EMBASSY_MAX_RELIEF_WAVES,
    },
    ru_embassy: {
      embassyId: 'ru_embassy',
      initialGarrison: EMBASSY_GARRISON_COUNT,
      deployedInitial: false,
      aliveCount: 0,
      deadCount: 0,
      reliefWavesUsed: 0,
      maxReliefWaves: EMBASSY_MAX_RELIEF_WAVES,
    },
    cn_embassy: {
      embassyId: 'cn_embassy',
      initialGarrison: EMBASSY_GARRISON_COUNT,
      deployedInitial: false,
      aliveCount: 0,
      deadCount: 0,
      reliefWavesUsed: 0,
      maxReliefWaves: EMBASSY_MAX_RELIEF_WAVES,
    },
  };
}

/**
 * Embassy garrison deployment disabled permanently: embassies NEVER spawn armed soldiers or relief waves.
 */
export function computeEmbassySpawnPlan(params: {
  pool: EmbassyDefensePool;
  embassy: EmbassyStatus;
}): {
  shouldSpawnInitial50: boolean;
  shouldSpawnReliefWave: boolean;
  spawnCount: number;
  nextPool: EmbassyDefensePool;
} {
  return {
    shouldSpawnInitial50: false,
    shouldSpawnReliefWave: false,
    spawnCount: 0,
    nextPool: params.pool,
  };
}

// =============================================================================
// 4. International Airports, Flyable Passenger Airliners & Reception Motorcade
// =============================================================================

export const IRAQ_AIRPORT_SPEC: AirportSpec = {
  id: 'iraq',
  nameAr: 'مطار العراق الدولي',
  runwayCenter: [-575, 0.04, 6],
  apronPos: [-545, 0.04, 34],
  terminalPos: [-545, 0.04, 56],
  motorcadePos: [-526, 0.04, 34],
  runwayLength: 170,
  runwayWidth: 22,
  yaw: 0,
};

export function getNationAirportSpec(spec: NationSpec): AirportSpec {
  const [px, , pz] = spec.palacePos;
  // Clear unobstructed exterior aviation sector west of the 240x220 perimeter wall (wall at px - 120)
  // Runway sits at px - 235 (>= 105m west of wall, >= 70m clear of diagonal border highways).
  return {
    id: spec.id,
    nameAr: `مطار ${spec.nameAr}`,
    runwayCenter: [px - 235, 0.04, pz - 14],
    apronPos: [px - 196, 0.04, pz + 12],
    terminalPos: [px - 196, 0.04, pz + 36],
    motorcadePos: [px - 172, 0.04, pz + 12],
    runwayLength: 150,
    runwayWidth: 20,
    yaw: 0,
  };
}

export const ALL_AIRPORT_SPECS: ReadonlyArray<AirportSpec> = [
  IRAQ_AIRPORT_SPEC,
  ...NATION_SPECS.map((s) => getNationAirportSpec(s)),
];

export function findNearestAirport(x: number, z: number, maxDist = 68): AirportSpec | null {
  let best: AirportSpec | null = null;
  let bestDist = Infinity;
  for (const ap of ALL_AIRPORT_SPECS) {
    const dist = Math.hypot(x - ap.apronPos[0], z - ap.apronPos[2]);
    if (dist <= maxDist && dist < bestDist) {
      bestDist = dist;
      best = ap;
    }
  }
  return best;
}

export function computePassengerFlightPose(params: {
  origin: AirportSpec;
  dest: AirportSpec;
  progress: number;
}): {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  phase: 'boarding' | 'takeoff' | 'cruise' | 'approach' | 'landed';
  altitudeM: number;
  speedKts: number;
} {
  const { origin, dest } = params;
  const p = Math.max(0, Math.min(1, params.progress));
  const [ox, , oz] = origin.apronPos;
  const [dx, , dz] = dest.apronPos;
  const vx = dx - ox;
  const vz = dz - oz;
  const yaw = Math.atan2(vx, vz);

  const smooth = p * p * (3 - 2 * p);
  const x = ox + vx * smooth;
  const z = oz + vz * smooth;

  let y = 2.6;
  let pitch = 0;
  let phase: 'boarding' | 'takeoff' | 'cruise' | 'approach' | 'landed' = 'cruise';
  let speedKts = 460;

  if (p < 0.06) {
    phase = 'boarding';
    y = 2.6;
    speedKts = 40 * (p / 0.06);
  } else if (p < 0.24) {
    phase = 'takeoff';
    const k = (p - 0.06) / 0.18;
    y = 2.6 + Math.pow(k, 1.3) * 145;
    pitch = 0.24 * (1 - k * 0.3);
    speedKts = 160 + k * 280;
  } else if (p < 0.78) {
    phase = 'cruise';
    y = 147.6 + Math.sin(((p - 0.24) / 0.54) * Math.PI) * 18;
    pitch = 0;
    speedKts = 485;
  } else if (p < 0.999) {
    phase = 'approach';
    const k = (p - 0.78) / 0.22;
    y = 2.6 + Math.pow(1 - k, 1.35) * 145;
    pitch = -0.18 * (1 - k);
    speedKts = 440 - k * 310;
  } else {
    phase = 'landed';
    y = 2.6;
    pitch = 0;
    speedKts = 0;
  }

  return {
    x,
    y,
    z,
    yaw,
    pitch,
    phase,
    altitudeM: Math.max(0, Math.round((y - 2.6) * 12)),
    speedKts: Math.round(speedKts),
  };
}

// =============================================================================
// 5. Walkable Aircraft Carrier Deck & Naval Strike Access
// =============================================================================

export const AIRCRAFT_CARRIER_DECK_BOUNDS = {
  minX: 209,
  maxX: 243,
  minZ: -145,
  maxZ: -31,
  deckY: 8.3,
  spawnOnDeck: [222, 8.3, -72] as [number, number, number],
  disembarkPoint: [116, 0.04, -72] as [number, number, number],
  gangwayEntranceX: 210.5,
  gangwayMinZ: -76,
  gangwayMaxZ: -68,
} as const;

export const AIRCRAFT_CARRIER_ISLAND_OBSTACLE: ObstacleBox = {
  minX: 234.0,
  maxX: 241.0,
  minZ: -93.5,
  maxZ: -70.5,
  kind: 'infra',
};

export function isOnAircraftCarrierDeck(x: number, z: number, footY: number): boolean {
  return (
    footY >= 6.4 &&
    x >= AIRCRAFT_CARRIER_DECK_BOUNDS.minX - 0.8 &&
    x <= AIRCRAFT_CARRIER_DECK_BOUNDS.maxX + 0.8 &&
    z >= AIRCRAFT_CARRIER_DECK_BOUNDS.minZ - 0.8 &&
    z <= AIRCRAFT_CARRIER_DECK_BOUNDS.maxZ + 0.8
  );
}

export function isNearAircraftCarrierAccess(x: number, z: number, footY: number): boolean {
  if (isOnAircraftCarrierDeck(x, z, footY)) return true;
  // Near East Coastal Bridge / Pier approach (x = 104..215, z = -90..-54)
  return x >= 104 && x <= 215 && z >= -90 && z <= -54;
}

export function canDeployCarrierStrikeTeam(x: number, z: number, footY: number): boolean {
  return isOnAircraftCarrierDeck(x, z, footY);
}

export function resolveCarrierDeploymentZone(params: {
  zone?: CarrierDeploymentZoneId;
  designatedTarget?: DesignatedStrikeTarget | null;
  warNationPos?: readonly [number, number, number] | null;
  warEmbassyPos?: readonly [number, number, number] | null;
}): { x: number; z: number; labelAr: string } {
  const { zone = 'designated', designatedTarget, warNationPos, warEmbassyPos } = params;
  if (zone === 'designated' && designatedTarget) {
    return { x: designatedTarget.x, z: designatedTarget.z, labelAr: designatedTarget.code };
  }
  if ((zone === 'active_war' || zone === 'designated') && warNationPos) {
    return { x: warNationPos[0], z: warNationPos[2] + 35, labelAr: 'جبهة الحرب' };
  }
  if ((zone === 'active_war' || zone === 'designated') && warEmbassyPos) {
    return { x: warEmbassyPos[0], z: warEmbassyPos[2] + 24, labelAr: 'قطاع المواجهة' };
  }
  if (zone === 'north_coast') {
    return { x: 94, z: -180, labelAr: 'الساحل الشمالي' };
  }
  if (zone === 'south_front') {
    return { x: 86, z: 110, labelAr: 'المحور الجنوبي' };
  }
  return {
    x: AIRCRAFT_CARRIER_DECK_BOUNDS.disembarkPoint[0],
    z: AIRCRAFT_CARRIER_DECK_BOUNDS.disembarkPoint[2],
    labelAr: 'الميناء الساحلي',
  };
}

export function consultAdvisorsBriefing(params: {
  warDeclared: boolean;
  alliedSoldiers: number;
  enemySoldiers: number;
  baseHp: number;
  nationsAtWar: number;
  nationsAllied: number;
  credits: number;
  reservesMobilized: boolean;
  secretSitesRevealed: number;
  secretSitesTotal: number;
}): string {
  const {
    warDeclared,
    alliedSoldiers,
    enemySoldiers,
    baseHp,
    nationsAtWar,
    nationsAllied,
    credits,
    reservesMobilized,
    secretSitesRevealed,
    secretSitesTotal,
  } = params;

  if (warDeclared || nationsAtWar > 0) {
    if (!reservesMobilized) {
      return `مجلس المستشارين: لدينا ${nationsAtWar} جبهة مشتعلة و${enemySoldiers} مقاتلاً معادياً. نوصي بتعبئة 300 جندي احتياط في 3 كتائب منظمة وتأمين الدعم الجوي فوراً.`;
    }
    if (baseHp < 55) {
      return `مجلس المستشارين: سلامة القاعدة ${Math.round(baseHp)}%. فعّل بطاريات الدفاع الجوي وأمّن الطوق الخلفي مع إسناد حاملة الطائرات.`;
    }
    return `مجلس المستشارين: الجبهة نشطة (${alliedSoldiers} حليف مقابل ${enemySoldiers} معادٍ). استهدف الثكنات والآليات الثقيلة بالكتائب المدرعة والمسيّرات.`;
  }

  if (secretSitesRevealed < secretSitesTotal) {
    return `مجلس المستشارين: الوضع مستقر (${nationsAllied} حليف، الرصيد ${credits.toLocaleString()}$). نوصي بتشغيل مسح المواقع السرية ومواصلة التنسيق الدبلوماسي مع الرؤساء.`;
  }

  return `مجلس المستشارين: جاهزية كاملة (${alliedSoldiers} جندي جاهز). جميع المحاور والمطارات وحاملة الطائرات مهيأة لأي تحرك دبلوماسي أو عملية تكتيكية.`;
}

// =============================================================================
// 6. Secret Tunnel Global Arsenal Catalog & Commander Oversight Targeting Rules
// =============================================================================

export interface SecretSupportArsenalSpec {
  id: SecretSupportArsenalId;
  titleAr: string;
  roleAr: string;
  category: 'missile' | 'mlrs' | 'sam' | 'armor';
  salvoCount: number;
}

export const SECRET_SUPPORT_ARSENAL_SPECS: ReadonlyArray<SecretSupportArsenalSpec> = [
  {
    id: 'tunnel_ballistic',
    titleAr: 'صواريخ باليستية عابرة',
    roleAr: 'إطلاق 4 صواريخ ثقيلة من فتحات النفق',
    category: 'missile',
    salvoCount: 4,
  },
  {
    id: 'tunnel_hypersonic',
    titleAr: 'ضربة فرط صوتية',
    roleAr: 'صاروخان فائقا السرعة لاختراق التحصينات',
    category: 'missile',
    salvoCount: 2,
  },
  {
    id: 'tunnel_mlrs',
    titleAr: 'راجمات هيمارس وسميرتش',
    roleAr: 'وابل 14 صاروخاً موجهاً نحو الجبهة',
    category: 'mlrs',
    salvoCount: 14,
  },
  {
    id: 'tunnel_sam_shield',
    titleAr: 'مظلة S-400 وباتريوت',
    roleAr: 'اعتراض شامل للطائرات والصواريخ المعادية',
    category: 'sam',
    salvoCount: 6,
  },
  {
    id: 'tunnel_cruise_strike',
    titleAr: 'صواريخ كروز دقيقة',
    roleAr: 'قصف بعيد المدى للأهداف الحقيقية',
    category: 'missile',
    salvoCount: 4,
  },
  {
    id: 'tunnel_armor_convoy',
    titleAr: 'كتيبة النفق المدرعة',
    roleAr: 'فتح البوابات ودفع مدرعات وجنود النفق للمعركة',
    category: 'armor',
    salvoCount: 24,
  },
];

export interface CommanderTargetPoint {
  x: number;
  y: number;
  z: number;
  kind:
    | 'air'
    | 'incoming_missile'
    | 'enemy_tank'
    | 'enemy_mlrs'
    | 'war_wall'
    | 'war_palace'
    | 'war_embassy'
    | 'secret_site'
    | 'isis_block'
    | 'enemy_soldier'
    | 'designated';
  entityId?: number;
}

export interface ResolveCommanderTargetParams {
  mode: 'surface' | 'air_defense';
  originX: number;
  originZ: number;
  airTargets?: ReadonlyArray<{ id: number; x: number; y: number; z: number }>;
  incomingMissiles?: ReadonlyArray<{ x: number; y: number; z: number }>;
  enemyTanks?: ReadonlyArray<{ x: number; y: number; z: number }>;
  enemyMlrs?: ReadonlyArray<{ x: number; y: number; z: number }>;
  enemySoldiers?: ReadonlyArray<{ x: number; y: number; z: number }>;
  warNationWalls?: ReadonlyArray<{ x: number; z: number }>;
  warNationPalaces?: ReadonlyArray<{ x: number; z: number }>;
  warEmbassies?: ReadonlyArray<{ x: number; z: number }>;
  revealedSecretSites?: ReadonlyArray<{ x: number; z: number }>;
  isisBlocks?: ReadonlyArray<{ x: number; z: number }>;
  designatedTarget?: { x: number; z: number } | null;
  tankTargetPoint?: { x: number; z: number } | null;
  warDeclared?: boolean;
}

/**
 * Commander Oversight target resolver:
 * Strictly eliminates random or phantom firing into empty sky or empty desert.
 * Returns null whenever no verified hostile threat, active war target, or commander-designated point exists.
 */
export function resolveCommanderArsenalTarget(
  params: ResolveCommanderTargetParams,
): CommanderTargetPoint | null {
  const {
    mode,
    originX,
    originZ,
    airTargets = [],
    incomingMissiles = [],
    enemyTanks = [],
    enemyMlrs = [],
    enemySoldiers = [],
    warNationWalls = [],
    warNationPalaces = [],
    warEmbassies = [],
    revealedSecretSites = [],
    isisBlocks = [],
    designatedTarget = null,
    tankTargetPoint = null,
    warDeclared = false,
  } = params;

  const pickClosest = <T extends { x: number; z: number }>(list: ReadonlyArray<T>): T | null => {
    let best: T | null = null;
    let bestDist = Infinity;
    for (const item of list) {
      const d = Math.hypot(item.x - originX, item.z - originZ);
      if (d < bestDist) {
        bestDist = d;
        best = item;
      }
    }
    return best;
  };

  if (mode === 'air_defense') {
    const air = pickClosest(airTargets);
    if (air) {
      return { x: air.x, y: air.y, z: air.z, kind: 'air', entityId: air.id };
    }
    const mis = pickClosest(incomingMissiles);
    if (mis) {
      return { x: mis.x, y: mis.y, z: mis.z, kind: 'incoming_missile' };
    }
    return null;
  }

  // Priority 1: Live hostile armor & MLRS in the combat zone
  const closestTank = pickClosest(enemyTanks);
  if (closestTank) {
    return {
      x: closestTank.x,
      y: closestTank.y,
      z: closestTank.z,
      kind: 'enemy_tank',
    };
  }
  const closestMlrs = pickClosest(enemyMlrs);
  if (closestMlrs) {
    return {
      x: closestMlrs.x,
      y: closestMlrs.y,
      z: closestMlrs.z,
      kind: 'enemy_mlrs',
    };
  }

  // Priority 2: Explicit commander crosshair/map target
  if (designatedTarget) {
    return {
      x: designatedTarget.x,
      y: 2.0,
      z: designatedTarget.z,
      kind: 'designated',
    };
  }
  if (tankTargetPoint) {
    return {
      x: tankTargetPoint.x,
      y: 1.5,
      z: tankTargetPoint.z,
      kind: 'designated',
    };
  }

  // Priority 3: Active war nations' intact defense walls & palaces / warring embassies
  const wall = pickClosest(warNationWalls);
  if (wall) {
    return { x: wall.x, y: 4.5, z: wall.z, kind: 'war_wall' };
  }
  const palace = pickClosest(warNationPalaces);
  if (palace) {
    return { x: palace.x, y: 4.0, z: palace.z, kind: 'war_palace' };
  }
  const embassy = pickClosest(warEmbassies);
  if (embassy) {
    return { x: embassy.x, y: 3.5, z: embassy.z, kind: 'war_embassy' };
  }

  // Priority 4: Revealed enemy secret weapon sites
  const secret = pickClosest(revealedSecretSites);
  if (secret) {
    return { x: secret.x, y: 3.0, z: secret.z, kind: 'secret_site' };
  }

  // Priority 5: Active enemy infantry or ISIS compounds when war/hostilities are underway
  const soldier = pickClosest(enemySoldiers);
  if (soldier) {
    return { x: soldier.x, y: soldier.y, z: soldier.z, kind: 'enemy_soldier' };
  }
  if (warDeclared) {
    const isis = pickClosest(isisBlocks);
    if (isis) {
      return { x: isis.x, y: 2.5, z: isis.z, kind: 'isis_block' };
    }
  }

  return null;
}

export interface CommanderArsenalAssignment {
  unitIndex: number;
  target: CommanderTargetPoint;
  standoffX: number;
  standoffZ: number;
}

/**
 * Commander Oversight Task Distributor:
 * Distributes distinct real targets across tanks/MLRS/batteries so units fan out cleanly
 * across active war zones instead of piling onto one point or parking idly away from battle.
 */
export function assignCommanderArsenalTasks(params: {
  unitCount: number;
  standoffRange: number;
  originX: number;
  originZ: number;
  candidateTargets: ReadonlyArray<CommanderTargetPoint>;
}): CommanderArsenalAssignment[] {
  const { unitCount, standoffRange, originX, originZ, candidateTargets } = params;
  if (unitCount <= 0 || candidateTargets.length === 0) return [];

  const assignments: CommanderArsenalAssignment[] = [];
  for (let i = 0; i < unitCount; i++) {
    const tgt = candidateTargets[i % candidateTargets.length];
    const spreadSlot = Math.floor(i / candidateTargets.length);
    const totalSame = Math.max(1, Math.ceil(unitCount / candidateTargets.length));
    const centeredIdx = spreadSlot - (totalSame - 1) * 0.5;
    const dx = originX - tgt.x;
    const dz = originZ - tgt.z;
    const dist = Math.hypot(dx, dz) || 1;
    const nx = dx / dist;
    const nz = dz / dist;
    const latX = -nz;
    const latZ = nx;
    const latOffset = centeredIdx * 16;
    assignments.push({
      unitIndex: i,
      target: tgt,
      standoffX: tgt.x + nx * standoffRange + latX * latOffset,
      standoffZ: tgt.z + nz * standoffRange + latZ * latOffset,
    });
  }
  return assignments;
}

/**
 * Computes clean intermediate gate waypoints for Mega-Base armor (tanks, Humvees, MLRS)
 * exiting/entering Fortified Training Base via North Gate (x = -205, z = 460),
 * routing smoothly around the elevated Parade Stand (z = 636) without wall clipping.
 */
export function resolveMegaBaseGateRoute(
  x: number,
  z: number,
  destX: number,
  destZ: number,
): { x: number; z: number } | null {
  const b = FORTIFIED_TRAINING_BASE;
  const insideBase = x >= b.minX - 2 && x <= b.maxX + 2 && z >= b.minZ - 2 && z <= b.maxZ + 2;
  const destOutsideNorth = destZ < b.minZ - 4;
  if (insideBase && destOutsideNorth) {
    if (z > PARADE_PLAZA.standZ + 6 && Math.abs(x - b.centerX) < 32) {
      const sideX = x <= b.centerX ? b.centerX - 36 : b.centerX + 36;
      return { x: sideX, z: PARADE_PLAZA.standZ - 14 };
    }
    if (z > b.gateZ + 28) {
      return { x: b.centerX, z: b.gateZ + 18 };
    }
    return { x: b.centerX, z: b.gateZ - 16 };
  }

  const destInsideBase =
    destX >= b.minX + 6 && destX <= b.maxX - 6 && destZ >= b.minZ + 6 && destZ <= b.maxZ - 6;
  if (!insideBase && destInsideBase && z < b.gateZ + 4) {
    return { x: b.centerX, z: b.gateZ - 14 };
  }
  return null;
}

/**
 * Guides attacking enemy nation armor cleanly out through their own compound border checkpoint
 * before advancing toward Iraq command corridors instead of ramming blind perimeter walls.
 */
export function resolveEnemyNationArmorWaypoint(
  x: number,
  z: number,
  nationId: NationId,
  homeX: number,
  homeZ: number,
): { x: number; z: number } {
  const spec = NATION_SPECS.find((n) => n.id === nationId) ?? NATION_SPECS[0];
  const bx = spec.borderPos[0];
  const bz = spec.borderPos[2];
  const insideOuterDist = Math.hypot(x - spec.palacePos[0], z - spec.palacePos[2]);
  const borderDistFromPalace = Math.hypot(bx - spec.palacePos[0], bz - spec.palacePos[2]);
  if (insideOuterDist < borderDistFromPalace - 8) {
    return { x: bx, z: bz };
  }
  const sinR = Math.sin(spec.borderRotationY);
  const cosR = Math.cos(spec.borderRotationY);
  const iraqSign = sinR * -bx + cosR * -bz >= 0 ? 1 : -1;
  if (Math.hypot(x - bx, z - bz) < 26) {
    return {
      x: bx + sinR * iraqSign * 38,
      z: bz + cosR * iraqSign * 38,
    };
  }
  return { x: homeX * 0.35, z: -32 };
}

export interface NationAirWingSpec {
  patrolCount: number;
  patrolRadius: number;
  cruiseAltitude: number;
  cruiseSpeed: number;
  sortieSpeed: number;
  coordinatedCorridor: boolean;
}

export function computeNationAirWingSpec(
  spec: NationSpec,
  status?: Pick<NationStatus, 'atWar' | 'allied' | 'securityCoordinated' | 'arsenal'>,
): NationAirWingSpec {
  const aircraftTotal = status?.arsenal?.aircraftCount ?? Math.round(8 + spec.militaryPower * 8);
  const coordinated = Boolean(status?.securityCoordinated && !status?.atWar);
  const baseCount = status?.atWar
    ? Math.min(3, Math.max(2, Math.round(aircraftTotal / 20)))
    : coordinated
    ? 2
    : 1;
  return {
    patrolCount: baseCount,
    patrolRadius: coordinated ? 185 : 135,
    cruiseAltitude: 88 + (spec.militaryPower % 4) * 9,
    cruiseSpeed: 38 + Math.min(18, spec.militaryPower * 1.4),
    sortieSpeed: 54 + Math.min(22, spec.militaryPower * 1.8),
    coordinatedCorridor: coordinated,
  };
}

export interface ConstructionSiteSpec {
  id: string;
  x: number;
  z: number;
  yaw: number;
  lotWidth: number;
  lotDepth: number;
  maxFloors: number;
  facadeTone: number;
  cycleOffsetSec: number;
}

export const CONSTRUCTION_SITE_SPECS: ReadonlyArray<ConstructionSiteSpec> = [
  { id: 'site_sw_1', x: -348, z: 384, yaw: 0, lotWidth: 16, lotDepth: 14, maxFloors: 4, facadeTone: 0xd8cbb8, cycleOffsetSec: 0 },
  { id: 'site_sw_2', x: -162, z: 384, yaw: Math.PI * 0.5, lotWidth: 16, lotDepth: 14, maxFloors: 5, facadeTone: 0xcbd5e1, cycleOffsetSec: 5.5 },
  { id: 'site_se_1', x: 112, z: 384, yaw: Math.PI, lotWidth: 15, lotDepth: 14, maxFloors: 4, facadeTone: 0xe2d5c1, cycleOffsetSec: 11.0 },
  { id: 'site_nw_1', x: -348, z: -318, yaw: -Math.PI * 0.5, lotWidth: 16, lotDepth: 14, maxFloors: 5, facadeTone: 0xd6d3cd, cycleOffsetSec: 16.5 },
  { id: 'site_ne_1', x: 112, z: -380, yaw: Math.PI, lotWidth: 15, lotDepth: 14, maxFloors: 4, facadeTone: 0xc8d2dc, cycleOffsetSec: 21.0 },
  { id: 'site_nc_1', x: -120, z: -380, yaw: 0, lotWidth: 16, lotDepth: 14, maxFloors: 4, facadeTone: 0xe0cfb8, cycleOffsetSec: 26.5 },
];

export interface ConstructionCyclePose {
  phase: 'quarry_scoop' | 'haul_to_site' | 'dump_lift' | 'return_empty';
  loaderLocalX: number;
  loaderLocalZ: number;
  loaderYaw: number;
  boomLiftRad: number;
  bucketTiltRad: number;
  carryingLoad: boolean;
  wheelSpinDelta: number;
  buildingHeightRatio: number;
}

export function computeConstructionCyclePose(
  siteIndex: number,
  elapsedSec: number,
): ConstructionCyclePose {
  const spec = CONSTRUCTION_SITE_SPECS[siteIndex % CONSTRUCTION_SITE_SPECS.length];
  const period = 18.0;
  const localT = (elapsedSec + spec.cycleOffsetSec) % period;
  const u = localT / period;

  const buildWave = ((elapsedSec + spec.cycleOffsetSec) % 36) / 36;
  const buildingHeightRatio = 0.28 + buildWave * 0.72;

  if (u < 0.22) {
    const p = u / 0.22;
    return {
      phase: 'quarry_scoop',
      loaderLocalX: -12.5 + p * 2.4,
      loaderLocalZ: 6.5,
      loaderYaw: -Math.PI * 0.5,
      boomLiftRad: -0.08 + p * 0.36,
      bucketTiltRad: 0.35 - p * 0.72,
      carryingLoad: p > 0.55,
      wheelSpinDelta: 0.45,
      buildingHeightRatio,
    };
  }
  if (u < 0.55) {
    const p = (u - 0.22) / 0.33;
    return {
      phase: 'haul_to_site',
      loaderLocalX: -10.1 + p * 10.1,
      loaderLocalZ: 6.5 - p * 3.8,
      loaderYaw: -Math.atan2(10.1, -3.8),
      boomLiftRad: 0.28,
      bucketTiltRad: -0.35,
      carryingLoad: true,
      wheelSpinDelta: 1.0,
      buildingHeightRatio,
    };
  }
  if (u < 0.75) {
    const p = (u - 0.55) / 0.2;
    return {
      phase: 'dump_lift',
      loaderLocalX: 0,
      loaderLocalZ: 2.7,
      loaderYaw: Math.PI,
      boomLiftRad: 0.28 + Math.sin(p * Math.PI) * 0.62,
      bucketTiltRad: -0.35 + Math.sin(p * Math.PI) * 0.92,
      carryingLoad: p < 0.48,
      wheelSpinDelta: 0.1,
      buildingHeightRatio,
    };
  }
  const p = (u - 0.75) / 0.25;
  return {
    phase: 'return_empty',
    loaderLocalX: -p * 12.5,
    loaderLocalZ: 2.7 + p * 3.8,
    loaderYaw: Math.atan2(12.5, 3.8),
    boomLiftRad: 0.12 - p * 0.16,
    bucketTiltRad: 0.25,
    carryingLoad: false,
    wheelSpinDelta: -0.9,
    buildingHeightRatio,
  };
}

/**
 * Resolves the player's actual active combat front & ambush destination so support drops,
 * paratroopers, drones, artillery, and mechanized reserves always arrive at the battleground
 * where the player is fighting rather than defaulting to a distant or unrelated city.
 */
export function resolveActiveBattlefrontTarget(params: {
  playerX: number;
  playerZ: number;
  designatedTarget?: { x: number; z: number } | null;
  tankTargetPoint?: { x: number; z: number } | null;
  enemyTanks?: ReadonlyArray<{ x: number; z: number }>;
  enemyMlrs?: ReadonlyArray<{ x: number; z: number }>;
  enemySoldiers?: ReadonlyArray<{ x: number; z: number }>;
  warNations?: ReadonlyArray<{ x: number; z: number }>;
  warEmbassies?: ReadonlyArray<{ x: number; z: number }>;
  revealedSecretSites?: ReadonlyArray<{ x: number; z: number }>;
  isisBlocks?: ReadonlyArray<{ x: number; z: number }>;
}): [number, number, number] {
  const {
    playerX,
    playerZ,
    designatedTarget = null,
    tankTargetPoint = null,
    enemyTanks = [],
    enemyMlrs = [],
    enemySoldiers = [],
    warNations = [],
    warEmbassies = [],
    revealedSecretSites = [],
    isisBlocks = [],
  } = params;

  if (designatedTarget) {
    return [designatedTarget.x, 0.04, designatedTarget.z];
  }

  const pickNearestToPlayer = <T extends { x: number; z: number }>(
    list: ReadonlyArray<T>,
    maxDist: number,
  ): T | null => {
    let best: T | null = null;
    let bestD = maxDist;
    for (const item of list) {
      const d = Math.hypot(item.x - playerX, item.z - playerZ);
      if (d <= bestD) {
        bestD = d;
        best = item;
      }
    }
    return best;
  };

  // Prioritize active threats in the player's immediate battle sector (within 360m)
  const localTank = pickNearestToPlayer(enemyTanks, 360);
  if (localTank) return [localTank.x, 0.04, localTank.z];

  const localMlrs = pickNearestToPlayer(enemyMlrs, 360);
  if (localMlrs) return [localMlrs.x, 0.04, localMlrs.z];

  const localSoldier = pickNearestToPlayer(enemySoldiers, 320);
  if (localSoldier) return [localSoldier.x, 0.04, localSoldier.z];

  const localWarNation = pickNearestToPlayer(warNations, 380);
  if (localWarNation) return [localWarNation.x, 0.04, localWarNation.z];

  const localSecret = pickNearestToPlayer(revealedSecretSites, 340);
  if (localSecret) return [localSecret.x, 0.04, localSecret.z];

  const localIsis = pickNearestToPlayer(isisBlocks, 320);
  if (localIsis) return [localIsis.x, 0.04, localIsis.z];

  const localWarEmbassy = pickNearestToPlayer(warEmbassies, 300);
  if (localWarEmbassy) return [localWarEmbassy.x, 0.04, localWarEmbassy.z];

  // If the player is away from HQ/Mega-Base fighting in an outer sector/nation, drop support directly at player's front!
  const insideBase =
    playerX >= FORTIFIED_TRAINING_BASE.minX - 18 &&
    playerX <= FORTIFIED_TRAINING_BASE.maxX + 18 &&
    playerZ >= FORTIFIED_TRAINING_BASE.minZ - 18 &&
    playerZ <= FORTIFIED_TRAINING_BASE.maxZ + 18;
  const distFromHq = Math.hypot(playerX, playerZ - 24);
  if (!insideBase && distFromHq > 140) {
    return [playerX, 0.04, playerZ - 18];
  }

  if (tankTargetPoint) {
    return [tankTargetPoint.x, 0.04, tankTargetPoint.z];
  }

  const anyWarNation = pickNearestToPlayer(warNations, Infinity);
  if (anyWarNation) return [anyWarNation.x, 0.04, anyWarNation.z];

  const anyWarEmbassy = pickNearestToPlayer(warEmbassies, Infinity);
  if (anyWarEmbassy) return [anyWarEmbassy.x, 0.04, anyWarEmbassy.z];

  const anyEnemyTank = pickNearestToPlayer(enemyTanks, Infinity);
  if (anyEnemyTank) return [anyEnemyTank.x, 0.04, anyEnemyTank.z];

  const anyEnemySoldier = pickNearestToPlayer(enemySoldiers, Infinity);
  if (anyEnemySoldier) return [anyEnemySoldier.x, 0.04, anyEnemySoldier.z];

  return [0, 0.04, -46];
}

/**
 * Determines whether reserve deployment is headed to a remote combat zone (> 140m away)
 * and guarantees enough armored troop-carrier Humvees so infantry ride in vehicles
 * instead of trekking long distances across the map on foot.
 */
export function resolveRemoteMechanizedConvoyPlan(params: {
  originX: number;
  originZ: number;
  targetX: number;
  targetZ: number;
  soldierCount: number;
  requestedHumvees: number;
}): {
  isRemoteBattle: boolean;
  distance: number;
  carrierHumveesTotal: number;
  soldiersPerCarrier: number;
  mountedSoldiers: number;
} {
  const distance = Math.hypot(params.targetX - params.originX, params.targetZ - params.originZ);
  const isRemoteBattle = distance >= 140;
  const safeSoldiers = Math.max(0, Math.round(params.soldierCount));
  const safeHumvees = Math.max(0, Math.round(params.requestedHumvees));

  if (!isRemoteBattle || safeSoldiers === 0) {
    const cap = 4;
    const mounted = Math.min(safeSoldiers, safeHumvees * cap);
    return {
      isRemoteBattle,
      distance,
      carrierHumveesTotal: safeHumvees,
      soldiersPerCarrier: cap,
      mountedSoldiers: mounted,
    };
  }

  const soldiersPerCarrier = 8;
  const minForSquads = Math.ceil(safeSoldiers / soldiersPerCarrier);
  const carrierHumveesTotal = Math.min(8, Math.max(safeHumvees, minForSquads));
  return {
    isRemoteBattle: true,
    distance,
    carrierHumveesTotal,
    soldiersPerCarrier: Math.max(soldiersPerCarrier, Math.ceil(safeSoldiers / carrierHumveesTotal)),
    mountedSoldiers: safeSoldiers,
  };
}

/**
 * Computes tactical vehicle dismount threshold and post-dismount ambush/cover berth
 * so dismounted infantry walk in organized formation directly into cover (مكامن) near the fight.
 */
export function resolveReserveVehicleDismountPose(params: {
  vehicleX: number;
  vehicleZ: number;
  targetX: number;
  targetZ: number;
  unitIndex: number;
  totalSquad?: number;
}): {
  shouldDismount: boolean;
  dismountX: number;
  dismountZ: number;
  ambushX: number;
  ambushZ: number;
  takeCover: boolean;
} {
  const dx = params.targetX - params.vehicleX;
  const dz = params.targetZ - params.vehicleZ;
  const dist = Math.hypot(dx, dz) || 1;
  const shouldDismount = dist <= 68;

  const fwdX = dx / dist;
  const fwdZ = dz / dist;
  const rightX = -fwdZ;
  const rightZ = fwdX;

  const lane = (params.unitIndex % 4) - 1.5;
  const rank = Math.floor(params.unitIndex / 4);
  const dismountX = params.vehicleX + rightX * (lane * 2.4) - fwdX * (2.5 + (rank % 3) * 1.8);
  const dismountZ = params.vehicleZ + rightZ * (lane * 2.4) - fwdZ * (2.5 + (rank % 3) * 1.8);

  // Look for actual cover barriers near the dismount/engagement perimeter
  const barrier = findNearestCoverBarrier(
    params.targetX - fwdX * 42,
    params.targetZ - fwdZ * 42,
    85,
  );
  if (barrier) {
    const bdx = params.targetX - barrier.x;
    const bdz = params.targetZ - barrier.z;
    const blen = Math.hypot(bdx, bdz) || 1;
    const bxFwd = bdx / blen;
    const bzFwd = bdz / blen;
    const bxRight = -bzFwd;
    const bzRight = bxFwd;
    const sideOffset = ((params.unitIndex % 5) - 2) * 1.7;
    const rowBack = 2.0 + Math.floor((params.unitIndex % 15) / 5) * 1.8;
    return {
      shouldDismount,
      dismountX,
      dismountZ,
      ambushX: barrier.x - bxFwd * rowBack + bxRight * sideOffset,
      ambushZ: barrier.z - bzFwd * rowBack + bzRight * sideOffset,
      takeCover: true,
    };
  }

  // Natural tactical ambush berm arc ~36-50m from target facing enemy axis
  const lateralSpread = ((params.unitIndex % 7) - 3) * 4.5;
  const standoff = 38 + Math.floor((params.unitIndex % 21) / 7) * 5.2;
  return {
    shouldDismount,
    dismountX,
    dismountZ,
    ambushX: params.targetX - fwdX * standoff + rightX * lateralSpread,
    ambushZ: params.targetZ - fwdZ * standoff + rightZ * lateralSpread,
    takeCover: true,
  };
}

/**
 * Assigns each Commander-led allied tank a distinct tactical ambush/hull-down cover slot (مكمن)
 * anchored to nearby protective barriers or staggered flanking hull-down berms facing the threat.
 */
export function resolveTankCommanderAmbushSlot(params: {
  tankIndex: number;
  totalTanks: number;
  tankX: number;
  tankZ: number;
  objectiveX: number;
  objectiveZ: number;
}): {
  x: number;
  z: number;
  hullYaw: number;
  inBarrierCover: boolean;
} {
  const { tankIndex, totalTanks, tankX, tankZ, objectiveX, objectiveZ } = params;
  const dx = objectiveX - tankX;
  const dz = objectiveZ - tankZ;
  const dist = Math.hypot(dx, dz) || 1;
  const fwdX = dx / dist;
  const fwdZ = dz / dist;

  // Check if tactical barriers lie on the friendly approach hemisphere within 180m of the objective
  const nearbyBarriers: Array<{ x: number; z: number; distObj: number }> = [];
  for (const cb of COVER_BARRIER_SPECS) {
    const odx = cb.x - objectiveX;
    const odz = cb.z - objectiveZ;
    const distObj = Math.hypot(odx, odz);
    if (distObj >= 48 && distObj <= 175) {
      // Friendly side dot check
      const dot = (-odx * fwdX + -odz * fwdZ) / (distObj || 1);
      if (dot > -0.15) {
        nearbyBarriers.push({ x: cb.x, z: cb.z, distObj });
      }
    }
  }
  nearbyBarriers.sort((a, b) => a.distObj - b.distObj);

  if (nearbyBarriers.length >= 2) {
    const chosen = nearbyBarriers[tankIndex % nearbyBarriers.length];
    const stackRank = Math.floor(tankIndex / nearbyBarriers.length);
    const toObjX = objectiveX - chosen.x;
    const toObjZ = objectiveZ - chosen.z;
    const toLen = Math.hypot(toObjX, toObjZ) || 1;
    const nx = toObjX / toLen;
    const nz = toObjZ / toLen;
    const rx = -nz;
    const rz = nx;
    const lateral = stackRank === 0 ? 0 : (tankIndex % 2 === 0 ? -1 : 1) * 14 * stackRank;
    const setback = 6.5 + stackRank * 11;
    return {
      x: chosen.x - nx * setback + rx * lateral,
      z: chosen.z - nz * setback + rz * lateral,
      hullYaw: Math.atan2(-nx, -nz) + (tankIndex % 2 === 0 ? 0.28 : -0.28),
      inBarrierCover: true,
    };
  }

  // Otherwise arrange tanks in a staggered flank hull-down ambush arc 72-104m from objective
  const safeTotal = Math.max(1, totalTanks);
  const centered = tankIndex - (safeTotal - 1) * 0.5;
  const arcAngle = centered * 0.34;
  const baseApproachAngle = Math.atan2(-fwdX, -fwdZ);
  const slotAngle = baseApproachAngle + arcAngle;
  const rank = Math.floor(tankIndex / 4);
  const radius = 78 + (tankIndex % 2) * 14 + rank * 18;
  const slotX = objectiveX + Math.sin(slotAngle) * radius;
  const slotZ = objectiveZ + Math.cos(slotAngle) * radius;
  const aimDx = objectiveX - slotX;
  const aimDz = objectiveZ - slotZ;
  return {
    x: slotX,
    z: slotZ,
    hullYaw: Math.atan2(-aimDx, -aimDz) + (tankIndex % 2 === 0 ? 0.3 : -0.3),
    inBarrierCover: false,
  };
}
// =============================================================================
// 7. 1,000,000-Scale Strategic Forces, Unrestricted Coordinate Deployment,
//    Tactical Dispersal/Prone Cover, Squad Briefing, 6-Man Special Intel &
//    Pocket Stealth Drones, and Superpower Salvo Planning
// =============================================================================

/**
 * Supports up to 1,000,000-troop strategic reserve manpower pools for major powers
 * while strictly capping live active instanced meshes to maintain 60 FPS.
 */
export function computeLegionReplenishPlan(params: {
  manpowerRemaining: number;
  activeAlive: number;
  maxActivePool: number;
  batchSize?: number;
}): {
  spawnCount: number;
  nextManpowerRemaining: number;
} {
  const safePool = Math.max(0, Math.floor(params.manpowerRemaining));
  const freeSlots = Math.max(0, Math.floor(params.maxActivePool - params.activeAlive));
  const batch = Math.max(1, Math.floor(params.batchSize ?? 24));
  const spawnCount = Math.min(safePool, freeSlots, batch);
  return {
    spawnCount,
    nextManpowerRemaining: safePool - spawnCount,
  };
}

/**
 * Unrestricted free-coordinate deployment: resolves ANY player-selected ground/crosshair
 * coordinate across the map (clamped cleanly to playable dry terrain, never snapped back
 * to fixed cities or static presets).
 */
export function resolveFreeDeploymentTarget(
  x: number,
  z: number,
): { x: number; y: number; z: number; clampedToCoast: boolean } {
  const safeX = Number.isFinite(x) ? x : 0;
  const safeZ = Number.isFinite(z) ? z : -40;
  const dryMaxX = 114; // Keeps ground units on dry land west of the Eastern Ocean (x >= 120)
  const clampedX = Math.max(WORLD_PLAYABLE_BOUNDS.minX + 12, Math.min(dryMaxX, safeX));
  const clampedZ = Math.max(WORLD_PLAYABLE_BOUNDS.minZ + 12, Math.min(WORLD_PLAYABLE_BOUNDS.maxZ - 12, safeZ));
  return {
    x: Number(clampedX.toFixed(2)),
    y: 0.04,
    z: Number(clampedZ.toFixed(2)),
    clampedToCoast: safeX > dryMaxX,
  };
}

/**
 * Computes staggered fan dispersal, cover-barrier anchoring, and prone posture
 * (انبطاح وتفرق في المكامن) for deployed infantry under fire or holding sector cover.
 */
export function computeTacticalDispersalAndProne(params: {
  unitIndex: number;
  targetX: number;
  targetZ: number;
  threatX: number;
  threatZ: number;
  distToSlot: number;
  underFire: boolean;
  elapsedTime: number;
}): {
  coverX: number;
  coverZ: number;
  shouldGoProne: boolean;
  isPeeking: boolean;
} {
  const { unitIndex, targetX, targetZ, threatX, threatZ, distToSlot, underFire, elapsedTime } = params;
  const dx = threatX - targetX;
  const dz = threatZ - targetZ;
  const len = Math.hypot(dx, dz) || 1;
  const fwdX = dx / len;
  const fwdZ = dz / len;
  const rightX = -fwdZ;
  const rightZ = fwdX;

  const barrier = findNearestCoverBarrier(targetX, targetZ, 38);
  let coverX: number;
  let coverZ: number;
  if (barrier) {
    const lane = ((unitIndex % 5) - 2) * 1.9;
    const rank = Math.floor((unitIndex % 15) / 5);
    coverX = barrier.x - fwdX * (2.2 + rank * 2.1) + rightX * lane;
    coverZ = barrier.z - fwdZ * (2.2 + rank * 2.1) + rightZ * lane;
  } else {
    const fanAngle = (((unitIndex % 9) - 4) * 0.24);
    const cosA = Math.cos(fanAngle);
    const sinA = Math.sin(fanAngle);
    const rx = fwdX * cosA - fwdZ * sinA;
    const rz = fwdX * sinA + fwdZ * cosA;
    const depth = 6 + (unitIndex % 4) * 4.6;
    const lateral = ((unitIndex % 7) - 3) * 3.8;
    coverX = targetX - rx * depth + rightX * lateral;
    coverZ = targetZ - rz * depth + rightZ * lateral;
  }

  const settledInCover = distToSlot <= 4.5;
  const cycle = ((elapsedTime + unitIndex * 0.73) % 4.6) / 4.6;
  const isPeeking = underFire ? cycle > 0.74 : cycle > 0.58;
  const shouldGoProne = (settledInCover || underFire) && !isPeeking;
  return { coverX, coverZ, shouldGoProne, isPeeking };
}

/**
 * Generates coordinated multi-battalion briefing assignments from Squad Leader meeting.
 */
export function assignSquadBriefingMissions(params: {
  missions: Record<ReserveBattalionId, SquadMissionTarget>;
  objectiveX: number;
  objectiveZ: number;
}): SquadBriefingAssignment[] {
  const { missions, objectiveX, objectiveZ } = params;
  return RESERVE_BATTALIONS.map((battalionId) => {
    const mission = missions[battalionId] ?? 'frontline';
    let offsetX = 0;
    let offsetZ = 0;
    if (mission === 'flank_left') offsetX = -46;
    else if (mission === 'flank_right') offsetX = 46;
    else if (mission === 'overwatch') offsetZ = 48;
    else if (mission === 'special_recon') {
      offsetX = -28;
      offsetZ = -18;
    }
    const target = resolveFreeDeploymentTarget(objectiveX + offsetX, objectiveZ + offsetZ);
    return {
      battalionId,
      mission,
      targetX: target.x,
      targetZ: target.z,
    };
  });
}

/**
 * Miniature stealth pocket drone ultra-low RCS (<= 0.03) so enemy radars cannot reliably lock them.
 */
export function computePocketDroneRadarRcs(): number {
  return 0.024;
}

export function computePocketDroneOrbitPose(params: {
  droneIndex: number;
  totalDrones: number;
  centerX: number;
  centerZ: number;
  elapsedTime: number;
}): { x: number; y: number; z: number; yaw: number } {
  const { droneIndex, totalDrones, centerX, centerZ, elapsedTime } = params;
  const safeTotal = Math.max(1, totalDrones);
  const phase = (droneIndex / safeTotal) * Math.PI * 2 + elapsedTime * 1.35;
  const radius = 14 + (droneIndex % 3) * 6;
  const x = centerX + Math.cos(phase) * radius;
  const z = centerZ + Math.sin(phase) * radius;
  const y = 7.5 + Math.sin(elapsedTime * 2.2 + droneIndex) * 1.4;
  return { x, y, z, yaw: -phase };
}

export interface PlannedEnemyMissileSalvoItem {
  kind: EnemyMissileKind;
  targetX: number;
  targetY: number;
  targetZ: number;
  speedMult: number;
  damageMult: number;
}

/**
 * Commander-planned enemy missile salvo: selects realistic ordnance matched to nation tier
 * (conventional vs superpower deterrence) and locks strictly onto verified player targets.
 */
export function planEnemyCommanderSalvo(params: {
  tier: 'luxury_modern' | 'historic_imperial' | 'superpower';
  militaryPower: number;
  samBatteries?: ReadonlyArray<{ x: number; z: number }>;
  playerArmor?: ReadonlyArray<{ x: number; z: number }>;
  carrierDeckPos?: { x: number; z: number } | null;
  hqPos: { x: number; z: number };
  basePos: { x: number; z: number };
  waveIndex: number;
}): PlannedEnemyMissileSalvoItem[] {
  const {
    tier,
    militaryPower,
    samBatteries = [],
    playerArmor = [],
    carrierDeckPos = null,
    hqPos,
    basePos,
    waveIndex,
  } = params;
  const items: PlannedEnemyMissileSalvoItem[] = [];
  const isSuperpower = tier === 'superpower' || militaryPower >= 2.2;

  // 1. Anti-Radiation SEAD (HARM) against active player SAM pads
  if (samBatteries.length > 0) {
    const sam = samBatteries[waveIndex % samBatteries.length];
    items.push({
      kind: 'sead_harm',
      targetX: sam.x,
      targetY: 2.0,
      targetZ: sam.z,
      speedMult: 1.35,
      damageMult: 1.1,
    });
  }

  // 2. Precision armor/column or base strike
  if (playerArmor.length > 0) {
    const tank = playerArmor[waveIndex % playerArmor.length];
    items.push({
      kind: isSuperpower ? 'hypersonic' : 'ballistic_tactical',
      targetX: tank.x,
      targetY: 1.2,
      targetZ: tank.z,
      speedMult: isSuperpower ? 1.85 : 1.15,
      damageMult: isSuperpower ? 1.45 : 1.0,
    });
  } else {
    items.push({
      kind: 'cruise_terrain',
      targetX: hqPos.x,
      targetY: 2.4,
      targetZ: hqPos.z,
      speedMult: 1.1,
      damageMult: 1.05,
    });
  }

  // 3. Superpower exclusive strategic deterrence arsenals (USA, Russia, China, North Korea)
  if (isSuperpower) {
    if (carrierDeckPos && waveIndex % 2 === 0) {
      items.push({
        kind: 'carrier_killer',
        targetX: carrierDeckPos.x,
        targetY: 8.5,
        targetZ: carrierDeckPos.z,
        speedMult: 1.9,
        damageMult: 1.6,
      });
    }
    const strategicKind: EnemyMissileKind =
      waveIndex % 4 === 0
        ? 'orbital_strike'
        : waveIndex % 4 === 1
        ? 'emp_asat'
        : waveIndex % 4 === 2
        ? 'thermobaric'
        : 'bunker_buster';
    items.push({
      kind: strategicKind,
      targetX: basePos.x,
      targetY: 1.8,
      targetZ: basePos.z,
      speedMult: strategicKind === 'orbital_strike' ? 2.1 : 1.55,
      damageMult: 1.65,
    });
    // Decoy swarm accompaniment to saturate air defense
    items.push({
      kind: 'decoy_swarm',
      targetX: hqPos.x + ((waveIndex % 2 === 0 ? -1 : 1) * 18),
      targetY: 2.5,
      targetZ: hqPos.z - 12,
      speedMult: 1.25,
      damageMult: 0.35,
    });
  }

  return items;
}

// =============================================================================
// 11. Realistic Staged Tactical Warfare, Finite Logistics & Phased Doctrine
// =============================================================================

export interface StagedEchelonWave {
  stageIndex: number;
  delaySec: number;
  role: 'recon' | 'frontline_defense' | 'artillery_hq_guard' | 'reserve_convoy' | 'airlift_heli';
  deliveryMode: ReinforcementDeliveryMode;
  soldierCount: number;
  tankCount: number;
  spawnMlrs: boolean;
}

/**
 * Builds an organized, staged military deployment schedule upon war declaration
 * (recon scouts -> frontline trench/cover -> artillery/HQ guard -> armored convoy -> airlift/helicopter drop)
 * instead of popping all troops out at once.
 */
export function buildNationEchelonDeploymentQueue(spec: NationSpec): StagedEchelonWave[] {
  const garrison = computeNationGarrisonSpec(spec.militaryPower);
  const isSuper = spec.tier === 'superpower';
  const totalT = garrison.tankCount;
  const wave1Tanks = Math.min(2, totalT);
  const wave2Tanks = Math.min(2, Math.max(0, totalT - wave1Tanks));
  const convoyTanks = Math.min(4, Math.max(0, totalT - wave1Tanks - wave2Tanks));

  return [
    {
      stageIndex: 0,
      delaySec: 0.35,
      role: 'recon',
      deliveryMode: 'staged_garrison',
      soldierCount: isSuper ? 10 : 8,
      tankCount: 0,
      spawnMlrs: false,
    },
    {
      stageIndex: 1,
      delaySec: 4.5,
      role: 'frontline_defense',
      deliveryMode: 'staged_garrison',
      soldierCount: isSuper ? 18 : 14,
      tankCount: wave1Tanks,
      spawnMlrs: false,
    },
    {
      stageIndex: 2,
      delaySec: 9.5,
      role: 'artillery_hq_guard',
      deliveryMode: 'staged_garrison',
      soldierCount: isSuper ? 16 : 12,
      tankCount: wave2Tanks,
      spawnMlrs: true,
    },
    {
      stageIndex: 3,
      delaySec: 15.5,
      role: 'reserve_convoy',
      deliveryMode: 'ground_convoy',
      soldierCount: isSuper ? 18 : 12,
      tankCount: convoyTanks,
      spawnMlrs: false,
    },
    {
      stageIndex: 4,
      delaySec: 22.0,
      role: 'airlift_heli',
      deliveryMode: 'helicopter_assault',
      soldierCount: isSuper ? 16 : 10,
      tankCount: 0,
      spawnMlrs: false,
    },
  ];
}

export function createInitialNationTacticalStates(): Record<NationId, NationTacticalStatus> {
  const out = {} as Record<NationId, NationTacticalStatus>;
  for (const spec of NATION_SPECS) {
    const garrison = computeNationGarrisonSpec(spec.militaryPower);
    const samAmmoMax = garrison.samBatteryCount * (spec.tier === 'superpower' ? 6 : 4);
    const mlrsAmmoMax = garrison.mlrsCount * 8;
    const ammoDepotMaxHp = Math.round(900 * spec.militaryPower);
    const mainHqMaxHp = Math.round(1450 * spec.militaryPower);
    out[spec.id] = {
      nationId: spec.id,
      battlePhase: 'peace',
      phaseElapsedSec: 0,
      mainHqPos: getNationMinistryOfDefensePos(spec),
      mainHqHp: mainHqMaxHp,
      mainHqMaxHp,
      mainHqDestroyed: false,
      reserveHqPos: getNationReserveHqPos(spec),
      reserveCommanderPos: getNationReserveCommanderPos(spec),
      reserveCommanderAlive: true,
      reservePoolRemaining: garrison.manpowerPool,
      ammoDepotPos: getNationAmmoDepotPos(spec),
      ammoDepotHp: ammoDepotMaxHp,
      ammoDepotMaxHp,
      ammoDepotDestroyed: false,
      supplyRouteIntact: true,
      samAmmoLoaded: samAmmoMax,
      samAmmoMax,
      mlrsAmmoLoaded: mlrsAmmoMax,
      mlrsAmmoMax,
      resupplyCooldownSec: 0,
      stagedWaveIndex: 0,
      reinforcementsEnRoute: 0,
    };
  }
  return out;
}

/**
 * Transitions a nation's active battle doctrine realistically through phases:
 * recon -> sead_strike -> artillery_prep -> combined_arms_advance -> regroup_retreat.
 */
export function advanceNationBattleDoctrine(params: {
  atWar: boolean;
  currentPhase: BattleDoctrinePhase;
  phaseElapsedSec: number;
  aliveSoldiersRatio: number;
  mainHqDestroyed: boolean;
  ammoDepotDestroyed: boolean;
  samAmmoLoaded: number;
  mlrsAmmoLoaded: number;
}): BattleDoctrinePhase {
  const {
    atWar,
    currentPhase,
    phaseElapsedSec,
    aliveSoldiersRatio,
    mainHqDestroyed,
    ammoDepotDestroyed,
    samAmmoLoaded,
    mlrsAmmoLoaded,
  } = params;
  if (!atWar) return 'peace';
  if (currentPhase === 'peace') return 'recon';

  // Organized fallback / regroup when suffering heavy casualties or severed logistics & fallen C2
  if (
    (aliveSoldiersRatio < 0.28 && (mainHqDestroyed || ammoDepotDestroyed)) ||
    (mainHqDestroyed && ammoDepotDestroyed && samAmmoLoaded <= 0 && mlrsAmmoLoaded <= 0)
  ) {
    return 'regroup_retreat';
  }

  if (currentPhase === 'recon' && phaseElapsedSec >= 8) {
    return samAmmoLoaded > 0 ? 'sead_strike' : mlrsAmmoLoaded > 0 ? 'artillery_prep' : 'combined_arms_advance';
  }
  if (currentPhase === 'sead_strike' && (phaseElapsedSec >= 10 || samAmmoLoaded <= 0)) {
    return mlrsAmmoLoaded > 0 ? 'artillery_prep' : 'combined_arms_advance';
  }
  if (currentPhase === 'artillery_prep' && (phaseElapsedSec >= 12 || mlrsAmmoLoaded <= 0)) {
    return 'combined_arms_advance';
  }
  if (currentPhase === 'regroup_retreat' && aliveSoldiersRatio >= 0.55 && !ammoDepotDestroyed) {
    return 'combined_arms_advance';
  }
  return currentPhase;
}

/**
 * Finite launcher magazine consumption: stops completely once magazine hits 0 until physically resupplied.
 */
export function consumeLauncherAmmo(
  loaded: number,
  requested: number,
): { firedCount: number; remaining: number; needsResupply: boolean } {
  const safeLoaded = Math.max(0, Math.floor(loaded));
  const safeReq = Math.max(0, Math.floor(requested));
  const firedCount = Math.min(safeLoaded, safeReq);
  const remaining = safeLoaded - firedCount;
  return {
    firedCount,
    remaining,
    needsResupply: remaining <= 0,
  };
}

/**
 * Resupply is only physically possible if the nation's Munitions Depot, Supply Corridor, and Reserve Commander exist.
 */
export function canNationResupplyBatteries(state: NationTacticalStatus): boolean {
  return !state.ammoDepotDestroyed && state.supplyRouteIntact && state.reserveCommanderAlive;
}

export function planGradualNationReinforcement(params: {
  state: NationTacticalStatus;
  aliveNationSoldiers: number;
  targetGarrisonCap: number;
  totalEnemyCapRemaining: number;
}): {
  shouldDispatch: boolean;
  deliveryMode: ReinforcementDeliveryMode;
  soldierCount: number;
  tankCount: number;
} {
  const { state, aliveNationSoldiers, targetGarrisonCap, totalEnemyCapRemaining } = params;
  if (
    state.battlePhase === 'peace' ||
    state.reservePoolRemaining <= 0 ||
    !state.reserveCommanderAlive ||
    totalEnemyCapRemaining <= 0 ||
    state.reinforcementsEnRoute >= 2
  ) {
    return { shouldDispatch: false, deliveryMode: 'ground_convoy', soldierCount: 0, tankCount: 0 };
  }
  // Only dispatch reinforcements when frontline attrition drops active strength below 68% of sector quota
  const threshold = Math.max(8, Math.floor(targetGarrisonCap * 0.68));
  if (aliveNationSoldiers >= threshold) {
    return { shouldDispatch: false, deliveryMode: 'ground_convoy', soldierCount: 0, tankCount: 0 };
  }

  const batchSize = Math.min(totalEnemyCapRemaining, state.reservePoolRemaining, 10);
  if (batchSize <= 0) {
    return { shouldDispatch: false, deliveryMode: 'ground_convoy', soldierCount: 0, tankCount: 0 };
  }

  let deliveryMode: ReinforcementDeliveryMode = 'ground_convoy';
  if (!state.supplyRouteIntact) {
    // When land bridge/corridor is severed, nation relies strictly on airlift / helicopter insertion!
    deliveryMode = state.stagedWaveIndex % 2 === 0 ? 'airlift_paradrop' : 'helicopter_assault';
  } else {
    const rot = state.stagedWaveIndex % 3;
    deliveryMode = rot === 0 ? 'ground_convoy' : rot === 1 ? 'helicopter_assault' : 'airlift_paradrop';
  }
  const tankCount = deliveryMode === 'ground_convoy' && !state.ammoDepotDestroyed ? 1 : 0;
  return {
    shouldDispatch: true,
    deliveryMode,
    soldierCount: batchSize,
    tankCount,
  };
}

/**
 * Doctrine-guided missile targeting: verifies high-value objectives per battle phase
 * (never fires blind random salvos).
 */
export function selectDoctrineMissileTarget(params: {
  battlePhase: BattleDoctrinePhase;
  tier: 'luxury_modern' | 'historic_imperial' | 'superpower';
  militaryPower: number;
  samBatteries?: ReadonlyArray<{ x: number; z: number }>;
  playerArmor?: ReadonlyArray<{ x: number; z: number }>;
  carrierDeckPos?: { x: number; z: number } | null;
  hqPos: { x: number; z: number };
  basePos: { x: number; z: number };
  waveIndex: number;
}): PlannedEnemyMissileSalvoItem[] {
  const { battlePhase, tier, militaryPower, samBatteries = [], playerArmor = [], carrierDeckPos = null, hqPos, basePos, waveIndex } = params;
  if (battlePhase === 'peace' || battlePhase === 'recon') {
    return []; // Recon phase gathers intel before expending scarce missiles
  }
  const fullSalvo = planEnemyCommanderSalvo({
    tier,
    militaryPower,
    samBatteries,
    playerArmor,
    carrierDeckPos,
    hqPos,
    basePos,
    waveIndex,
  });
  if (battlePhase === 'sead_strike') {
    const sead = fullSalvo.filter((item) => item.kind === 'sead_harm' || item.kind === 'emp_asat' || item.kind === 'decoy_swarm');
    return sead.length > 0 ? sead : fullSalvo.slice(0, 1);
  }
  if (battlePhase === 'artillery_prep') {
    return fullSalvo.slice(0, tier === 'superpower' ? 3 : 2);
  }
  if (battlePhase === 'regroup_retreat') {
    return fullSalvo.slice(0, 1); // Conservative defensive covering fire only
  }
  return fullSalvo;
}

// =============================================================================
// 12. Gradual 4-Axis Air Defense Deployment, Stabilizers, Anti-Waste Role
//     Coordination & 3-Expert Logistics Resupply
// =============================================================================

export interface CardinalBatteryDeploymentPlan {
  batteryIndex: number;
  sectorAxis: Exclude<AirDefenseAxis, 'all'>;
  deployDelaySec: number;
  waypoints: ReadonlyArray<{ x: number; z: number }>;
  destX: number;
  destZ: number;
  facingYaw: number;
  truckOffset: { x: number; z: number };
  expertOffsets: ReadonlyArray<{ x: number; z: number }>;
}

const CARDINAL_SECTOR_DESTINATIONS: Record<
  Exclude<AirDefenseAxis, 'all'>,
  ReadonlyArray<{ waypoints: Array<{ x: number; z: number }>; dest: [number, number]; yaw: number }>
> = {
  north: [
    { waypoints: [{ x: -250, z: 220 }, { x: -245, z: -180 }], dest: [-242, -372], yaw: 0 },
    { waypoints: [{ x: -120, z: 220 }, { x: -75, z: -180 }], dest: [-68, -378], yaw: 0 },
    { waypoints: [{ x: 45, z: 220 }, { x: 45, z: -180 }], dest: [52, -374], yaw: 0 },
    { waypoints: [{ x: -325, z: 240 }, { x: -345, z: -160 }], dest: [-340, -342], yaw: 0.14 },
    { waypoints: [{ x: -165, z: 240 }, { x: -155, z: -150 }], dest: [-152, -338], yaw: 0 },
    { waypoints: [{ x: 95, z: 220 }, { x: 95, z: -150 }], dest: [98, -336], yaw: -0.14 },
  ],
  east: [
    { waypoints: [{ x: 60, z: 340 }, { x: 112, z: 120 }], dest: [118, -80], yaw: -Math.PI / 2 },
    { waypoints: [{ x: 65, z: 340 }, { x: 114, z: 180 }], dest: [118, 84], yaw: -Math.PI / 2 },
    { waypoints: [{ x: 60, z: 420 }, { x: 110, z: 280 }], dest: [114, 240], yaw: -Math.PI / 2 },
    { waypoints: [{ x: 60, z: 360 }, { x: 112, z: -120 }], dest: [116, -240], yaw: -Math.PI / 2 },
    { waypoints: [{ x: 55, z: 540 }], dest: [92, 540], yaw: -Math.PI / 2 },
    { waypoints: [{ x: 55, z: 620 }], dest: [92, 640], yaw: -Math.PI / 2 },
  ],
  west: [
    { waypoints: [{ x: -360, z: 320 }, { x: -395, z: 80 }], dest: [-400, -160], yaw: Math.PI / 2 },
    { waypoints: [{ x: -360, z: 360 }, { x: -398, z: 180 }], dest: [-402, 42], yaw: Math.PI / 2 },
    { waypoints: [{ x: -355, z: 420 }, { x: -395, z: 280 }], dest: [-400, 220], yaw: Math.PI / 2 },
    { waypoints: [{ x: -365, z: 320 }, { x: -396, z: -220 }], dest: [-396, -320], yaw: Math.PI / 2 },
    { waypoints: [{ x: -395, z: 560 }], dest: [-468, 560], yaw: Math.PI / 2 },
    { waypoints: [{ x: -395, z: 650 }], dest: [-468, 665], yaw: Math.PI / 2 },
  ],
  south: [
    { waypoints: [{ x: -275, z: 640 }], dest: [-285, 845], yaw: Math.PI },
    { waypoints: [{ x: -135, z: 640 }], dest: [-135, 848], yaw: Math.PI },
    { waypoints: [{ x: -395, z: 660 }], dest: [-395, 842], yaw: Math.PI },
    { waypoints: [{ x: -20, z: 660 }], dest: [-18, 844], yaw: Math.PI },
    { waypoints: [{ x: -340, z: 720 }], dest: [-342, 912], yaw: Math.PI },
    { waypoints: [{ x: -75, z: 720 }], dest: [-76, 912], yaw: Math.PI },
  ],
};

/**
 * Computes organized gradual cardinal deployment schedules (north / east / west / south / all)
 * with obstacle-validated firing sectors, road waypoints, and staging offsets for the
 * dedicated logistics ammo truck and 3 technical specialist engineers.
 */
export function planCardinalAirDefenseDeployments(
  axis: AirDefenseAxis,
  batteryCount: number,
): CardinalBatteryDeploymentPlan[] {
  const safeCount = Math.max(1, Math.min(12, Math.floor(batteryCount)));
  const spreadAxes: Array<Exclude<AirDefenseAxis, 'all'>> = ['north', 'east', 'west', 'south'];
  const plans: CardinalBatteryDeploymentPlan[] = [];
  const usedCounts: Record<Exclude<AirDefenseAxis, 'all'>, number> = {
    north: 0,
    east: 0,
    west: 0,
    south: 0,
  };

  for (let i = 0; i < safeCount; i++) {
    const sectorAxis = axis === 'all' ? spreadAxes[i % spreadAxes.length] : axis;
    const slotIdx = usedCounts[sectorAxis]++;
    const list = CARDINAL_SECTOR_DESTINATIONS[sectorAxis];
    const tpl = list[slotIdx % list.length];
    const spreadShift = Math.floor(slotIdx / list.length) * 18;
    const safeDest = resolveCircleObstacleCollision(
      tpl.dest[0] + (sectorAxis === 'north' || sectorAxis === 'south' ? spreadShift : 0),
      tpl.dest[1] + (sectorAxis === 'east' || sectorAxis === 'west' ? spreadShift : 0),
      4.4,
      WORLD_OBSTACLES,
    );
    const safeWaypoints = tpl.waypoints.map((wp) =>
      resolveCircleObstacleCollision(wp.x, wp.z, 4.2, WORLD_OBSTACLES),
    );
    plans.push({
      batteryIndex: i,
      sectorAxis,
      deployDelaySec: i * 1.45,
      waypoints: safeWaypoints,
      destX: safeDest.x,
      destZ: safeDest.z,
      facingYaw: tpl.yaw,
      truckOffset: { x: 5.4, z: 1.6 },
      expertOffsets: [
        { x: 3.3, z: -1.8 },
        { x: 3.6, z: 0.4 },
        { x: 3.3, z: 2.5 },
      ],
    });
  }
  return plans;
}

export interface BatteryAssignmentInput {
  id: string;
  isMlrs: boolean;
  deployed: boolean;
  stabilizerProgress: number;
  ammoLoaded: number;
  reloadActive: boolean;
  x: number;
  z: number;
}

export interface BatteryThreatInput {
  id: string;
  kind: 'air' | 'ground';
  x: number;
  y: number;
  z: number;
  priority: number;
}

/**
 * Coordinates multi-battery air-defense engagements without overlap or wasted salvos:
 * - Only deployed, stabilized (outriggers >= 0.95), non-reloading, ammo-holding units fire.
 * - Assigns at most 1 optimal battery per distinct threat (while other batteries stay on watch/reserve).
 */
export function assignAirDefenseBatteryRoles(params: {
  batteries: ReadonlyArray<BatteryAssignmentInput>;
  threats: ReadonlyArray<BatteryThreatInput>;
}): Record<string, string | null> {
  const { batteries, threats } = params;
  const assignments: Record<string, string | null> = {};
  for (const b of batteries) {
    assignments[b.id] = null;
  }
  if (threats.length === 0) return assignments;

  const claimedThreatIds = new Set<string>();
  const sortedThreats = [...threats].sort((a, b) => b.priority - a.priority);

  // First pass: assign each eligible battery to the highest-priority unclaimed matching threat
  for (const b of batteries) {
    if (!b.deployed || b.stabilizerProgress < 0.95 || b.reloadActive || b.ammoLoaded <= 0) {
      continue;
    }
    const desiredKind: 'air' | 'ground' = b.isMlrs ? 'ground' : 'air';
    let bestThreat: BatteryThreatInput | null = null;
    let bestScore = -Infinity;

    for (const t of sortedThreats) {
      if (claimedThreatIds.has(t.id)) continue;
      if (b.isMlrs && t.kind !== 'ground') continue;
      const dist = Math.hypot(t.x - b.x, t.z - b.z);
      const maxRange = b.isMlrs ? 3200 : 2800;
      if (dist > maxRange) continue;
      const matchBonus = t.kind === desiredKind ? 1000 : -400;
      const score = t.priority * 200 + matchBonus - dist * 0.25;
      if (score > bestScore) {
        bestScore = score;
        bestThreat = t;
      }
    }

    if (bestThreat) {
      assignments[b.id] = bestThreat.id;
      claimedThreatIds.add(bestThreat.id);
    }
  }
  return assignments;
}

export interface BatteryLogisticsState {
  ammoLoaded: number;
  maxAmmo: number;
  reloadActive: boolean;
  reloadProgress: number;
}

/**
 * Finite launcher magazine & 3-expert crane resupply cycle:
 * - Launcher halts firing at 0 ammo.
 * - Technical crew + ammo truck reload launcher back to maxAmmo ONLY if depot & supply route are intact.
 */
export function stepBatteryLogisticsReload(
  state: BatteryLogisticsState,
  dt: number,
  depotIntact: boolean,
  supplyRouteIntact: boolean,
  reloadDurationSec = 6.5,
): BatteryLogisticsState {
  const maxAmmo = Math.max(1, state.maxAmmo);
  let ammoLoaded = Math.max(0, Math.min(maxAmmo, state.ammoLoaded));
  let reloadActive = state.reloadActive;
  let reloadProgress = Math.max(0, Math.min(1, state.reloadProgress));

  if (ammoLoaded <= 0 && !reloadActive) {
    reloadActive = true;
    reloadProgress = 0;
  }

  if (reloadActive) {
    if (depotIntact && supplyRouteIntact && dt > 0) {
      reloadProgress = Math.min(1, reloadProgress + dt / Math.max(1, reloadDurationSec));
      if (reloadProgress >= 1) {
        ammoLoaded = maxAmmo;
        reloadActive = false;
        reloadProgress = 0;
      }
    }
  }

  return {
    ammoLoaded,
    maxAmmo,
    reloadActive,
    reloadProgress,
  };
}

// =============================================================================
// 13. Multi-Front Force Splitting, Nationwide Dispersion, Strategic Bridges,
//     Air-Defense Anti-Spam, & Nuclear Submarine Physics
// =============================================================================

export interface FrontObjectivePoint {
  id: string;
  x: number;
  z: number;
}

/**
 * Splits forces evenly across ALL active war fronts (when at war with 2+ nations simultaneously)
 * instead of concentrating everyone on the first war nation or abandoning Front 1 when Front 2 starts.
 */
export function resolveMultiFrontObjectiveForUnit(params: {
  unitIndex: number;
  activeFronts: ReadonlyArray<FrontObjectivePoint>;
  fallbackPos: { x: number; z: number };
}): FrontObjectivePoint {
  const { unitIndex, activeFronts, fallbackPos } = params;
  if (activeFronts.length === 0) {
    return { id: 'fallback', x: fallbackPos.x, z: fallbackPos.z };
  }
  const idx = ((Math.floor(unitIndex) % activeFronts.length) + activeFronts.length) % activeFronts.length;
  return activeFronts[idx];
}

export const IRAQ_NATIONWIDE_DISPERSION_SECTORS: ReadonlyArray<{
  id: string;
  nameAr: string;
  x: number;
  z: number;
}> = [
  { id: 'baghdad_north', nameAr: 'بغداد الشمالية', x: -30, z: -280 },
  { id: 'baghdad_center', nameAr: 'مركز بغداد', x: 18, z: -90 },
  { id: 'baghdad_east_quay', nameAr: 'الكورنيش الشرقي', x: 96, z: -40 },
  { id: 'baghdad_west_corridor', nameAr: 'الممر الغربي', x: -290, z: -180 },
  { id: 'airport_shield', nameAr: 'محيط المطار الدولي', x: -350, z: 32 },
  { id: 'south_urban', nameAr: 'بغداد الجنوبية', x: -45, z: 220 },
  { id: 'megabase_north', nameAr: 'بوابة القاعدة الشمالية', x: -205, z: 420 },
  { id: 'megabase_south', nameAr: 'احتياط القاعدة الجنوبي', x: -165, z: 790 },
];

/**
 * Distributes troops/armor geographically across 8 sectors of Iraq when deploying domestically
 * so forces cover the entire country rather than crowding into a single spot.
 */
export function computeNationwideDispersionTarget(params: {
  unitIndex: number;
  totalUnits: number;
}): { sectorId: string; x: number; z: number } {
  const idx = Math.max(0, Math.floor(params.unitIndex));
  const sector = IRAQ_NATIONWIDE_DISPERSION_SECTORS[idx % IRAQ_NATIONWIDE_DISPERSION_SECTORS.length];
  const slotInSector = Math.floor(idx / IRAQ_NATIONWIDE_DISPERSION_SECTORS.length);
  // Group soldiers into spaced 3-man fireteam guard posts distributed on an expanding golden spiral
  const teamIdx = Math.floor(slotInSector / 3);
  const memberInTeam = slotInSector % 3;
  const teamAngle = teamIdx * 2.3999632; // golden angle radians
  const teamRadius = 11.5 + Math.sqrt(teamIdx + 0.5) * 9.5;
  const postX = sector.x + Math.cos(teamAngle) * teamRadius;
  const postZ = sector.z + Math.sin(teamAngle) * teamRadius;
  const localAng = teamAngle + (memberInTeam - 1) * ((Math.PI * 2) / 3);
  const localDist = memberInTeam === 0 ? 0 : 4.2;
  let tx = postX + Math.cos(localAng) * localDist;
  let tz = postZ + Math.sin(localAng) * localDist;
  // Keep troops clear of Tigris riverbed strip (x=66..90) and Eastern sea coast (x>120)
  if (tx > 116) tx = 112 - (slotInSector % 5) * 4.2;
  if (tx >= 64 && tx <= 92 && tz >= -540 && tz <= 940) {
    tx = tx < 78 ? 58 : 97;
  }
  return {
    sectorId: sector.id,
    x: tx,
    z: tz,
  };
}

/**
 * Computes a fast pairwise separation nudge so soldiers never overlap or stack on the same spot.
 */
export function computeSoldierSeparationOffset(
  x: number,
  z: number,
  neighbors: ReadonlyArray<{ x: number; z: number }>,
  minSep = 2.6,
): { dx: number; dz: number } {
  let pushX = 0;
  let pushZ = 0;
  const minSepSq = minSep * minSep;
  for (let i = 0; i < neighbors.length; i++) {
    const n = neighbors[i];
    const ox = x - n.x;
    const oz = z - n.z;
    const dSq = ox * ox + oz * oz;
    if (dSq > 1e-6 && dSq < minSepSq) {
      const d = Math.sqrt(dSq);
      const strength = (minSep - d) / minSep;
      pushX += (ox / d) * strength;
      pushZ += (oz / d) * strength;
    }
  }
  const len = Math.hypot(pushX, pushZ);
  if (len > 1) {
    pushX /= len;
    pushZ /= len;
  }
  return { dx: pushX, dz: pushZ };
}

export const SUBMARINE_INTERIOR_ORIGIN = {
  x: 262,
  y: -135,
  z: -32,
  minLocalX: -2.2,
  maxLocalX: 2.2,
  minLocalZ: -18.5,
  maxLocalZ: 16.5,
} as const;

export function clampSubmarineInteriorWalk(
  localX: number,
  localZ: number,
): { x: number; z: number } {
  let x = Math.max(SUBMARINE_INTERIOR_ORIGIN.minLocalX, Math.min(SUBMARINE_INTERIOR_ORIGIN.maxLocalX, localX));
  let z = Math.max(SUBMARINE_INTERIOR_ORIGIN.minLocalZ, Math.min(SUBMARINE_INTERIOR_ORIGIN.maxLocalZ, localZ));
  // Avoid clipping through central Operations Chart Table (-1.0..1.0 x -8.0..-4.2)
  if (Math.abs(x) < 1.15 && z >= -8.1 && z <= -4.1) {
    if (x >= 0) x = 1.15;
    else x = -1.15;
  }
  return { x, z };
}

export function detectSubmarineInteriorStation(
  localX: number,
  localZ: number,
): 'helm' | 'intel' | 'slbm' | 'hatch' | null {
  if (Math.abs(localX) > 3.0) return null;
  if (localZ <= -11.5) return 'helm';
  if (localZ <= -1.5) return 'intel';
  if (localZ <= 9.0) return 'slbm';
  if (localZ <= 17.5) return 'hatch';
  return null;
}

export type LimitedStrikeActionKind =
  | 'recon_probe'
  | 'wall_hit'
  | 'bridge_hit'
  | 'outpost_hit'
  | 'slbm_limited'
  | 'depot_hit'
  | 'ministry_hit'
  | 'palace_hit'
  | 'total_war';

export function computeLimitedStrikeEscalationDelta(kind: LimitedStrikeActionKind): number {
  switch (kind) {
    case 'recon_probe':
      return 18;
    case 'wall_hit':
      return 26;
    case 'bridge_hit':
      return 34;
    case 'outpost_hit':
      return 38;
    case 'slbm_limited':
      return 42;
    case 'depot_hit':
      return 45;
    case 'ministry_hit':
      return 52;
    case 'palace_hit':
      return 60;
    case 'total_war':
      return 100;
  }
}

/**
 * Strict anti-spam air defense guard:
 * Never fire more than maxPerThreat (default 2) active interceptors at the same airborne threat,
 * and never fire unless deployed, halted, stabilized (>= 0.95), and loaded with ammo.
 */
export function countInFlightInterceptorsForThreat(
  activeInterceptors: ReadonlyArray<{ active: boolean; fromEnemy: boolean; isAirDefenseSam?: boolean; targetEnemyId: number | null }>,
  threatEntityId: number | null | undefined,
): number {
  if (threatEntityId === null || threatEntityId === undefined) return 0;
  let count = 0;
  for (const p of activeInterceptors) {
    if (p.active && !p.fromEnemy && p.isAirDefenseSam && p.targetEnemyId === threatEntityId) {
      count++;
    }
  }
  return count;
}

export function shouldBatteryLaunchInterceptor(params: {
  deployed: boolean;
  moving: boolean;
  stabilizerProgress: number;
  ammoLoaded: number;
  reloadActive: boolean;
  inFlightOnThreat: number;
  maxPerThreat?: number;
}): boolean {
  const {
    deployed,
    moving,
    stabilizerProgress,
    ammoLoaded,
    reloadActive,
    inFlightOnThreat,
    maxPerThreat = 2,
  } = params;
  return (
    deployed &&
    !moving &&
    stabilizerProgress >= 0.95 &&
    !reloadActive &&
    ammoLoaded > 0 &&
    inFlightOnThreat < maxPerThreat
  );
}

export const NATION_BRIDGE_SPECS: ReadonlyArray<NationBridgeSpec> = [
  { id: 'bridge_iq_tigris_north', nationId: 'iraq', nameAr: 'جسر دجلة الشمالي المعلق', kind: 'suspension', x: 78, z: -210, length: 46, width: 12, yaw: 0, maxHp: 460 },
  { id: 'bridge_iq_tigris_south', nationId: 'iraq', nameAr: 'جسر الجمهورية الخرساني', kind: 'concrete_arch', x: 78, z: 128, length: 44, width: 12, yaw: 0, maxHp: 440 },
  { id: 'bridge_ir_river', nationId: 'ir', nameAr: 'جسر إيران الاستراتيجي', kind: 'suspension', x: 0, z: -920, length: 48, width: 12, yaw: Math.PI / 2, maxHp: 520 },
  { id: 'bridge_sy_river', nationId: 'sy', nameAr: 'جسر سوريا المعلق', kind: 'concrete_arch', x: -800, z: -920, length: 46, width: 12, yaw: Math.PI / 2, maxHp: 460 },
  { id: 'bridge_il_river', nationId: 'il', nameAr: 'جسر إسرائيل الساحلي', kind: 'suspension', x: -1600, z: -920, length: 48, width: 12, yaw: Math.PI / 2, maxHp: 520 },
  { id: 'bridge_eu_river', nationId: 'eu', nameAr: 'جسر أوروبا الكبير', kind: 'suspension', x: -2400, z: -920, length: 50, width: 12, yaw: Math.PI / 2, maxHp: 540 },
  { id: 'bridge_cn_river', nationId: 'cn', nameAr: 'جسر الصين العملاق', kind: 'suspension', x: 0, z: -1700, length: 56, width: 13, yaw: Math.PI / 2, maxHp: 680 },
  { id: 'bridge_us_river', nationId: 'us', nameAr: 'جسر أمريكا المعلق', kind: 'suspension', x: -800, z: -1700, length: 56, width: 13, yaw: Math.PI / 2, maxHp: 680 },
  { id: 'bridge_ru_river', nationId: 'ru', nameAr: 'جسر روسيا الاستراتيجي', kind: 'concrete_arch', x: -1600, z: -1700, length: 54, width: 13, yaw: Math.PI / 2, maxHp: 660 },
  { id: 'bridge_kp_river', nationId: 'kp', nameAr: 'جسر كوريا الشمالية', kind: 'concrete_arch', x: -2400, z: -1700, length: 50, width: 12, yaw: Math.PI / 2, maxHp: 620 },
  { id: 'bridge_eg_nile', nationId: 'eg', nameAr: 'جسر النيل المعلق', kind: 'suspension', x: -980, z: -240, length: 48, width: 12, yaw: 0, maxHp: 500 },
  { id: 'bridge_af_zambezi', nationId: 'af', nameAr: 'جسر أفريقيا القاري', kind: 'concrete_arch', x: -980, z: 540, length: 46, width: 12, yaw: 0, maxHp: 460 },
  { id: 'bridge_sa_causeway', nationId: 'sa', nameAr: 'جسر الرياض الاستراتيجي', kind: 'suspension', x: 0, z: 1280, length: 50, width: 12, yaw: Math.PI / 2, maxHp: 540 },
  { id: 'bridge_kw_bay', nationId: 'kw', nameAr: 'جسر الكويت البحري', kind: 'suspension', x: -580, z: 1280, length: 48, width: 12, yaw: Math.PI / 2, maxHp: 480 },
  { id: 'bridge_ae_gulf', nationId: 'ae', nameAr: 'جسر الإمارات المعلق', kind: 'suspension', x: -1180, z: 1280, length: 52, width: 12, yaw: Math.PI / 2, maxHp: 560 },
  { id: 'bridge_qa_strait', nationId: 'qa', nameAr: 'جسر قطر الدبلوماسي', kind: 'suspension', x: -1780, z: 1280, length: 48, width: 12, yaw: Math.PI / 2, maxHp: 500 },
  { id: 'bridge_bh_king', nationId: 'bh', nameAr: 'جسر البحرين المعلق', kind: 'concrete_arch', x: -2380, z: 1280, length: 46, width: 12, yaw: Math.PI / 2, maxHp: 480 },
];

export function createInitialNationBridges(): NationBridgeState[] {
  return NATION_BRIDGE_SPECS.map((b) => ({
    id: b.id,
    nationId: b.nationId,
    nameAr: b.nameAr,
    kind: b.kind,
    x: b.x,
    z: b.z,
    hp: b.maxHp,
    maxHp: b.maxHp,
    destroyed: false,
  }));
}

export function applyBridgeDamage(
  bridges: NationBridgeState[],
  bridgeId: string,
  damage: number,
): { nextBridges: NationBridgeState[]; justDestroyed: boolean; bridge: NationBridgeState | null } {
  let justDestroyed = false;
  let updated: NationBridgeState | null = null;
  const nextBridges = bridges.map((b) => {
    if (b.id !== bridgeId || b.destroyed) return b;
    const hp = Math.max(0, Math.round(b.hp - Math.max(0, damage)));
    const destroyed = hp <= 0;
    if (destroyed) justDestroyed = true;
    updated = { ...b, hp, destroyed };
    return updated;
  });
  return { nextBridges, justDestroyed, bridge: updated };
}

/**
 * Checks whether a ground unit/convoy route passes near any collapsed bridge span,
 * severing land crossings cleanly until airlift or alternate routes are used.
 */
export function isRouteSeveredByDestroyedBridge(
  x: number,
  z: number,
  bridges: ReadonlyArray<NationBridgeState>,
  blockRadius = 24,
): NationBridgeState | null {
  for (const b of bridges) {
    if (!b.destroyed) continue;
    if (Math.hypot(x - b.x, z - b.z) <= blockRadius) {
      return b;
    }
  }
  return null;
}

export function computeBuildingDestructionStage(hp: number, maxHp: number): 'intact' | 'cracked' | 'ruined' {
  if (hp <= 0) return 'ruined';
  if (hp < maxHp * 0.65) return 'cracked';
  return 'intact';
}

export const NUCLEAR_SUBMARINE_HOME = {
  x: 262,
  z: -32,
  minX: 168,
  maxX: 430,
  minZ: -950,
  maxZ: 880,
  maxDepth: 28,
  periscopeDepth: 7,
  maxMissiles: 12,
  cruiseSpeed: 28,
} as const;

export function createInitialSubmarineState(): SubmarineState {
  return {
    x: NUCLEAR_SUBMARINE_HOME.x,
    z: NUCLEAR_SUBMARINE_HOME.z,
    yaw: 0,
    depth: 0,
    targetDepth: 0,
    speedKts: 0,
    missilesReady: NUCLEAR_SUBMARINE_HOME.maxMissiles,
    maxMissiles: NUCLEAR_SUBMARINE_HOME.maxMissiles,
    reloadTimer: 0,
    submerged: false,
    sonarActive: true,
    hp: 2600,
    maxHp: 2600,
  };
}

export function stepNuclearSubmarine(params: {
  state: SubmarineState;
  throttle: number; // -1..1
  steer: number; // -1..1
  diveInput: number; // -1 (surface) .. +1 (dive deeper)
  dt: number;
}): SubmarineState {
  const { state, throttle, steer, diveInput, dt } = params;
  let targetDepth = Math.max(
    0,
    Math.min(NUCLEAR_SUBMARINE_HOME.maxDepth, state.targetDepth + diveInput * 10 * dt),
  );
  const nextDepth = state.depth + (targetDepth - state.depth) * Math.min(1, dt * 2.8);
  const nextYaw = state.yaw - steer * 0.85 * dt;
  const targetSpeed = throttle * NUCLEAR_SUBMARINE_HOME.cruiseSpeed;
  const fwdX = -Math.sin(nextYaw);
  const fwdZ = -Math.cos(nextYaw);
  const nextX = Math.max(
    NUCLEAR_SUBMARINE_HOME.minX,
    Math.min(NUCLEAR_SUBMARINE_HOME.maxX, state.x + fwdX * targetSpeed * dt),
  );
  const nextZ = Math.max(
    NUCLEAR_SUBMARINE_HOME.minZ,
    Math.min(NUCLEAR_SUBMARINE_HOME.maxZ, state.z + fwdZ * targetSpeed * dt),
  );
  let reloadTimer = state.reloadTimer;
  let missilesReady = state.missilesReady;
  if (missilesReady < state.maxMissiles) {
    reloadTimer += dt;
    if (reloadTimer >= 8.5) {
      reloadTimer = 0;
      missilesReady = Math.min(state.maxMissiles, missilesReady + 1);
    }
  }
  return {
    ...state,
    x: nextX,
    z: nextZ,
    yaw: nextYaw,
    depth: nextDepth,
    targetDepth,
    speedKts: Math.round(Math.abs(targetSpeed) * 1.4),
    missilesReady,
    reloadTimer,
    submerged: nextDepth >= 2.2,
  };
}

/**
 * Pure SLBM / Underwater Submarine Missile launch kinematics:
 * - While pos.y < 0.2 (underwater), ejects vertically with high buoyancy bubble trail.
 * - Crosses y >= 0.2 (surface breach -> justBreachedSurface: true) and ignites booster into ballistic arc.
 * - Tracks toward targetWorldPos accurately through terminal dive.
 */
export function computeSubmarineMissileStep(params: {
  pos: { x: number; y: number; z: number };
  vel: { x: number; y: number; z: number };
  target: { x: number; y: number; z: number };
  elapsedFlight: number;
  cruiseSpeed: number;
  wasUnderwater: boolean;
  dt: number;
}): {
  pos: { x: number; y: number; z: number };
  vel: { x: number; y: number; z: number };
  underwater: boolean;
  justBreachedSurface: boolean;
} {
  const { pos, vel, target, elapsedFlight, cruiseSpeed, wasUnderwater, dt } = params;
  if (pos.y < 0.2) {
    const upVy = Math.max(26, vel.y + 20 * dt);
    const nextY = pos.y + upVy * dt;
    const underwater = nextY < 0.2;
    return {
      pos: { x: pos.x, y: nextY, z: pos.z },
      vel: { x: 0, y: upVy, z: 0 },
      underwater,
      justBreachedSurface: wasUnderwater && !underwater,
    };
  }
  const bStep = computeBallisticMissileStep({
    pos,
    vel,
    target,
    elapsedFlight,
    cruiseSpeed,
    dt,
  });
  return {
    pos: bStep.pos,
    vel: bStep.vel,
    underwater: false,
    justBreachedSurface: wasUnderwater,
  };
}


