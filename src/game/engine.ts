import * as THREE from 'three';
import { TacticalAudio, type MissileAudioProfile } from './audio';
import { TacticalFxSystem } from './fx';
import {
  buildAirbaseWorld,
  buildCargoTransportRig,
  buildDetailedMissileMesh,
  buildEnemyMlrsUnitRig,
  buildEnemyModel,
  buildFirstPersonRig,
  buildHumveeUnitRig,
  buildParatrooperRig,
  buildPlayerJetMesh,
  buildSkyDome,
  buildSoldierUnitRig,
  buildSpecialIntelSuvRig,
  buildStealthPocketDroneMesh,
  buildTankUnitRig,
  createInstancedSoldierBatch,
  createProceduralTextures,
  type EnemyVisualRig,
  type FirstPersonRig,
  type HumveeRig,
  type InstancedSoldierBatch,
  type MlrsRig,
  type PlayerJetRig,
  type ProceduralTextures,
  type SkyDomeRig,
  type SoldierRig,
  type TankRig,
  type WorldDefenseBatteries,
} from './models';
import {
  NATION_SPECS,
  canLaunchDiplomaticConvoy,
  coordinateNationSecurity,
  createInitialNations,
  getNationSpec,
  getPeaceUpgradeCostMultiplier,
  setNationWarState,
} from './nations';
import {
  ALL_AIRPORT_SPECS,
  ALLIED_HUMVEE_STATIONS,
  ALLIED_MLRS_CONFIG,
  ALLIED_MLRS_STATIONS,
  ALLIED_TANK_STATIONS,
  AIRCRAFT_CARRIER_DECK_BOUNDS,
  AIRCRAFT_CARRIER_ISLAND_OBSTACLE,
  AIR_DEFENSE_BATTERY_SPECS,
  BALANCED_SOLDIER_STATS,
  BALLISTIC_TEL_STATIONS,
  BINOCULAR_STAGES,
  CARRIER_OPERATIONS,
  CITY_BUILDING_SPECS,
  CONVOY_ESCORT_STAGING,
  CONVOY_PARK_HOME_POS,
  COVER_BARRIER_SPECS,
  DEFAULT_PARADE_CUSTOM_CONFIG,
  DEFAULT_TANK_ORDER,
  DESERT_RESERVE_SAM_POSITIONS,
  DESERT_TUNNEL_MAX_RANGE,
  DESERT_TUNNEL_SPECS,
  EMBASSY_SPECS,
  ENEMY_CONFIGS,
  FORTIFIED_TRAINING_BASE,
  FRONTLINE_SOLDIER_SLOTS,
  HUMVEE_CONFIG,
  INFRA_SPECS,
  INITIAL_GARRISON_SOLDIERS,
  INTEL_STAGING_POSITIONS,
  IRAQ_AIRPORT_SPEC,
  IRAQ_BORDER_PERIMETER,
  ISIS_BLOCK_SPECS,
  LUXURY_PRISON_SPEC,
  MAX_ALLIED_SOLDIERS,
  MAX_BASE_HP,
  MAX_ENEMY_SOLDIERS,
  MAX_STRATEGIC_FORCE_POOL,
  MOSQUE_SPECS,
  NATION_WALL_SPECS,
  NUKE_BLAST_RADIUS,
  NUKE_COOLDOWN_SECONDS,
  OUR_HQ_COMPLEX,
  OUR_MINISTRY_OF_DEFENSE,
  PLAYER_JET_CONFIGS,
  PLAYER_TANK_CONFIG,
  PRESIDENT_STAND_POS,
  PRISON_CELL_SLOTS,
  PRISON_DROP_OFF_POS,
  PRISON_ESCORT_ENTRY_POS,
  RADAR_MAX_RANGE,
  RESIDENTIAL_HOUSE_SPECS,
  SECURITY_CORDON_SPECS,
  SLEEPER_CELL_COOLDOWN,
  SPECIAL_INTEL_SQUAD_SIZE,
  SUPPORT_OP_COOLDOWNS,
  TRAINING_GRADUATION_INTERVAL,
  WEAPON_ORDER,
  WORLD_OBSTACLES,
  WORLD_PLAYABLE_BOUNDS,
  PARADE_PLAZA,
  SECRET_SITE_SPECS,
  SECRET_SUPPORT_ARSENAL_SPECS,
  advanceNationBattleDoctrine,
  advanceSeekerLock,
  applyBaseDamage,
  applyEmbassyAttack,
  applyInfraDamage,
  assignAirDefenseBatteryRoles,
  assignCommanderArsenalTasks,
  assignPrisonCellSlot,
  assignReserveBattalions,
  assignSquadBriefingMissions,
  buildEffectiveWorldObstacles,
  buildNationEchelonDeploymentQueue,
  canDeployCarrierStrikeTeam,
  canNationResupplyBatteries,
  checkElectricFenceCollision,
  computeBalancedSoldierShot,
  computeBallisticMissileStep,
  computeBattalionWaypoint,
  computeCarrierApproachStep,
  computeClosedLoopOvalPose,
  computeCommanderFormationTarget,
  computeConstructionCyclePose,
  computeEmbassySpawnPlan,
  computeGateAwareWarWaypoint,
  computeIntelDroneOrbitPose,
  computeLegionReplenishPlan,
  computeNationAirWingSpec,
  computeNationGarrisonSpec,
  computeNukeSplashDamage,
  computeObstacleAwareStep,
  computeOrganizedSquadSlot,
  computeParadeStagingPose,
  computeParadeUnitPose,
  computeParadeVehiclePose,
  computePassengerFlightPose,
  computePocketDroneOrbitPose,
  computePocketDroneRadarRcs,
  computeProgressiveCordonAlert,
  computeRadarDetection,
  computeReinforcementCount,
  computeReserveArrivalPlan,
  computeSamFlightStep,
  computeTacticalDispersalAndProne,
  computeWarWaveConfig,
  consumeBallisticQuota,
  consumeLauncherAmmo,
  createInitialCaptureSectors,
  createInitialEmbassies,
  createInitialEmbassyDefensePools,
  createInitialInfrastructure,
  createInitialNationTacticalStates,
  createInitialSecretSites,
  createInitialUpgrades,
  cycleParadeProgram,
  evaluateEnemySurrenderAndArrest,
  findNearestAirport,
  findNearestCoverBarrier,
  FIREARM_ORDER,
  getForeignParadePlazaSpec,
  getForeignParadeStandPose,
  getTunnelVehicleAvoidObstacles,
  MEGA_BASE_GATE_SPEC,
  PRESIDENT_DEAL_PRESETS,
  SECRET_UNDERGROUND_TUNNEL,
  createInitialFirearmMag,
  doesSoldierMatchBranchCommand,
  getDefaultFirearmForSoldier,
  getEnvironmentTacticalModifiers,
  getFirearmStats,
  getForeignPalaceApproachPoint,
  getNationAirportSpec,
  getNationConvoyWaypoints,
  getNationMilitaryBasePos,
  getNationMinistryOfDefensePos,
  getWalkableElevationAt,
  getWeaponStats,
  isAirDefenseSamWeapon,
  isInsideAnyMinistryOfDefense,
  isInsideCityEmbassy,
  isInsideCityEmbassyHall,
  isInsideCityPalace,
  isInsideForeignPalace,
  isInsideLuxuryPrison,
  isInsideOurEmbassy,
  isInsideUndergroundTunnel,
  isNearAircraftCarrierAccess,
  isNearAdvisorsTable,
  isNearForeignPalaceChair,
  isNearHqDesk,
  isNearIntelConsole,
  isNearParadeStand,
  isNearPrisonGate,
  isNearTunnelBlastDoor,
  isOnAircraftCarrierDeck,
  isPointNearMegaBaseGate,
  isPointNearParadeGate,
  isWithinDesertTunnelRange,
  NATION_BASE_GARRISON_SOLDIERS,
  normalizeBallisticCount,
  normalizeReserveSelection,
  planCardinalAirDefenseDeployments,
  planEnemyCommanderSalvo,
  planGradualNationReinforcement,
  purchaseUpgrade,
  resolveActiveBattlefrontTarget,
  resolveCarrierDeploymentZone,
  resolveCircleObstacleCollision,
  resolveCommanderArsenalTarget,
  consultAdvisorsBriefing,
  resolveDesignatedTargetPoint,
  resolveEnemyNationArmorWaypoint,
  resolveEnemyProfileForContext,
  resolveFreeDeploymentTarget,
  resolveGroundPlayerObstacles,
  resolveMegaBaseGateRoute,
  resolveNegotiationAction,
  resolveRemoteMechanizedConvoyPlan,
  resolveReserveAxisTarget,
  resolveReserveVehicleDismountPose,
  resolveSweptCircleObstacleStep,
  resolveTacticalAmbushWaypoints,
  resolveTankCommanderAmbushSlot,
  segmentIntersectsWallBox,
  selectDoctrineMissileTarget,
  findClosestPeacefulPresidentInRange,
  getBallisticStrikeProfile,
  shouldAutoFireBallisticTunnel,
  shouldEngageReserveDefense,
  shouldMobilizeReserves,
  shouldPlayerAuthorizedMissileFire,
  shouldSiloEngageForSalvo,
  stepBatteryLogisticsReload,
  stepCaptureSectorProgress,
  stepPresidentReceptionState,
  stepUndergroundTunnelLaunch,
  applyBridgeDamage,
  computeBuildingDestructionStage,
  computeNationwideDispersionTarget,
  computeSubmarineMissileStep,
  countInFlightInterceptorsForThreat,
  createInitialNationBridges,
  createInitialSubmarineState,
  isRouteSeveredByDestroyedBridge,
  resolveMultiFrontObjectiveForUnit,
  shouldBatteryLaunchInterceptor,
  stepNuclearSubmarine,
  type ObstacleBox,
  type StagedEchelonWave,
  type UpgradeSlotKey,
} from './rules';
import {
  VIEW_DISTANCE_METERS,
  autoRecommendGraphicsSettings,
  loadStoredGraphicsSettings,
  probeDeviceHardware,
  sanitizeGraphicsSettings,
  saveGraphicsSettings,
} from './hardware';
import type {
  AirDefenseAxis,
  AirportSpec,
  AlliedForceBranch,
  BinocularStage,
  CarrierDeploymentZoneId,
  GraphicsSettings,
  HardwareProfile,
  CaptureSectorState,
  CombatMode,
  CommanderTacticalOrder,
  ConvoyDriveMode,
  DesignatedStrikeTarget,
  DetaineeTransitStage,
  EmbassyDefensePool,
  EmbassyId,
  EmbassyStatus,
  EnemyCaptureStatus,
  EnemyMissileKind,
  EnemyType,
  EnemyUnitProfile,
  FirearmId,
  GameScreenState,
  HudSnapshot,
  InfraId,
  InfraStatus,
  LockedTargetInfo,
  NationBridgeState,
  NationId,
  NationStatus,
  ParadeCustomConfig,
  ParadeMode,
  PassengerFlightState,
  PendingPresidentTransfer,
  PlayerJetType,
  PresidentChatMessage,
  RadarBlip,
  ReserveBattalionId,
  ReserveDeploySelection,
  SecretSiteStatus,
  SecretSupportArsenalId,
  SoldierCoverState,
  SquadMissionTarget,
  SquadOrder,
  SubmarineState,
  SupportOpId,
  TankOrder,
  TimeOfDay,
  TroopBranchFilter,
  UpgradeState,
  WeaponType,
  WeatherType,
} from './types';
import { SKETCHFAB_MODELS } from './sketchfabCatalog';
import { SketchfabModelRegistry } from './sketchfabLoader';
import {
  buildIntelTransportVehicleRig,
  buildNationFighterJetLod,
  buildTahoeSuvRig,
  type TahoeSuvRig,
} from './worldExtensions';

// Zero-GC reusable scratch objects & shared wreck materials
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _vecC = new THREE.Vector3();
const _vecD = new THREE.Vector3();
const _vecE = new THREE.Vector3();
const _projScreenMatrix = new THREE.Matrix4();
const _frustum = new THREE.Frustum();
const _dmgDummy = new THREE.Object3D();
const _dmgHouseParent = new THREE.Object3D();
const _dmgHouseChild = new THREE.Object3D();
_dmgHouseParent.add(_dmgHouseChild);
const _dmgColor = new THREE.Color();
const _sootColor = new THREE.Color(0x1b1917);
const _charredMetalMat = new THREE.MeshStandardMaterial({
  color: 0x262220,
  roughness: 0.94,
  metalness: 0.28,
});
const _charredDarkMat = new THREE.MeshStandardMaterial({
  color: 0x161413,
  roughness: 0.96,
  metalness: 0.14,
});
const _cullSphere = new THREE.Sphere();

interface ActiveEnemy {
  id: number;
  type: EnemyType;
  hp: number;
  maxHp: number;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  phase: number;
  orbitSign: number;
  attackTimer: number;
  windupTimer: number;
  radarStrength: number;
  canLockHoming: boolean;
  hitFlashTimer: number;
  crashing: boolean;
  crashTimer: number;
  crashSpin: number;
  flybyPlayed: boolean;
  rig: EnemyVisualRig;
}

interface ActiveProjectile {
  active: boolean;
  fromEnemy: boolean;
  isMissile: boolean;
  isHypersonic: boolean;
  isBallistic: boolean;
  ballisticTimer: number;
  climbingClear: boolean;
  isAirDefenseSam: boolean;
  samClimbTimer: number;
  isSubmarineMissile: boolean;
  wasUnderwater: boolean;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  targetSpeed: number;
  damage: number;
  blastRadius: number;
  homing: boolean;
  coldTimer: number;
  turnRate: number;
  targetEnemyId: number | null;
  targetWorldPos: THREE.Vector3 | null;
  life: number;
  smokeTimer: number;
  enemyKind?: EnemyMissileKind;
  mesh: THREE.Group;
}

interface GroundSoldierUnit {
  id: number;
  faction: 'ally' | 'enemy';
  branch: AlliedForceBranch;
  enemyProfile?: EnemyUnitProfile;
  role: 'sniper' | 'infantry';
  isSleeper: boolean;
  isReserve: boolean;
  isTunnelReserve?: boolean;
  reserveDeployed: boolean;
  battalion?: ReserveBattalionId;
  embassyId?: EmbassyId;
  isBorderGuard: boolean;
  borderNationId: NationId | null;
  hasFlag: boolean;
  yaw: number;
  sleeperTargetEmbassy: EmbassyId | null;
  hp: number;
  maxHp: number;
  position: THREE.Vector3;
  homeSlot: THREE.Vector3;
  fireCooldown: number;
  walkPhase: number;
  crouchProgress: number;
  coverState: SoldierCoverState;
  peekTimer: number;
  peekSign: number;
  alive: boolean;
  dying: boolean;
  captureStatus: EnemyCaptureStatus;
  detaineeStage?: DetaineeTransitStage;
  assignedVehicleIdx?: number;
  assignedCellIndex?: number;
  isFieldCommander?: boolean;
  mountedVehicleId?: number;
  escortOrderIndex?: number;
  collapseProgress: number;
  lingerTimer: number;
  respawnTimer: number;
  rig: SoldierRig | null;
  aiDestX?: number;
  aiDestZ?: number;
  aiMoveSpeed?: number;
  aiTargetCrouch?: number;
  aiPassingGate?: boolean;
}

interface IntelTransportVehicle {
  id: number;
  rig: TahoeSuvRig;
  homePos: THREE.Vector3;
  position: THREE.Vector3;
  yaw: number;
  state: 'parked' | 'outbound_pickup' | 'returning_prison';
  carriedPrisonerIds: number[];
  targetPos: THREE.Vector3;
  doorPause: number;
}

interface ConvoyTahoeUnit {
  id: number;
  position: THREE.Vector3;
  homeSlot: THREE.Vector3;
  yaw: number;
  rig: TahoeSuvRig;
}

interface ConvoyHumveeUnit {
  id: number;
  position: THREE.Vector3;
  homeSlot: THREE.Vector3;
  yaw: number;
  rig: HumveeRig;
  gunnerRig: SoldierRig;
}

interface IsisBlockRuntime {
  id: string;
  position: THREE.Vector3;
  hp: number;
  maxHp: number;
  destroyed: boolean;
}

interface ActiveTank {
  id: number;
  faction: 'ally' | 'enemy';
  nationId?: NationId;
  isReserve: boolean;
  reserveDeployed: boolean;
  battalion?: ReserveBattalionId;
  hp: number;
  maxHp: number;
  position: THREE.Vector3;
  homeSlot: THREE.Vector3;
  fireCooldown: number;
  alive: boolean;
  wreckTimer: number;
  smokeTimer: number;
  stuckTimer?: number;
  stuckBiasSign?: 1 | -1;
  rig: TankRig;
}

interface ActiveHumvee {
  id: number;
  isReserve: boolean;
  reserveDeployed: boolean;
  battalion?: ReserveBattalionId;
  hp: number;
  maxHp: number;
  position: THREE.Vector3;
  homeSlot: THREE.Vector3;
  fireCooldown: number;
  alive: boolean;
  smokeTimer: number;
  stuckTimer?: number;
  stuckBiasSign?: 1 | -1;
  rig: HumveeRig;
}

interface ActiveAlliedMlrs {
  id: number;
  isReserve: boolean;
  reserveDeployed: boolean;
  battalion?: ReserveBattalionId;
  hp: number;
  maxHp: number;
  position: THREE.Vector3;
  homeSlot: THREE.Vector3;
  fireCooldown: number;
  alive: boolean;
  smokeTimer: number;
  stuckTimer?: number;
  stuckBiasSign?: 1 | -1;
  rig: MlrsRig;
}

interface AlliedSwarmDrone {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  targetPos: THREE.Vector3;
  targetEnemyId: number | null;
  life: number;
  smokeTimer: number;
  mesh: THREE.Group;
}

interface CargoFlyover {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  dropsRemaining: number;
  dropTimer: number;
  life: number;
  mesh: THREE.Group;
}

interface ParatroopDrop {
  position: THREE.Vector3;
  mesh: THREE.Group;
}

interface ActiveNuclearIcbm {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  target: THREE.Vector3;
  life: number;
  smokeTimer: number;
  mesh: THREE.Group;
}

interface ActiveSortieJet {
  id: number;
  position: THREE.Vector3;
  target: THREE.Vector3;
  phase: 'launch' | 'inbound' | 'egress';
  timer: number;
  bombsDropped: boolean;
  rig: PlayerJetRig;
}

interface CityBuildingRuntime {
  id: number;
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  tone: number;
  hp: number;
  maxHp: number;
  tiltX: number;
  tiltZ: number;
  collapsed: boolean;
}

interface ActiveFireSource {
  pos: THREE.Vector3;
  scale: number;
  life: number;
  timer: number;
}

interface DelayedBlast {
  pos: THREE.Vector3;
  delay: number;
  scale: number;
  damage: number;
}

interface EnemyMlrsUnit {
  id: number;
  embassyId: EmbassyId | NationId;
  position: THREE.Vector3;
  hp: number;
  maxHp: number;
  fireCooldown: number;
  alive: boolean;
  wreckTimer: number;
  rig: MlrsRig;
}

interface NationWallRuntime {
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
  hp: number;
  maxHp: number;
  destroyed: boolean;
}

const PROJECTILE_POOL_SIZE = 112;
const BEST_SCORE_STORAGE_KEY = 'sky_aegis_skylock_best_v5';

export class SkyDefenseEngine {
  private container: HTMLElement;
  private onHudUpdate: (snapshot: HudSnapshot) => void;
  public audio = new TacticalAudio();

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private hemiLight!: THREE.HemisphereLight;
  private sunLight!: THREE.DirectionalLight;
  private skyRig!: SkyDomeRig;
  private textures!: ProceduralTextures;
  private fx!: TacticalFxSystem;
  private isSoftwareGl = false;
  private isMobilePerf = false;
  private resizeObserver: ResizeObserver | null = null;

  private frameId = 0;
  private afterDrawTimerId: number | null = null;
  private lastTimestamp = 0;
  private destroyed = false;

  // World Actors
  private batteries!: WorldDefenseBatteries;
  private fpRig!: FirstPersonRig;
  private soldierBatch!: InstancedSoldierBatch;
  private sketchfabRegistry?: SketchfabModelRegistry;
  private batteryFireCycles: Record<string, number> = {
    patriot: 0,
    thaad: 0,
    s400: 0,
    hq9: 0,
    hypersonic: 0,
    naval: 0,
  };

  // Pooled projectiles & active entities
  private projectiles: ActiveProjectile[] = [];
  private enemies: ActiveEnemy[] = [];
  private groundUnits: GroundSoldierUnit[] = [];
  private tanks: ActiveTank[] = [];
  private humvees: ActiveHumvee[] = [];
  private alliedMlrsList: ActiveAlliedMlrs[] = [];
  private swarmDrones: AlliedSwarmDrone[] = [];
  private cargoPlanes: CargoFlyover[] = [];
  private paratroopers: ParatroopDrop[] = [];
  private sortieJets: ActiveSortieJet[] = [];
  private cityBuildings: CityBuildingRuntime[] = [];
  private activeFires: ActiveFireSource[] = [];
  private delayedBlasts: DelayedBlast[] = [];
  private enemyMlrsUnits: EnemyMlrsUnit[] = [];
  private convoyTahoes: ConvoyTahoeUnit[] = [];
  private convoyHumvees: ConvoyHumveeUnit[] = [];
  private intelTransports: IntelTransportVehicle[] = [];
  private isisBlocks: IsisBlockRuntime[] = [];
  private nationWalls: NationWallRuntime[] = [];
  private effectiveWorldObstacles: ObstacleBox[] = [...WORLD_OBSTACLES];
  private effectiveVehicleObstacles: ObstacleBox[] = [
    ...WORLD_OBSTACLES,
    ...getTunnelVehicleAvoidObstacles(false),
  ];
  private tunnelRoofOpen = false;
  private nationAirWings: Array<{
    nationId: NationId;
    lods: THREE.LOD[];
    angles: number[];
  }> = [];
  private _constrDummy = new THREE.Object3D();
  private houseHp: number[] = RESIDENTIAL_HOUSE_SPECS.map((h) => Math.round(95 + h.h * 8));
  private destroyedHouses = new Set<number>();
  private mosqueHp: number[] = MOSQUE_SPECS.map(() => 240);
  private destroyedMosques = new Set<number>();
  private coverHp: number[] = COVER_BARRIER_SPECS.map(() => 90);
  private destroyedCovers = new Set<number>();
  private nationMinistryHp: Record<NationId, number> = Object.fromEntries(
    NATION_SPECS.map((n) => [n.id, 380]),
  ) as Record<NationId, number>;
  private destroyedMinistries = new Set<NationId>();
  private nationBaseHp: Record<NationId, number> = Object.fromEntries(
    NATION_SPECS.map((n) => [n.id, 340]),
  ) as Record<NationId, number>;
  private destroyedBases = new Set<NationId>();
  private destroyedBuildings = new Set<number>();
  private destroyedEmbassies = new Set<EmbassyId>();
  private destroyedPalaces = new Set<EmbassyId>();
  private destroyedNationPalaces = new Set<NationId>();
  private destroyedInfra = new Set<InfraId>();
  private advisorsBriefingText: string | null = null;
  private vehicleWrecks: Array<{ kind: 'tank' | 'humvee' | 'mlrs'; id: number; group: THREE.Group }> = [];
  private embassyDefensePools: Record<EmbassyId, EmbassyDefensePool> = createInitialEmbassyDefensePools();
  private bridges: NationBridgeState[] = createInitialNationBridges();
  private destroyedNationUrbanCount = 0;
  private submarine: SubmarineState = createInitialSubmarineState();
  private subDiveAutoTarget: number | null = null;
  private subMissileCd = 0;
  private intelMapOpen = false;
  private intelFocusNationId: NationId | null = null;
  private nationwideDeployActive = false;
  private bridgeTrafficT = 0;
  private activeFlight: PassengerFlightState | null = null;
  private activeFlightOriginSpec: AirportSpec | null = null;
  private activeFlightDestSpec: AirportSpec | null = null;
  private currentArrivalNationId: NationId | null = null;
  private nextEnemyId = 1;
  private nextSoldierId = 1;
  private nextTankId = 1;
  private nextHumveeId = 1;
  private nextSortieId = 1;
  private nextEnemyMlrsId = 1;

  // Game & Diplomacy State (Starts 100% calm & peaceful!)
  private screenState: GameScreenState = 'title';
  private embassies: EmbassyStatus[] = createInitialEmbassies();
  private nations: NationStatus[] = createInitialNations();
  private infra: InfraStatus[] = createInitialInfrastructure();
  private secretSites: SecretSiteStatus[] = createInitialSecretSites();
  private warDeclared = false;
  private warElapsedSec = 0;
  private weaponHolstered = false;
  private holsterLerp = 0;
  private reservesMobilized = false;
  private playerMissileAuthorized = false;
  private missileAuthorizeTimer = 0;
  private missileAuthMode: 'air_defense' | 'ballistic' | 'all' = 'all';
  private commanderOrder: CommanderTacticalOrder = 'advance';
  private fieldCommanderUnitId: number | null = null;
  private prisonInCellsCount = 0;
  private nextPrisonCellCursor = 0;
  private lastCordonHostileShotTime = -999;
  private _tmpOrigin = new THREE.Vector3();
  private _tmpBackDir = new THREE.Vector3();
  private _tmpAim = new THREE.Vector3();
  private convoyDriveMode: ConvoyDriveMode = 'manual';
  private convoyDestination: NationId | 'home' = 'ae';
  private convoyWaypointIdx = 0;
  private convoyWaypointNation: NationId | 'home' | null = null;
  private convoySpeed = 0;
  private convoyPos = new THREE.Vector3(...CONVOY_PARK_HOME_POS);
  private convoyYaw = 0;
  private poetryTrackIndex = 0;
  private activePresidentNation: NationId | null = null;
  private foreignSeatedNation: NationId | null = null;
  private presidentTalkTimer = 0;
  private presidentTalkNation: NationId | null = null;
  private foreignSamTimer = 0;
  private isisInsurgentTimer = 4.5;
  private squadOrder: SquadOrder = 'follow';
  private directReserveOrder = false;
  private tankOrder: TankOrder = DEFAULT_TANK_ORDER;
  private tankTargetPoint: THREE.Vector3 | null = null;
  private lastBombardmentPos = new THREE.Vector3(0, 0, -24);
  private bombardmentCoverTimer = 0;
  private lastSoldierAudioTime = 0;
  private timeOfDay: TimeOfDay = 'day';
  private weather: WeatherType = 'clear';
  private thermalActive = false;
  private thunderTimer = 4.0;
  private ewJamTimer = 0;
  private hqSeated = false;
  private paradeSeated = false;
  private paradeMode: ParadeMode = 'infantry_march';
  private paradeActive = false;
  private paradeCustomConfig: ParadeCustomConfig = { ...DEFAULT_PARADE_CUSTOM_CONFIG };
  private paradeTime = 0;
  private listeningActive = false;
  private truceTimer = 0;
  private truceCooldown = 0;
  private moraleBoostTimer = 0;
  private hqIntegrity: number = OUR_HQ_COMPLEX.maxIntegrity;
  private hqDoorAngleFront = 0;
  private hqDoorAngleInner = 0;
  private iraqMinistryDoorAngle = 0;
  private intelMapTimer = 0;
  private listenPingTimer = 0;
  private hqLightFlickerTimer = 0;
  private hqSamTimer = 0;
  private hqSamCycle = 0;
  private reserveSamTimer = 0;
  private reserveSamCycle = 0;
  private nukeCooldown = 0;
  private nukeFlashTimer = 0;
  private nukeTargetingActive = false;
  private nukeTargetPoint = new THREE.Vector3(0, 0, -148);
  private activeNuclearIcbm: ActiveNuclearIcbm | null = null;
  private sleeperCooldown = 0;
  private ballisticLaunchCount = 3;
  private ballisticSalvoRemaining = 0;
  private designatedStrikeTarget: DesignatedStrikeTarget | null = null;
  private captureSectors: CaptureSectorState[] = createInitialCaptureSectors();
  private arrestedCount = 0;
  private arrestOrderTimer = 0;
  private intelDrones: Array<{
    id: number;
    position: THREE.Vector3;
    yaw: number;
    targetPos: THREE.Vector3;
    life: number;
    mesh: THREE.Group;
    rotors: THREE.Object3D[];
  }> = [];
  private intelDroneMonitorOpen = false;
  private selectedIntelDroneIdx = 0;
  private nextIntelDroneId = 1;
  private droneFeedRT!: THREE.WebGLRenderTarget;
  private droneFeedCam!: THREE.PerspectiveCamera;
  private droneMonitorCanvas: HTMLCanvasElement | null = null;
  private dronePixelBuffer = new Uint8Array(256 * 144 * 4);
  private droneFeedImageData: ImageData | null = null;
  private droneFeedTimer = 0;
  private droneMatUsingLive = false;
  private trainingSpawnTimer = 6.0;
  private embassyTurretTimer = 1.6;
  private carrierLandingStage: 'approach' | 'glideslope' = 'approach';
  private frameTick = 0;
  private hardwareProfile!: HardwareProfile;
  private graphicsSettings!: GraphicsSettings;
  private lodDistance = 240;
  private lastRenderNow = 0;
  private watchingForeignParadeNation: NationId | null = null;
  private binocularStage: BinocularStage = 0;
  private strategicAlliedManpower = MAX_STRATEGIC_FORCE_POOL;
  private squadBriefingOpen = false;
  private squadMissions: Record<ReserveBattalionId, SquadMissionTarget> = {
    spearhead_armor: 'frontline',
    overwatch_support: 'overwatch',
    flank_capture: 'flank_left',
    special_intel: 'special_recon',
  };
  private empDisruptionTimer = 0;
  private legionReplenishTimer = 0;
  private foreignSalvoWaveIdx = 0;
  private nextSpecialEntityId = 1;
  private specialIntelSuvs: Array<{
    id: number;
    position: THREE.Vector3;
    yaw: number;
    targetPos: THREE.Vector3;
    dismounted: boolean;
    group: THREE.Group;
  }> = [];
  private pocketDrones: Array<{
    id: number;
    position: THREE.Vector3;
    yaw: number;
    targetPos: THREE.Vector3;
    life: number;
    mesh: THREE.Group;
  }> = [];
  private nationTacticalStates = createInitialNationTacticalStates();
  private nationPendingEchelons: Array<{
    nationId: NationId;
    remainingDelay: number;
    wave: StagedEchelonWave;
  }> = [];
  private enemyAirliftAircraft: Array<{
    id: number;
    nationId: NationId;
    mode: 'airlift_paradrop' | 'helicopter_assault';
    pos: THREE.Vector3;
    dest: THREE.Vector3;
    yaw: number;
    soldierCount: number;
    dropped: boolean;
    exitTimer: number;
    mesh: THREE.Group;
  }> = [];
  private airDefenseAxis: AirDefenseAxis | null = null;
  private airDefenseStates: Record<
    string,
    {
      startDelay: number;
      waypoints: Array<{ x: number; z: number }>;
      waypointIdx: number;
      destPos: THREE.Vector3;
      targetYaw: number;
      moving: boolean;
      deployed: boolean;
      stabilizerProgress: number;
      ammoLoaded: number;
      maxAmmo: number;
      reloadActive: boolean;
      reloadProgress: number;
    }
  > = {};
  private _paradeDummy = new THREE.Object3D();
  private _paradeColor = new THREE.Color();
  private _cachedReserveAxis = new THREE.Vector3(0, 0.04, -76);
  private _reserveAxisCacheTick = -1;
  private captureSectorTimer = 0;
  private securityCordonTimer = 0;
  private _lastParadeMask = -1;
  private _spatialAllyBuckets = new Map<number, GroundSoldierUnit[]>();
  private _spatialEnemyBuckets = new Map<number, GroundSoldierUnit[]>();
  private _spatialBucketPool: GroundSoldierUnit[][] = [];
  private _spatialPoolCursor = 0;
  private _aliveEnemiesScratch: GroundSoldierUnit[] = [];
  private _aliveAlliesScratch: GroundSoldierUnit[] = [];
  private _mountedVehicleIdsScratch = new Set<number>();

  private supportCooldowns: Record<SupportOpId, number> = {
    joint_strike: 0,
    reinforce_50: 0,
    swarm_drones: 0,
    paratroopers: 0,
    ew_jam: 0,
    naval_barrage: 0,
    artillery_barrage: 0,
    desert_tunnels: 0,
  };

  private baseHp = MAX_BASE_HP;
  private credits = 12500;
  private score = 0;
  private bestScore = 0;
  private kills = 0;
  private elapsedTime = 0;

  private activeWeapon: WeaponType = 'rifle';
  private activeFirearm: FirearmId = 'ak47';
  private upgrades: UpgradeState = createInitialUpgrades();
  private firearmMag: Record<FirearmId, number> = createInitialFirearmMag(this.upgrades);
  private firearmCooldown = 0;
  private firearmReloadTimer = 0;
  private branchFilter: TroopBranchFilter = 'all';
  private presidentPhoneOpen = false;
  private presidentPhoneNationId: NationId | null = null;
  private presidentPhoneMessages: PresidentChatMessage[] = [];
  private presidentPendingTransfer: PendingPresidentTransfer | null = null;
  private presidentPhoneLoading = false;
  private presidentPhoneError: string | null = null;
  private nextPhoneMsgId = 1;
  private weaponCooldowns: Record<WeaponType, number> = {
    rifle: 0,
    manpads: 0,
    heavy_aa: 0,
    patriot: 0,
    thaad: 0,
    s400: 0,
    hq9: 0,
    laser: 0,
    hypersonic: 0,
  };
  private weaponMag: Record<WeaponType, number> = {
    rifle: 30,
    manpads: 4,
    heavy_aa: 60,
    patriot: 4,
    thaad: 2,
    s400: 4,
    hq9: 4,
    laser: 45,
    hypersonic: 2,
  };
  private reloadTimers: Record<WeaponType, number> = {
    rifle: 0,
    manpads: 0,
    heavy_aa: 0,
    patriot: 0,
    thaad: 0,
    s400: 0,
    hq9: 0,
    laser: 0,
    hypersonic: 0,
  };

  private isZoomed = false;
  private ciwsTimer = 0;
  private weaponRecoil = 0;
  private radarAngle = 0;
  private trauma = 0;
  private hudEmitTimer = 0;
  private retaliationSpawnTimer = 0;
  private embassySmokeTimer = 0;

  // Walkable / Climbable Commander, Drivable Tank & Flyable Jet State
  private playerPos = new THREE.Vector3(0, 1.72, 4);
  private playerFootY = 0;
  private playerVelY = 0;
  private isGrounded = true;
  private walkBobPhase = 0;
  private combatMode: CombatMode = 'ground';
  private selectedJet: PlayerJetType = 'stealth_jet';
  private playerJetRig: PlayerJetRig | null = null;
  private jetPos = new THREE.Vector3(78, 1.25, 18);
  private jetYaw = 0;
  private jetPitch = 0;
  private jetRoll = 0;
  private jetSpeed = 0;
  private takeoffTimer = 0;
  private airCannonCooldown = 0;
  private airMissileCooldown = 0;

  private playerTankRig: TankRig | null = null;
  private playerTankPos = new THREE.Vector3(0, 0.04, -14);
  private playerTankHullYaw = 0;
  private playerTankTurretYaw = 0;
  private playerTankBarrelPitch = 0.04;
  private playerTankHp: number = PLAYER_TANK_CONFIG.maxHp;
  private playerTankCannonCd = 0;
  private playerTankCoaxCd = 0;
  private smokeScreenCd = 0;

  // Camera & Seeker State
  private aimYaw = 0;
  private aimPitch = 0.04;
  private targetYaw = 0;
  private targetPitch = 0.04;
  private camPos = new THREE.Vector3(0, 1.75, 4);
  private camLook = new THREE.Vector3(0, 4, -60);
  private seekerCandidateId: number | null = null;
  private seekerLockProgress = 0;
  private lockedTarget: LockedTargetInfo | null = null;

  // Input State
  private keysHeld = new Set<string>();
  private fireHeld = false;
  private walkInput = { x: 0, y: 0 };
  private virtualSlew = { x: 0, y: 0 };
  private touchDragging = false;
  private activeLookPointerId: number | null = null;
  private pointerDownStart = { x: 0, y: 0 };
  private lastTouchPos = { x: 0, y: 0 };

  constructor(container: HTMLElement, onHudUpdate: (snapshot: HudSnapshot) => void) {
    this.container = container;
    this.onHudUpdate = onHudUpdate;
    try {
      const saved = localStorage.getItem(BEST_SCORE_STORAGE_KEY);
      if (saved) this.bestScore = Number(saved) || 0;
    } catch {
      // ignore storage failure
    }

    this.initScene();
    this.resetCityBuildings();
    this.resetNationWalls();
    this.bindEvents();
    this.initAlliedForces();
    this.applyEnvironmentVisuals();
    this.updateTitleCamera(0);
    this.renderer.render(this.scene, this.camera);
    this.emitHud();
    this.startLoop();
  }

  private detectSoftwareGl(): boolean {
    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param) || '');
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      return true;
    }
  }

  private makeThermalSyncCallback(emissiveHex: number, intensity: number): (meshes: THREE.Mesh[]) => void {
    return (meshes: THREE.Mesh[]) => {
      if (!this.thermalActive) return;
      for (const m of meshes) {
        const mat = m.material as THREE.MeshStandardMaterial | undefined;
        if (mat && 'emissive' in mat) {
          mat.emissive.setHex(emissiveHex);
          mat.emissiveIntensity = intensity;
        }
      }
    };
  }

  private initScene(): void {
    this.isSoftwareGl = this.detectSoftwareGl();
    this.sketchfabRegistry = new SketchfabModelRegistry(this.isSoftwareGl);
    void this.sketchfabRegistry.preloadPriorityModels();

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.72;
    const width = Math.max(320, this.container.clientWidth || 1280);
    const height = Math.max(180, this.container.clientHeight || 720);
    this.hardwareProfile = probeDeviceHardware(this.renderer.getContext());
    this.graphicsSettings = loadStoredGraphicsSettings(this.hardwareProfile);
    this.isMobilePerf = this.hardwareProfile.isMobileViewport;
    this.renderer.setPixelRatio(this.graphicsSettings.resolutionScale);
    this.renderer.shadowMap.enabled =
      !this.isSoftwareGl && this.graphicsSettings.shadows !== 'off';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(width, height);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.touchAction = 'none';
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    const textures = createProceduralTextures(maxAniso);
    this.textures = textures;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();
    this.scene.environment = pmrem.fromEquirectangular(textures.envSkyTex).texture;
    pmrem.dispose();

    this.skyRig = buildSkyDome(textures);
    this.scene.add(this.skyRig.group);
    this.scene.fog = new THREE.FogExp2(0xcfe4f5, 0.00024);

    this.camera = new THREE.PerspectiveCamera(60, width / height, 0.15, 8200);
    this.camera.position.copy(this.camPos);
    this.scene.add(this.camera);

    this.droneFeedRT = new THREE.WebGLRenderTarget(256, 144, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
    this.droneFeedCam = new THREE.PerspectiveCamera(58, 256 / 144, 0.6, 2400);

    this.fpRig = buildFirstPersonRig(this.sketchfabRegistry);
    this.fpRig.group.position.set(0.26, -0.2, -0.52);
    this.camera.add(this.fpRig.group);
    this.syncFirstPersonWeaponModel();

    this.hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x4f5a38, 1.05);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff0d4, 2.85);
    this.sunLight.position.set(60, 80, 48);
    this.sunLight.castShadow = !this.isSoftwareGl;
    const shadowSize = this.isSoftwareGl || this.isMobilePerf ? 1024 : 2048;
    this.sunLight.shadow.mapSize.set(shadowSize, shadowSize);
    this.sunLight.shadow.camera.near = 1;
    this.sunLight.shadow.camera.far = 230;
    const d = 76;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.02;
    this.scene.add(this.sunLight);

    const rimLight = new THREE.DirectionalLight(0x7cb8f7, 0.58);
    rimLight.position.set(-50, 35, -65);
    this.scene.add(rimLight);

    this.batteries = buildAirbaseWorld(textures, this.sketchfabRegistry);
    this.scene.add(this.batteries.group);
    this.initNationAirWings();

    this.soldierBatch = createInstancedSoldierBatch(
      MAX_ALLIED_SOLDIERS + 260,
      MAX_ENEMY_SOLDIERS + 40,
      textures,
      this.sketchfabRegistry,
    );
    this.scene.add(this.soldierBatch.group);

    this.fx = new TacticalFxSystem(this.scene);

    const tracerGeo = new THREE.CylinderGeometry(0.055, 0.1, 2.4, 6);
    tracerGeo.rotateX(Math.PI / 2);
    const tracerMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
      const isTracer = i < 46;
      const isBallisticSlot = i >= 104;
      const isHypersonic = (i >= 72 && i < 78) || isBallisticSlot;
      const isEnemyMissile = i >= 78 && i < 104;
      const mesh = isTracer
        ? (() => {
            const g = new THREE.Group();
            g.add(new THREE.Mesh(tracerGeo, tracerMat));
            return g;
          })()
        : buildDetailedMissileMesh(
            isEnemyMissile,
            isHypersonic ? 'hypersonic' : 'standard',
            this.sketchfabRegistry,
          );

      mesh.visible = false;
      this.scene.add(mesh);
      this.projectiles.push({
        active: false,
        fromEnemy: false,
        isMissile: !isTracer,
        isHypersonic,
        isBallistic: false,
        ballisticTimer: 0,
        climbingClear: false,
        isAirDefenseSam: false,
        samClimbTimer: 0,
        isSubmarineMissile: false,
        wasUnderwater: false,
        position: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        targetSpeed: 160,
        damage: 25,
        blastRadius: 4,
        homing: false,
        coldTimer: 0,
        turnRate: 0,
        targetEnemyId: null,
        targetWorldPos: null,
        life: 0,
        smokeTimer: 0,
        mesh,
      });
    }

    this.applyGraphicsSettings(this.graphicsSettings);
    this.renderer.compile(this.scene, this.camera);
  }

  public getHardwareProfile(): HardwareProfile {
    return {
      ...this.hardwareProfile,
      viewportWidth: Math.max(320, this.container.clientWidth || window.innerWidth || 844),
      viewportHeight: Math.max(180, this.container.clientHeight || window.innerHeight || 390),
    };
  }

  public getGraphicsSettings(): GraphicsSettings {
    return { ...this.graphicsSettings };
  }

  public autoTuneGraphicsSettings(): GraphicsSettings {
    const rec = autoRecommendGraphicsSettings(this.getHardwareProfile());
    return this.applyGraphicsSettings(rec);
  }

  public applyGraphicsSettings(partial: Partial<GraphicsSettings>): GraphicsSettings {
    const hw = this.getHardwareProfile();
    const next = sanitizeGraphicsSettings({ ...this.graphicsSettings, ...partial }, hw);
    this.graphicsSettings = next;
    saveGraphicsSettings(next);

    this.renderer.setPixelRatio(next.resolutionScale);
    const w = Math.max(320, this.container.clientWidth || 1280);
    const h = Math.max(180, this.container.clientHeight || 720);
    this.renderer.setSize(w, h, false);

    const viewSpec = VIEW_DISTANCE_METERS[next.viewDistance];
    this.lodDistance = viewSpec.lod;
    this.camera.far = viewSpec.far;
    this.camera.updateProjectionMatrix();
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.density = viewSpec.fog;
    }

    this.renderer.shadowMap.enabled = false;
    this.sunLight.castShadow = false;
    if (this.sunLight.shadow.map) {
      this.sunLight.shadow.map.dispose();
      this.sunLight.shadow.map = null;
    }
    this.fx.setFxScale(next.fxDensity === 'minimal' ? 0.45 : 0.78);
    if (this.screenState === 'title') {
      this.updateTitleCamera(0);
    }
    this.renderer.render(this.scene, this.camera);
    return { ...next };
  }

  private clearGroundForces(): void {
    for (const s of this.groundUnits) {
      if (s.rig) {
        this.scene.remove(s.rig.group);
      }
    }
    this.groundUnits = [];
    this.soldierBatch?.beginFrame();
    this.soldierBatch?.commit();

    for (const t of this.tanks) {
      this.scene.remove(t.rig.group);
    }
    this.tanks = [];
    for (const h of this.humvees) {
      this.scene.remove(h.rig.group);
    }
    this.humvees = [];
    this.alliedMlrsList = [];
    for (const d of this.swarmDrones) {
      this.scene.remove(d.mesh);
    }
    this.swarmDrones = [];
    for (const c of this.cargoPlanes) {
      this.scene.remove(c.mesh);
    }
    this.cargoPlanes = [];
    for (const p of this.paratroopers) {
      this.scene.remove(p.mesh);
    }
    this.paratroopers = [];
    for (const sj of this.sortieJets) {
      this.scene.remove(sj.rig.group);
    }
    this.sortieJets = [];
    for (const m of this.enemyMlrsUnits) {
      this.scene.remove(m.rig.group);
    }
    this.enemyMlrsUnits = [];
    for (const tv of this.convoyTahoes) {
      this.scene.remove(tv.rig.group);
    }
    this.convoyTahoes = [];
    for (const ch of this.convoyHumvees) {
      this.scene.remove(ch.rig.group);
    }
    this.convoyHumvees = [];
    for (const iv of this.intelTransports) {
      this.scene.remove(iv.rig.group);
    }
    this.intelTransports = [];
    for (const suv of this.specialIntelSuvs) {
      this.scene.remove(suv.group);
    }
    this.specialIntelSuvs = [];
    for (const pd of this.pocketDrones) {
      this.scene.remove(pd.mesh);
    }
    this.pocketDrones = [];
    for (const ea of this.enemyAirliftAircraft) {
      this.scene.remove(ea.mesh);
    }
    this.enemyAirliftAircraft = [];
    this.nationPendingEchelons = [];
    this.nationTacticalStates = createInitialNationTacticalStates();
    this.airDefenseAxis = null;
    for (const wr of this.vehicleWrecks) {
      this.scene.remove(wr.group);
    }
    this.vehicleWrecks = [];
    this.fieldCommanderUnitId = null;
    this.prisonInCellsCount = 0;
    this.nextPrisonCellCursor = 0;
    this.isisBlocks = [];
    this.activeFires = [];
    this.delayedBlasts = [];
  }

  private initAirDefenseStates(): void {
    const batteries = this.batteries?.extensions?.airDefenseBatteries ?? [];
    this.airDefenseAxis = null;
    this.airDefenseStates = {};
    for (let i = 0; i < batteries.length; i++) {
      const ad = batteries[i];
      const spec = AIR_DEFENSE_BATTERY_SPECS[i];
      if (spec) {
        ad.worldPos.set(spec.position[0], spec.position[1], spec.position[2]);
        ad.group.position.copy(ad.worldPos);
        ad.group.rotation.y = spec.yaw;
      }
      ad.cooldown = 0;
      ad.recoilOffset = 0;
      ad.chassisPitchRecoil = 0;
      ad.recoilGroup.position.z = 0;
      ad.chassisGroup.rotation.x = 0;
      ad.pitchGroup.rotation.x = ad.baseElevation;
      for (let r = 0; r < ad.railMissiles.length; r++) {
        if (ad.railMissiles[r]) ad.railMissiles[r].visible = true;
        ad.reloadTimers[r] = 0;
      }
      const maxAmmo = Math.max(2, ad.muzzles.length);
      this.airDefenseStates[ad.id] = {
        startDelay: 0,
        waypoints: [],
        waypointIdx: 0,
        destPos: ad.worldPos.clone(),
        targetYaw: spec?.yaw ?? 0,
        moving: false,
        deployed: true,
        stabilizerProgress: 1,
        ammoLoaded: maxAmmo,
        maxAmmo,
        reloadActive: false,
        reloadProgress: 0,
      };
      this.applyAirDefenseRigPose(ad, this.airDefenseStates[ad.id]);
    }
  }

  private applyAirDefenseRigPose(
    ad: (typeof this.batteries.extensions.airDefenseBatteries)[number],
    st: { stabilizerProgress: number; moving: boolean; reloadActive: boolean },
  ): void {
    const p = THREE.MathUtils.clamp(st.stabilizerProgress, 0, 1);
    for (const sl of ad.stabilizerLegs) {
      sl.arm.position.x = THREE.MathUtils.lerp(sl.baseX * 0.44, sl.baseX * 0.78, p);
      sl.leg.position.set(
        THREE.MathUtils.lerp(sl.baseX * 0.62, sl.baseX, p),
        THREE.MathUtils.lerp(1.24, 0.66, p),
        sl.baseZ,
      );
      sl.leg.scale.y = THREE.MathUtils.lerp(0.28, 1.0, p);
      sl.foot.position.set(
        THREE.MathUtils.lerp(sl.baseX * 0.62, sl.baseX, p),
        THREE.MathUtils.lerp(0.92, 0.06, p),
        sl.baseZ,
      );
    }
    if (ad.logisticsTruck) {
      ad.logisticsTruck.visible = true;
      ad.logisticsTruck.position.set(st.moving ? 4.8 : 5.4, 0, st.moving ? 2.4 : 1.6);
    }
    for (const exp of ad.technicalExperts) {
      exp.group.visible = !st.moving;
    }
  }

  private resetCityBuildings(): void {
    const dummy = new THREE.Object3D();
    const colorTmp = new THREE.Color();
    const { bldgInst, crownTowerInst, roofInst, sketchfabLayers } = this.batteries.citySkyscrapers;
    const csTarget = SKETCHFAB_MODELS.city_skyscraper.targetSize;

    this.cityBuildings = CITY_BUILDING_SPECS.map((b, idx) => {
      const mainH = b.h * 0.72;
      const crownH = b.h * 0.28;

      dummy.position.set(b.x, mainH * 0.5, b.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(b.w, mainH, b.d);
      dummy.updateMatrix();
      bldgInst.setMatrixAt(idx, dummy.matrix);
      bldgInst.setColorAt(idx, colorTmp.setHex(b.tone));

      dummy.position.set(b.x, mainH + crownH * 0.5, b.z);
      dummy.scale.set(b.w * 0.74, crownH, b.d * 0.74);
      dummy.updateMatrix();
      crownTowerInst.setMatrixAt(idx, dummy.matrix);
      crownTowerInst.setColorAt(idx, colorTmp.setHex(b.tone));

      dummy.position.set(b.x - 1.2, b.h + 0.9, b.z + 0.8);
      dummy.scale.set(b.w * 0.32, 1.8, b.d * 0.32);
      dummy.updateMatrix();
      roofInst.setMatrixAt(idx * 2, dummy.matrix);

      dummy.position.set(b.x + 1.4, b.h + 2.4, b.z - 0.8);
      dummy.scale.set(0.32, 4.8, 0.32);
      dummy.updateMatrix();
      roofInst.setMatrixAt(idx * 2 + 1, dummy.matrix);

      if (sketchfabLayers && sketchfabLayers.length > 0) {
        dummy.position.set(b.x, 0, b.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(b.w / csTarget[0], b.h / csTarget[1], b.d / csTarget[2]);
        dummy.updateMatrix();
        for (const sfInst of sketchfabLayers) {
          sfInst.setMatrixAt(idx, dummy.matrix);
          sfInst.setColorAt(idx, colorTmp.setHex(b.tone));
        }
      }

      return {
        id: b.id,
        x: b.x,
        z: b.z,
        w: b.w,
        h: b.h,
        d: b.d,
        tone: b.tone,
        hp: Math.round(170 + b.h * 4),
        maxHp: Math.round(170 + b.h * 4),
        tiltX: (b.id % 2 === 0 ? 1 : -1) * 0.065,
        tiltZ: (b.id % 3 === 0 ? 1 : -1) * 0.055,
        collapsed: false,
      };
    });

    bldgInst.instanceMatrix.needsUpdate = true;
    if (bldgInst.instanceColor) bldgInst.instanceColor.needsUpdate = true;
    crownTowerInst.instanceMatrix.needsUpdate = true;
    if (crownTowerInst.instanceColor) crownTowerInst.instanceColor.needsUpdate = true;
    roofInst.instanceMatrix.needsUpdate = true;
    for (const sfInst of sketchfabLayers ?? []) {
      sfInst.instanceMatrix.needsUpdate = true;
      if (sfInst.instanceColor) sfInst.instanceColor.needsUpdate = true;
    }

    // Reset Residential Houses, Grand Mosques, Cover Barriers, and Foreign Ministries/Bases
    this.houseHp = RESIDENTIAL_HOUSE_SPECS.map((h) => Math.round(95 + h.h * 8));
    this.destroyedHouses.clear();
    const ch = this.batteries?.cityHouses;
    if (ch) {
      const lp = new THREE.Object3D();
      const lc = new THREE.Object3D();
      lp.add(lc);
      const setHP = (
        inst: THREE.InstancedMesh,
        index: number,
        hx: number,
        hz: number,
        yaw: number,
        lx: number,
        ly: number,
        lz: number,
        sx: number,
        sy: number,
        sz: number,
        colorHex?: number,
      ) => {
        lp.position.set(hx, 0, hz);
        lp.rotation.set(0, yaw, 0);
        lc.position.set(lx, ly, lz);
        lc.rotation.set(0, 0, 0);
        lc.scale.set(sx, sy, sz);
        lp.updateMatrixWorld(true);
        inst.setMatrixAt(index, lc.matrixWorld);
        if (colorHex !== undefined) inst.setColorAt(index, colorTmp.setHex(colorHex));
      };
      RESIDENTIAL_HOUSE_SPECS.forEach((h, idx) => {
        const yaw = h.yawQuarter * Math.PI * 0.5;
        const style = h.style;
        const baseY = 0.13;
        setHP(ch.houseWallInst, idx, h.x, h.z, yaw, 0, baseY + h.h * 0.5, 0, h.w, h.h, h.d, h.tone);
        const upperH = style === 1 ? 2.4 : style === 3 ? 2.1 : 1.65;
        const upperW = style === 2 ? h.w * 0.68 : style === 3 ? h.w * 0.58 : h.w * 0.48;
        const upperD = style === 2 ? h.d * 0.62 : style === 3 ? h.d * 0.56 : h.d * 0.46;
        const upperX = style === 0 ? -h.w * 0.16 : style === 3 ? h.w * 0.14 : 0;
        const upperZ = style === 1 ? 0 : -h.d * 0.15;
        setHP(ch.houseUpperInst, idx, h.x, h.z, yaw, upperX, baseY + h.h + upperH * 0.5, upperZ, upperW, upperH, upperD, h.tone);
        setHP(ch.houseRoofInst, idx, h.x, h.z, yaw, 0, baseY + h.h + 0.24, 0, h.w + 0.55, 0.46, h.d + 0.55, h.roofTone);
        const porchW = style === 2 ? h.w * 0.52 : h.w * 0.36;
        setHP(ch.housePorchInst, idx, h.x, h.z, yaw, 0, baseY + 2.55, h.d * 0.5 + 0.62, porchW, 0.28, 1.35, h.roofTone);
        setHP(ch.houseDoorFrameInst, idx, h.x, h.z, yaw, 0, baseY + 1.22, h.d * 0.5 + 0.05, 1.78, 2.44, 0.18, 0xffffff);
        setHP(ch.houseDoorInst, idx, h.x, h.z, yaw, 0, baseY + 1.18, h.d * 0.5 + 0.08, 1.42, 2.28, 0.16, 0xffffff);
        const balcY = style === 1 ? baseY + h.h * 0.55 : baseY + h.h - 0.12;
        const balcW = style === 1 || style === 3 ? h.w * 0.55 : h.w * 0.3;
        const balcD = style === 1 || style === 3 ? 1.15 : 0.45;
        setHP(ch.houseBalconyInst, idx, h.x, h.z, yaw, 0, balcY, h.d * 0.5 + balcD * 0.45, balcW, 0.24, balcD, 0xffffff);
        setHP(ch.houseAcInst, idx, h.x, h.z, yaw, h.w * 0.22, baseY + h.h + 0.72, h.d * 0.18, 1.05, 0.74, 0.88, 0xffffff);
        const winBase = idx * 8;
        const winY = style === 1 ? baseY + h.h * 0.72 : baseY + h.h * 0.56;
        const wxOff = h.w * 0.3;
        const wzFace = h.d * 0.5 + 0.06;
        const wxFace = h.w * 0.5 + 0.06;
        const wzOff = h.d * 0.26;
        setHP(ch.houseWinInst, winBase + 0, h.x, h.z, yaw, -wxOff, winY, wzFace, 1.35, 1.32, 0.14, 0xffffff);
        setHP(ch.houseWinInst, winBase + 1, h.x, h.z, yaw, wxOff, winY, wzFace, 1.35, 1.32, 0.14, 0xffffff);
        setHP(ch.houseWinInst, winBase + 2, h.x, h.z, yaw, -wxOff, winY, -wzFace, 1.35, 1.32, 0.14, 0xffffff);
        setHP(ch.houseWinInst, winBase + 3, h.x, h.z, yaw, wxOff, winY, -wzFace, 1.35, 1.32, 0.14, 0xffffff);
        setHP(ch.houseWinInst, winBase + 4, h.x, h.z, yaw, -wxFace, winY, -wzOff, 0.14, 1.32, 1.25, 0xffffff);
        setHP(ch.houseWinInst, winBase + 5, h.x, h.z, yaw, -wxFace, winY, wzOff, 0.14, 1.32, 1.25, 0xffffff);
        setHP(ch.houseWinInst, winBase + 6, h.x, h.z, yaw, wxFace, winY, -wzOff, 0.14, 1.32, 1.25, 0xffffff);
        setHP(ch.houseWinInst, winBase + 7, h.x, h.z, yaw, wxFace, winY, wzOff, 0.14, 1.32, 1.25, 0xffffff);
      });
      for (const inst of [
        ch.houseWallInst,
        ch.houseUpperInst,
        ch.houseRoofInst,
        ch.housePorchInst,
        ch.houseDoorInst,
        ch.houseDoorFrameInst,
        ch.houseBalconyInst,
        ch.houseAcInst,
        ch.houseWinInst,
      ]) {
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      }
    }

    this.mosqueHp = MOSQUE_SPECS.map(() => 240);
    this.destroyedMosques.clear();
    const cm = this.batteries?.cityMosques;
    if (cm) {
      const whiteTint = new THREE.Color(0xffffff);
      const mTarget = SKETCHFAB_MODELS.mosque_building.targetSize;
      MOSQUE_SPECS.forEach((m, idx) => {
        dummy.position.set(m.x, 4.2, m.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(m.w, 8.4, m.d);
        dummy.updateMatrix();
        cm.mHallInst.setMatrixAt(idx, dummy.matrix);
        cm.mHallInst.setColorAt(idx, whiteTint);
        dummy.position.set(m.x, 8.3, m.z);
        dummy.scale.set(5.2, 4.8, 5.2);
        dummy.updateMatrix();
        cm.mDomeInst.setMatrixAt(idx, dummy.matrix);
        cm.mDomeInst.setColorAt(idx, whiteTint);
        const mx = m.x + m.w * 0.42;
        const mz = m.z - m.d * 0.42;
        dummy.position.set(mx, 11, mz);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        cm.mMinaretInst.setMatrixAt(idx, dummy.matrix);
        cm.mMinaretInst.setColorAt(idx, whiteTint);
        dummy.position.set(mx, 23.8, mz);
        dummy.updateMatrix();
        cm.mSpireInst.setMatrixAt(idx, dummy.matrix);
        cm.mSpireInst.setColorAt(idx, whiteTint);
        if (cm.sketchfabLayers.length > 0) {
          dummy.position.set(m.x, 0, m.z);
          dummy.scale.set(m.w / mTarget[0], 1, m.d / mTarget[2]);
          dummy.updateMatrix();
          for (const sf of cm.sketchfabLayers) {
            sf.setMatrixAt(idx, dummy.matrix);
          }
        }
      });
      for (const inst of [cm.mHallInst, cm.mDomeInst, cm.mMinaretInst, cm.mSpireInst, ...cm.sketchfabLayers]) {
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      }
    }

    this.coverHp = COVER_BARRIER_SPECS.map(() => 90);
    this.destroyedCovers.clear();
    const cbRig = this.batteries?.extensions?.coverBarriers;
    if (cbRig) {
      const white = new THREE.Color(0xffffff);
      const sbTarget = SKETCHFAB_MODELS.sandbag_barrier.targetSize;
      COVER_BARRIER_SPECS.forEach((cb, idx) => {
        dummy.position.set(cb.x, 0, cb.z);
        dummy.rotation.set(0, cb.rotY, 0);
        dummy.scale.set(cb.width, 1, 1);
        dummy.updateMatrix();
        cbRig.coverInst.setMatrixAt(idx, dummy.matrix);
        cbRig.coverInst.setColorAt(idx, white);
        if (cbRig.sketchfabLayers.length > 0) {
          dummy.scale.set(cb.width / sbTarget[0], 1, 1);
          dummy.updateMatrix();
          for (const sf of cbRig.sketchfabLayers) {
            sf.setMatrixAt(idx, dummy.matrix);
          }
        }
      });
      cbRig.coverInst.instanceMatrix.needsUpdate = true;
      if (cbRig.coverInst.instanceColor) cbRig.coverInst.instanceColor.needsUpdate = true;
      for (const sf of cbRig.sketchfabLayers) {
        sf.instanceMatrix.needsUpdate = true;
      }
    }

    this.destroyedMinistries.clear();
    this.destroyedBases.clear();
    this.destroyedBuildings.clear();
    this.destroyedEmbassies.clear();
    this.destroyedPalaces.clear();
    this.destroyedNationPalaces.clear();
    this.destroyedInfra.clear();
    for (const nr of this.batteries?.extensions?.nations ?? []) {
      this.nationMinistryHp[nr.id] = 380;
      this.nationBaseHp[nr.id] = 340;
      nr.ministryGroup.scale.set(1, 1, 1);
      nr.ministryGroup.position.y = 0;
      nr.ministryMat.color.setHex(nr.spec.tier === 'luxury_modern' ? 0xcbd5e1 : 0xccb89c);
      nr.milBaseGroup.scale.set(1, 1, 1);
      nr.milBaseGroup.position.y = 0;
      nr.milBaseMat.color.setHex(0x8d8270);
    }
    this.rebuildEffectiveWorldObstacles();
    this.resetSceneryAndBridges();
  }

  private resetSceneryAndBridges(): void {
    this.bridges = createInitialNationBridges();
    this.destroyedNationUrbanCount = 0;
    this.submarine = createInitialSubmarineState();
    this.subDiveAutoTarget = null;
    this.subMissileCd = 0;
    this.intelMapOpen = false;
    this.intelFocusNationId = null;
    this.nationwideDeployActive = false;
    const scenery = this.batteries?.extensions?.scenery;
    if (!scenery) return;
    for (const rig of scenery.bridges) {
      rig.destroyed = false;
      rig.deckGroup.position.y = 0;
      rig.deckGroup.rotation.set(0, 0, 0);
      rig.pylonsGroup.visible = true;
      rig.rubbleGroup.visible = false;
      rig.deckMat.color.setHex(0x9b9589);
    }
    const pool = scenery.urbanPool;
    const dummy = new THREE.Object3D();
    const colorTmp = new THREE.Color();
    pool.buildings.forEach((b, idx) => {
      b.hp = b.maxHp;
      b.stage = 'intact';
      dummy.position.set(b.x, b.h * 0.5, b.z);
      dummy.rotation.set(0, b.yaw, 0);
      dummy.scale.set(b.w, b.h, b.d);
      dummy.updateMatrix();
      pool.bodyInst.setMatrixAt(idx, dummy.matrix);
      pool.bodyInst.setColorAt(idx, colorTmp.setHex(b.toneHex));

      const crownH = b.kind === 'skyscraper' ? b.h * 0.22 : b.kind === 'factory' ? 4.5 : 1.6;
      dummy.position.set(b.x, b.h + crownH * 0.5, b.z);
      dummy.scale.set(b.kind === 'factory' ? b.w * 0.22 : b.w * 0.65, crownH, b.kind === 'factory' ? b.d * 0.22 : b.d * 0.65);
      dummy.updateMatrix();
      pool.crownInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(b.x, b.h * 0.54, b.z);
      dummy.scale.set(b.w * 1.015, b.h * 0.72, b.d * 0.88);
      dummy.updateMatrix();
      pool.winInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(b.x, -4, b.z);
      dummy.scale.set(0.01, 0.01, 0.01);
      dummy.updateMatrix();
      pool.rubbleInst.setMatrixAt(idx, dummy.matrix);
      pool.craterInst.setMatrixAt(idx, dummy.matrix);
    });
    pool.bodyInst.instanceMatrix.needsUpdate = true;
    if (pool.bodyInst.instanceColor) pool.bodyInst.instanceColor.needsUpdate = true;
    pool.crownInst.instanceMatrix.needsUpdate = true;
    pool.winInst.instanceMatrix.needsUpdate = true;
    pool.rubbleInst.instanceMatrix.needsUpdate = true;
    pool.craterInst.instanceMatrix.needsUpdate = true;

    scenery.submarine.group.position.set(this.submarine.x, -this.submarine.depth, this.submarine.z);
    scenery.submarine.group.rotation.set(0, this.submarine.yaw, 0);
  }

  private resetNationWalls(): void {
    this.nationWalls = NATION_WALL_SPECS.map((ws) => ({
      ...ws,
      hp: ws.maxHp,
      destroyed: false,
    }));
    if (this.batteries?.extensions?.nationWalls) {
      for (const wr of this.batteries.extensions.nationWalls) {
        const spec = NATION_SPECS.find((n) => n.id === wr.nationId);
        wr.intactGroup.visible = true;
        wr.rubbleGroup.visible = false;
        wr.intactMat.color.setHex(spec?.tier === 'luxury_modern' ? 0x64748b : 0xb89f78);
      }
    }
    this.rebuildEffectiveWorldObstacles();
  }

  private rebuildEffectiveWorldObstacles(): void {
    const baseObs = buildEffectiveWorldObstacles({
      destroyedBuildings: this.destroyedBuildings,
      destroyedHouses: this.destroyedHouses,
      destroyedMosques: this.destroyedMosques,
      destroyedEmbassies: this.destroyedEmbassies,
      destroyedPalaces: this.destroyedPalaces,
      destroyedNationPalaces: this.destroyedNationPalaces,
      destroyedInfra: this.destroyedInfra,
      destroyedMinistries: this.destroyedMinistries,
      destroyedBases: this.destroyedBases,
      intactNationWalls: this.nationWalls.filter((w) => !w.destroyed),
    });
    this.effectiveWorldObstacles = baseObs;
    this.effectiveVehicleObstacles = [
      ...baseObs,
      ...getTunnelVehicleAvoidObstacles(this.tunnelRoofOpen),
    ];
  }

  private addActiveFire(pos: THREE.Vector3, scale = 1, life = 18): void {
    const cleanPos = pos.clone();
    cleanPos.y = Math.max(0.6, cleanPos.y);
    if (this.activeFires.length >= 24) {
      this.activeFires.shift();
    }
    this.activeFires.push({
      pos: cleanPos,
      scale,
      life,
      timer: 0,
    });
  }

  private initAlliedForces(): void {
    this.clearGroundForces();

    // 1. Strictly 5 Organized City Guards stationed at Presidential Palace Gate & Boulevard Checkpoints
    for (const spec of FRONTLINE_SOLDIER_SLOTS) {
      this.spawnGroundSoldier(
        'ally',
        spec.role,
        new THREE.Vector3(...spec.pos),
        false,
        null,
        Boolean(spec.carryFlag),
        false,
        spec.branch,
      );
    }

    // 2. Active Training Commander stationed strictly inside Southern Desert Mega-Base podium
    this.spawnGroundSoldier(
      'ally',
      'infantry',
      new THREE.Vector3(...FORTIFIED_TRAINING_BASE.trainingCommanderPos),
      false,
      null,
      true,
      false,
      'commander',
    );

    // 3. Organized ~481 Reserve Garrison Soldiers stationed cleanly inside Southern Desert Mega-Base (total ~500+)
    const reserveCountTarget = Math.max(INITIAL_GARRISON_SOLDIERS - FRONTLINE_SOLDIER_SLOTS.length - 1, 480);
    let spawnedReserve = 0;
    const reserveBranches: AlliedForceBranch[] = ['iraq_army', 'pmf', 'ctu', 'iraq_army', 'pmf'];
    const addReserveAt = (rx: number, rz: number) => {
      if (spawnedReserve >= reserveCountTarget) return;
      const carryFlag = spawnedReserve < 28 || spawnedReserve % 14 === 0;
      const branch = reserveBranches[spawnedReserve % reserveBranches.length];
      this.spawnGroundSoldier(
        'ally',
        spawnedReserve % 5 === 0 ? 'sniper' : 'infantry',
        new THREE.Vector3(rx, 0.04, rz),
        false,
        null,
        carryFlag,
        true,
        branch,
      );
      spawnedReserve++;
    };

    // Company A (North-West Parade Plaza): 18 cols x 6 rows = 108
    for (let row = 0; row < 6 && spawnedReserve < reserveCountTarget; row++) {
      for (let col = 0; col < 18 && spawnedReserve < reserveCountTarget; col++) {
        addReserveAt(-340 + col * 3.2, 566 + row * 3.0);
      }
    }
    // Company B (North-East Parade Plaza): 18 cols x 6 rows = 108
    for (let row = 0; row < 6 && spawnedReserve < reserveCountTarget; row++) {
      for (let col = 0; col < 18 && spawnedReserve < reserveCountTarget; col++) {
        addReserveAt(-140 + col * 3.2, 566 + row * 3.0);
      }
    }
    // Company C (North Gate Honor Guard Ranks): 18 cols x 2 rows = 36
    for (let row = 0; row < 2 && spawnedReserve < reserveCountTarget; row++) {
      for (let col = 0; col < 18 && spawnedReserve < reserveCountTarget; col++) {
        addReserveAt(-232 + col * 3.1, 482 + row * 3.0);
      }
    }
    // Company D (Central Training Ground West - behind Parade Stand): 18 cols x 6 rows = 108
    for (let row = 0; row < 6 && spawnedReserve < reserveCountTarget; row++) {
      for (let col = 0; col < 18 && spawnedReserve < reserveCountTarget; col++) {
        addReserveAt(-340 + col * 3.2, 610 + row * 3.0);
      }
    }
    // Company E (Central Training Ground East - behind Parade Stand): 18 cols x 6 rows = 108
    for (let row = 0; row < 6 && spawnedReserve < reserveCountTarget; row++) {
      for (let col = 0; col < 18 && spawnedReserve < reserveCountTarget; col++) {
        addReserveAt(-140 + col * 3.2, 610 + row * 3.0);
      }
    }
    // Company F (South Airbase Assembly Reserve): 18 cols x 4 rows = 72
    for (let row = 0; row < 4 && spawnedReserve < reserveCountTarget; row++) {
      for (let col = 0; col < 18 && spawnedReserve < reserveCountTarget; col++) {
        addReserveAt(-232 + col * 3.1, 735 + row * 3.0);
      }
    }

    // 3b. Secret Underground Bunker Tunnel Reserve Battalion (24 Troops stationed inside subterranean tunnel ready for covert exit)
    const tun = SECRET_UNDERGROUND_TUNNEL;
    for (let ti = 0; ti < 24; ti++) {
      const col = ti % 2 === 0 ? -4.5 : 4.5;
      const tz = tun.hallMaxZ - 26 - Math.floor(ti / 2) * 14;
      const tBranch = reserveBranches[ti % reserveBranches.length];
      this.spawnGroundSoldier(
        'ally',
        ti % 4 === 0 ? 'sniper' : 'infantry',
        new THREE.Vector3(tun.centerX + col, tun.floorY + 0.04, tz),
        false,
        null,
        ti % 6 === 0,
        true,
        tBranch,
      );
      const last = this.groundUnits[this.groundUnits.length - 1];
      if (last) last.isTunnelReserve = true;
    }

    // 4. Opposing Border Guards stationed beside concrete checkpoint booths (never blocking roadway center!)
    for (const spec of NATION_SPECS) {
      const bx = spec.borderPos[0];
      const bz = spec.borderPos[2];
      const sinR = Math.sin(spec.borderRotationY);
      const cosR = Math.cos(spec.borderRotationY);
      // Local +X along border wall; Local +Z normal to border wall
      const rightX = cosR;
      const rightZ = -sinR;
      const normalX = sinR;
      const normalZ = cosR;
      // Orient homeSign toward Iraq center (0, 0)
      const homeSign = normalX * -bx + normalZ * -bz >= 0 ? 1 : -1;

      for (const sideX of [-8.4, 8.4]) {
        const iraqPos = new THREE.Vector3(
          bx + rightX * sideX + normalX * (homeSign * 4.2),
          0.04,
          bz + rightZ * sideX + normalZ * (homeSign * 4.2),
        );
        this.spawnGroundSoldier('ally', 'infantry', iraqPos, false, null, sideX < 0, false, 'iraq_army', true, spec.id);
        const fPos = new THREE.Vector3(
          bx + rightX * sideX - normalX * (homeSign * 4.2),
          0.04,
          bz + rightZ * sideX - normalZ * (homeSign * 4.2),
        );
        this.spawnGroundSoldier('enemy', 'infantry', fPos, false, null, sideX > 0, false, 'iraq_army', true, spec.id);
      }
    }

    // 5. Six Allied M1A2 Main Battle Tanks (2 Frontline + 4 Desert Base Reserve)
    for (const station of ALLIED_TANK_STATIONS) {
      this.spawnTankUnit('ally', new THREE.Vector3(...station));
    }

    // 6. Four Combat Armored Humvees (2 Frontline + 2 Desert Base Reserve)
    for (const hStation of ALLIED_HUMVEE_STATIONS) {
      const rig = buildHumveeUnitRig(
        this.textures?.iraqiFlagTex,
        this.textures?.camoArmorTex,
        this.textures?.armorNormal,
        this.sketchfabRegistry,
      );
      const pos = new THREE.Vector3(...hStation);
      rig.group.position.copy(pos);
      this.scene.add(rig.group);
      this.humvees.push({
        id: this.nextHumveeId++,
        isReserve: pos.z >= FORTIFIED_TRAINING_BASE.minZ - 2,
        reserveDeployed: false,
        hp: HUMVEE_CONFIG.maxHp,
        maxHp: HUMVEE_CONFIG.maxHp,
        position: pos,
        homeSlot: pos.clone(),
        fireCooldown: 0.4,
        alive: true,
        smokeTimer: 0,
        rig,
      });
    }

    // 7. Commandable Allied MLRS Launchers inside Desert Mega-Base
    for (let idx = 0; idx < ALLIED_MLRS_STATIONS.length; idx++) {
      const rig = this.batteries.alliedMlrsUnits[idx];
      if (!rig) continue;
      const st = ALLIED_MLRS_STATIONS[idx];
      rig.group.position.set(st[0], st[1], st[2]);
      rig.group.rotation.set(0, 0, 0);
      rig.yawGroup.rotation.set(0, 0, 0);
      rig.group.visible = true;
      const pos = new THREE.Vector3(st[0], st[1], st[2]);
      this.alliedMlrsList.push({
        id: idx + 1,
        isReserve: pos.z >= FORTIFIED_TRAINING_BASE.minZ - 2,
        reserveDeployed: false,
        hp: ALLIED_MLRS_CONFIG.maxHp,
        maxHp: ALLIED_MLRS_CONFIG.maxHp,
        position: pos,
        homeSlot: pos.clone(),
        fireCooldown: 0.8 + idx * 0.4,
        alive: true,
        smokeTimer: 0,
        rig,
      });
    }

    // 8. Diplomatic & Presidential Escort Convoy (3 Troop-Manned Humvees + 5 Black Armored Tahoes)
    for (let i = 0; i < CONVOY_ESCORT_STAGING.leadHumvees.length; i++) {
      const st = CONVOY_ESCORT_STAGING.leadHumvees[i];
      const rig = buildHumveeUnitRig(
        this.textures?.iraqiFlagTex,
        this.textures?.camoArmorTex,
        this.textures?.armorNormal,
        this.sketchfabRegistry,
      );
      const pos = new THREE.Vector3(...st);
      rig.group.position.copy(pos);
      // Visible armed Presidential Guard / CTU troop seated cleanly inside Humvee roof turret ring (turret.y = 2.04m)
      const gunnerRig = buildSoldierUnitRig(
        'ally',
        'infantry',
        false,
        this.textures?.iraqiFlagTex,
        false,
        this.textures?.blackFlagTex,
        i === 0 ? 'ctu' : 'presidential_guard',
        this.sketchfabRegistry,
      );
      gunnerRig.group.position.set(0, -0.78, 0.14);
      gunnerRig.group.scale.setScalar(0.84);
      rig.turret.add(gunnerRig.group);
      this.scene.add(rig.group);
      this.convoyHumvees.push({
        id: i + 1,
        position: pos,
        homeSlot: pos.clone(),
        yaw: 0,
        rig,
        gunnerRig,
      });
    }

    for (let i = 0; i < CONVOY_ESCORT_STAGING.tahoes.length; i++) {
      const st = CONVOY_ESCORT_STAGING.tahoes[i];
      const rig = buildTahoeSuvRig(this.textures.iraqiFlagTex, this.sketchfabRegistry);
      const pos = new THREE.Vector3(...st);
      rig.group.position.copy(pos);
      this.scene.add(rig.group);
      this.convoyTahoes.push({
        id: i + 1,
        position: pos,
        homeSlot: pos.clone(),
        yaw: 0,
        rig,
      });
    }
    this.convoyPos.copy(this.convoyTahoes[0]?.position ?? new THREE.Vector3(...CONVOY_PARK_HOME_POS));
    this.convoyYaw = 0;

    // 8b. International Intelligence Officers & Armored Detainee Transport Vehicles
    INTEL_STAGING_POSITIONS.officers.forEach((oPos, idx) => {
      this.spawnGroundSoldier(
        'ally',
        idx % 3 === 0 ? 'sniper' : 'infantry',
        new THREE.Vector3(...oPos),
        false,
        null,
        idx % 2 === 0,
        false,
        'intl_intel',
      );
    });
    INTEL_STAGING_POSITIONS.transports.forEach((tPos, idx) => {
      const rig = buildIntelTransportVehicleRig(this.textures?.iraqiFlagTex);
      const homePos = new THREE.Vector3(...tPos);
      rig.group.position.copy(homePos);
      this.scene.add(rig.group);
      this.intelTransports.push({
        id: idx + 1,
        rig,
        homePos,
        position: homePos.clone(),
        yaw: 0,
        state: 'parked',
        carriedPrisonerIds: [],
        targetPos: homePos.clone(),
        doorPause: 0,
      });
    });

    // 8c. Security Cordon Guards at Luxury Prison & All 3 Embassies
    for (const cordonSpec of SECURITY_CORDON_SPECS) {
      cordonSpec.guardPositions.forEach((gPos, gIdx) => {
        this.spawnGroundSoldier(
          'ally',
          gIdx % 3 === 0 ? 'sniper' : 'infantry',
          new THREE.Vector3(...gPos),
          false,
          null,
          gIdx === 0,
          false,
          'presidential_guard',
          true,
          null,
        );
      });
    }

    // 9. ISIS Urban Strongholds Runtime Reset
    this.isisBlocks = ISIS_BLOCK_SPECS.map((spec) => ({
      id: spec.id,
      position: new THREE.Vector3(...spec.position),
      hp: spec.maxHp,
      maxHp: spec.maxHp,
      destroyed: false,
    }));
    for (const ib of this.batteries.extensions.isisBlocks) {
      ib.group.scale.y = 1;
      ib.bodyMat.color.setHex(0x3f3a36);
      ib.flagMesh.visible = true;
    }

    // 10. Reset Heavy Air-Defense Batteries, Ballistic TELs, Luxury Prison & Security Cordons
    this.initAirDefenseStates();
    for (const tel of this.batteries.extensions.ballisticTels) {
      tel.elevProgress = 0;
      tel.recoilOffset = 0;
      tel.reloadTimer = 0;
      tel.hasMissileLoaded = true;
      tel.missileMesh.visible = true;
      tel.erectorPivot.rotation.x = 0;
      tel.chassisGroup.position.set(0, 0, 0);
    }
    if (this.batteries.extensions.luxuryPrison) {
      this.batteries.extensions.luxuryPrison.gateOpenProgress = 0;
      this.batteries.extensions.luxuryPrison.gateDoorL.rotation.y = 0;
      this.batteries.extensions.luxuryPrison.gateDoorR.rotation.y = 0;
    }
    for (const cp of this.batteries.extensions.securityCordonPosts) {
      cp.alertLevel = 'patrol';
      cp.alertLampMat.color.setHex(0x22d3ee);
      cp.barrierArm.rotation.z = 0;
    }

    this.syncSoldierBatchVisuals();
  }

  private spawnHumveeUnit(
    pos: THREE.Vector3,
    isReserve: boolean,
    reserveDeployed = !isReserve,
  ): void {
    const rig = buildHumveeUnitRig(
      this.textures?.iraqiFlagTex,
      this.textures?.camoArmorTex,
      this.textures?.armorNormal,
      this.sketchfabRegistry,
    );
    rig.group.position.copy(pos);
    this.scene.add(rig.group);
    this.humvees.push({
      id: this.nextHumveeId++,
      isReserve,
      reserveDeployed,
      hp: HUMVEE_CONFIG.maxHp,
      maxHp: HUMVEE_CONFIG.maxHp,
      position: pos.clone(),
      homeSlot: pos.clone(),
      fireCooldown: 0.4,
      alive: true,
      smokeTimer: 0,
      rig,
    });
  }

  private spawnGroundSoldier(
    faction: 'ally' | 'enemy',
    role: 'sniper' | 'infantry',
    pos: THREE.Vector3,
    isSleeper = false,
    sleeperTargetEmbassy: EmbassyId | null = null,
    carryFlag = false,
    isReserve = false,
    branch: AlliedForceBranch = 'iraq_army',
    isBorderGuard = false,
    borderNationId: NationId | null = null,
    reserveDeployed = !isReserve,
    enemyProfile: EnemyUnitProfile = 'isis',
  ): GroundSoldierUnit {
    const yaw = faction === 'ally' ? 0 : Math.PI;
    const articulatedCount = this.groundUnits.reduce((acc, u) => acc + (u.rig ? 1 : 0), 0);
    const shouldBuildRig =
      isSleeper ||
      branch === 'commander' ||
      branch === 'intl_intel' ||
      (!isReserve && !isBorderGuard && articulatedCount < 22) ||
      (carryFlag && !isBorderGuard && articulatedCount < 24);

    let rig: SoldierRig | null = null;
    if (shouldBuildRig) {
      rig = buildSoldierUnitRig(
        faction,
        role,
        isSleeper,
        this.textures?.iraqiFlagTex,
        carryFlag,
        this.textures?.blackFlagTex,
        branch,
        this.sketchfabRegistry,
        enemyProfile,
      );
      rig.group.position.copy(pos);
      rig.group.rotation.y = yaw;
      this.scene.add(rig.group);
    }

    const baseHp = isSleeper
      ? BALANCED_SOLDIER_STATS.sleeperHp
      : faction === 'ally'
      ? BALANCED_SOLDIER_STATS.allyHp
      : borderNationId && !isBorderGuard
      ? Math.round(BALANCED_SOLDIER_STATS.enemyHp * (0.85 + getNationSpec(borderNationId).militaryPower * 0.15))
      : BALANCED_SOLDIER_STATS.enemyHp;

    const unit: GroundSoldierUnit = {
      id: this.nextSoldierId++,
      faction,
      branch,
      enemyProfile,
      role,
      isSleeper,
      isReserve,
      reserveDeployed,
      isBorderGuard,
      borderNationId,
      hasFlag: carryFlag,
      yaw,
      sleeperTargetEmbassy,
      hp: baseHp,
      maxHp: baseHp,
      position: pos.clone(),
      homeSlot: pos.clone(),
      fireCooldown: 0.4 + Math.random() * 0.9,
      walkPhase: Math.random() * Math.PI * 2,
      crouchProgress: 0,
      coverState: 'advancing',
      peekTimer: Math.random() * 3.0,
      peekSign: Math.random() > 0.5 ? 1 : -1,
      alive: true,
      dying: false,
      captureStatus: 'active',
      collapseProgress: 0,
      lingerTimer: 0,
      respawnTimer: 0,
      rig,
    };
    this.groundUnits.push(unit);
    return unit;
  }

  private spawnTankUnit(
    faction: 'ally' | 'enemy',
    pos: THREE.Vector3,
    hpScale = 1,
    reserveDeployed?: boolean,
    nationId?: NationId,
  ): void {
    const rig = buildTankUnitRig(
      faction,
      this.textures?.camoArmorTex,
      this.textures?.armorNormal,
      this.textures?.iraqiFlagTex,
      this.sketchfabRegistry,
      faction === 'enemy' ? this.makeThermalSyncCallback(0xfb923c, 1.2) : this.makeThermalSyncCallback(0x38bdf8, 0.36),
    );
    rig.group.position.copy(pos);
    rig.group.rotation.y = faction === 'ally' ? 0 : Math.PI;
    if (this.thermalActive && faction === 'enemy') {
      for (const m of rig.bodyMeshes) {
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.emissive.setHex(0xfb923c);
        mat.emissiveIntensity = 1.2;
      }
    }
    this.scene.add(rig.group);
    const maxHp = Math.round((faction === 'ally' ? 380 : 280) * hpScale);
    const isRes = faction === 'ally' && pos.z >= FORTIFIED_TRAINING_BASE.minZ - 2;
    this.tanks.push({
      id: this.nextTankId++,
      faction,
      nationId,
      isReserve: isRes,
      reserveDeployed: reserveDeployed ?? !isRes,
      hp: maxHp,
      maxHp,
      position: pos.clone(),
      homeSlot: pos.clone(),
      fireCooldown: 1.5 + Math.random() * 1.5,
      alive: true,
      wreckTimer: 0,
      smokeTimer: 0,
      stuckTimer: 0,
      stuckBiasSign: this.nextTankId % 2 === 0 ? 1 : -1,
      rig,
    });
  }

  private bindEvents(): void {
    const dom = this.renderer.domElement;

    const onResize = () => {
      if (this.destroyed) return;
      const w = Math.max(320, this.container.clientWidth || 1280);
      const h = Math.max(180, this.container.clientHeight || 720);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
      if (this.screenState === 'title') {
        this.updateTitleCamera(0);
      }
      this.renderer.render(this.scene, this.camera);
    };

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(onResize);
      this.resizeObserver.observe(this.container);
    }
    window.addEventListener('resize', onResize);

    const onPointerDown = (e: PointerEvent) => {
      this.audio.unlock(true);
      if (this.screenState !== 'playing') return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl && targetEl.closest('button, [data-hud-interactive="true"]')) {
        return;
      }
      if (e.button === 2) {
        if (this.nukeTargetingActive) {
          this.nukeTargetingActive = false;
          this.fx.setNukeTargetMarker(false, 0, 0);
          this.emitHud();
        } else {
          this.toggleZoom();
        }
        return;
      }
      if (this.activeLookPointerId === null) {
        this.activeLookPointerId = e.pointerId;
        this.touchDragging = true;
        this.pointerDownStart = { x: e.clientX, y: e.clientY };
        this.lastTouchPos = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (
        this.screenState !== 'playing' ||
        !this.touchDragging ||
        e.pointerId !== this.activeLookPointerId
      ) {
        return;
      }
      const dx = e.clientX - this.lastTouchPos.x;
      const dy = e.clientY - this.lastTouchPos.y;
      this.lastTouchPos = { x: e.clientX, y: e.clientY };

      const sens = this.isZoomed ? 0.0026 : 0.0056;
      if (this.combatMode === 'air') {
        this.jetYaw -= dx * 0.0042;
        this.jetPitch = THREE.MathUtils.clamp(this.jetPitch - dy * 0.0032, -0.58, 0.65);
      } else {
        this.targetYaw -= dx * sens;
        this.targetPitch = THREE.MathUtils.clamp(this.targetPitch - dy * sens, -0.68, 1.46);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerId === this.activeLookPointerId) {
        const moved = Math.hypot(
          e.clientX - this.pointerDownStart.x,
          e.clientY - this.pointerDownStart.y,
        );
        if (this.screenState === 'playing' && this.nukeTargetingActive && moved < 9) {
          this.aimNukeAtScreenPoint(e.clientX, e.clientY);
        }
        this.touchDragging = false;
        this.activeLookPointerId = null;
      }
    };

    const onWindowBlur = () => {
      this.touchDragging = false;
      this.activeLookPointerId = null;
      this.fireHeld = false;
      this.keysHeld.clear();
    };

    const onContextMenu = (e: MouseEvent) => e.preventDefault();

    const onKeyDown = (e: KeyboardEvent) => {
      const targetTag = (e.target as HTMLElement | null)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') {
        return;
      }
      this.audio.unlock(true);
      this.keysHeld.add(e.code);
      if (this.screenState !== 'playing') return;

      if (e.code === 'Space') {
        e.preventDefault();
        if (this.combatMode === 'submarine') {
          this.fireSubmarineMissile();
        } else {
          this.fireHeld = true;
        }
      } else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyJ') {
        this.jump();
      } else if (e.code === 'KeyZ') {
        this.toggleZoom();
      } else if (e.code === 'KeyO') {
        this.cycleBinoculars();
      } else if (e.code === 'KeyT') {
        this.cycleTimeOfDay();
      } else if (e.code === 'KeyY') {
        this.cycleWeather();
      } else if (e.code === 'KeyX') {
        this.toggleThermal();
      } else if (e.code === 'KeyB') {
        this.toggleTankMode();
      } else if (e.code === 'KeyI') {
        this.toggleIntelMap();
      } else if (e.code === 'KeyR') {
        this.toggleWeaponHolster();
      } else if (e.code === 'KeyH') {
        this.issueTankOrder('strike', true);
      } else if (e.code === 'KeyC') {
        if (this.combatMode === 'convoy') {
          this.toggleConvoyMode();
        } else if (
          this.combatMode === 'ground' &&
          (this.paradeSeated || isNearParadeStand(this.playerPos.x, this.playerPos.z))
        ) {
          this.toggleParadeSeat();
        } else if (
          this.combatMode === 'ground' &&
          (this.foreignSeatedNation !== null ||
            isNearForeignPalaceChair(this.playerPos.x, this.playerPos.z) !== null)
        ) {
          this.toggleForeignPalaceSeat();
        } else if (this.combatMode === 'ground' && (this.hqSeated || isNearHqDesk(this.playerPos.x, this.playerPos.z))) {
          this.toggleHqSeat();
        } else if (this.combatMode === 'ground' && this.isPlayerNearConvoy()) {
          this.toggleConvoyMode();
        } else {
          this.issueTankOrder('move', true);
        }
      } else if (e.code === 'KeyQ' && this.combatMode === 'tank') {
        this.deployTankSmokeScreen();
      } else if (e.code === 'KeyE' && this.combatMode !== 'submarine') {
        const idx = WEAPON_ORDER.indexOf(this.activeWeapon);
        this.selectWeapon(WEAPON_ORDER[(idx + 1) % WEAPON_ORDER.length]);
      } else if (e.code === 'KeyF') {
        this.fireBatterySalvo();
      } else if (e.code === 'KeyG') {
        if (this.combatMode === 'ground' || this.combatMode === 'tank') {
          this.launchFighterTakeoff(this.selectedJet);
        } else if (this.combatMode !== 'submarine') {
          this.initiateCarrierLanding();
        }
      } else if (e.code === 'KeyV' && this.combatMode !== 'ground') {
        if (this.combatMode === 'air' || this.combatMode === 'takeoff' || this.combatMode === 'landing') {
          this.initiateCarrierLanding();
        } else {
          this.returnToGroundDefense();
        }
      } else if (e.code === 'KeyN') {
        this.launchNuclearStrike();
      } else if (e.code === 'Digit1') {
        this.selectWeapon('rifle');
      } else if (e.code === 'Digit2') {
        this.selectWeapon('manpads');
      } else if (e.code === 'Digit3') {
        this.selectWeapon('heavy_aa');
      } else if (e.code === 'Digit4') {
        this.selectWeapon('patriot');
      } else if (e.code === 'Digit5') {
        this.selectWeapon('thaad');
      } else if (e.code === 'Digit6') {
        this.selectWeapon('s400');
      } else if (e.code === 'Digit7') {
        this.selectWeapon('hq9');
      } else if (e.code === 'Digit8') {
        this.selectWeapon('laser');
      } else if (e.code === 'Digit9') {
        this.selectWeapon('hypersonic');
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      this.keysHeld.delete(e.code);
      if (e.code === 'Space') {
        this.fireHeld = false;
      }
    };

    this.container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('blur', onWindowBlur);
    dom.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    this.unbindListeners = () => {
      this.resizeObserver?.disconnect();
      window.removeEventListener('resize', onResize);
      this.container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('blur', onWindowBlur);
      dom.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }

  private unbindListeners: () => void = () => {};

  // ---- PUBLIC CONTROLS ----

  public startNewMission(fromUserGesture = true): void {
    this.audio.unlock(fromUserGesture);
    this.clearEnemies();
    this.clearProjectiles();

    this.screenState = 'playing';
    this.combatMode = 'ground';
    if (this.playerJetRig) {
      this.scene.remove(this.playerJetRig.group);
      this.playerJetRig = null;
    }
    if (this.playerTankRig) {
      this.scene.remove(this.playerTankRig.group);
      this.playerTankRig = null;
    }
    this.batteries.parkedJets.stealth_jet.visible = true;
    this.batteries.parkedJets.ru_jet.visible = true;

    // Reset embassies, 13 nations, palaces, city buildings, and strategic infrastructure to 100% calm peace
    this.embassies = createInitialEmbassies();
    this.embassyDefensePools = createInitialEmbassyDefensePools();
    this.nations = createInitialNations();
    this.infra = createInitialInfrastructure();
    this.activeFires = [];
    this.delayedBlasts = [];
    this.advisorsBriefingText = null;
    this.fx.clearBattlefieldMarks();
    this.resetCityBuildings();
    this.resetNationWalls();
    for (const rig of this.batteries.embassies) {
      const wallColor =
        rig.id === 'us_embassy' ? 0xd8dee9 : rig.id === 'ru_embassy' ? 0xe5d8c8 : 0xdccbb4;
      rig.facadeMat.color.setHex(wallColor);
      rig.group.scale.y = 1;
    }
    for (const pRig of this.batteries.palaces) {
      const wallColor =
        pRig.id === 'us_embassy' ? 0xd8dee9 : pRig.id === 'ru_embassy' ? 0xe5d8c8 : 0xdccbb4;
      pRig.facadeMat.color.setHex(wallColor);
      pRig.group.scale.y = 1;
      pRig.presidentGroup.visible = true;
    }
    for (const nr of this.batteries.extensions.nations) {
      nr.palaceGroup.scale.y = 1;
      nr.palaceMat.color.setHex(nr.spec.tier === 'luxury_modern' ? 0xf8fafc : nr.spec.secondaryHex);
      nr.presidentGroup.visible = true;
      nr.presidentGroup.position.set(PRESIDENT_STAND_POS.x, 0.24, PRESIDENT_STAND_POS.z);
      nr.presidentGroup.rotation.y = 0;
      nr.presidentRig.phase = 'hall_stand';
      nr.presidentRig.x = PRESIDENT_STAND_POS.x;
      nr.presidentRig.z = PRESIDENT_STAND_POS.z;
      nr.presidentRig.yaw = 0;
      nr.presidentRig.walkPhase = 0;
      nr.presidentRig.seatedPose = false;
      nr.presidentRig.gesturing = false;
      nr.presidentRig.hipRoot.position.y = 0.88;
      nr.presidentRig.leftLegPivot.rotation.x = 0;
      nr.presidentRig.rightLegPivot.rotation.x = 0;
      nr.presidentRig.leftArmPivot.rotation.set(0, 0, 0);
      nr.presidentRig.rightArmPivot.rotation.set(0, 0, 0);
      nr.palaceDoorAngle = 0;
      nr.ministryDoorAngle = 0;
      nr.palaceDoorL.rotation.y = 0;
      nr.palaceDoorR.rotation.y = 0;
      nr.ministryDoorL.rotation.y = 0;
      nr.ministryDoorR.rotation.y = 0;
      nr.borderGateArm.rotation.z = 0;
      nr.ammoDepotGroup.scale.y = 1;
      nr.ammoDepotMat.color.setHex(0x4a5568);
      nr.reserveHqGroup.scale.y = 1;
      nr.mainCommanderGroup.visible = true;
      nr.reserveCommanderGroup.visible = true;
    }
    for (const ts of this.batteries.extensions.desertTunnels) {
      ts.phase = 'retracted';
      ts.phaseTimer = 0;
      ts.doorProgress = 0;
      ts.emergeProgress = 0;
      ts.elevateProgress = 0;
      ts.smokeCooldown = 0;
      ts.blastLid.rotation.x = 0;
      ts.erectorCarriage.position.set(0, -5.8, 14.5);
      ts.launcherPivot.rotation.x = Math.PI / 2;
    }
    for (const hm of this.batteries.extensions.hqDamageMeshes) {
      hm.visible = false;
    }
    for (const iRig of this.batteries.infraRigs) {
      const baseColor =
        iRig.id === 'power_plant'
          ? 0x8b8e94
          : iRig.id === 'comms_radar'
          ? 0x64748b
          : iRig.id === 'fuel_depot'
          ? 0xd6d3d1
          : 0x9ca3af;
      iRig.bodyMat.color.setHex(baseColor);
      iRig.group.scale.y = 1;
    }

    this.secretSites = createInitialSecretSites();
    for (const sr of this.batteries.secretSites) {
      sr.group.scale.y = 1;
      sr.bodyMat.color.setHex(0x3b3834);
      sr.beaconMesh.visible = false;
    }
    this.batteries.hqMarbleMat.color.setHex(0xdfd8cb);
    this.batteries.hqLight.intensity = 3.8;
    this.batteries.intelLight.intensity = 4.4;

    this.warDeclared = false;
    this.warElapsedSec = 0;
    this.weaponHolstered = false;
    this.holsterLerp = 0;
    this.reservesMobilized = false;
    this.playerMissileAuthorized = false;
    this.missileAuthorizeTimer = 0;
    this.missileAuthMode = 'all';
    this.commanderOrder = 'advance';
    this.lastCordonHostileShotTime = -999;
    this.convoyDriveMode = 'manual';
    this.convoyDestination = 'ae';
    this.convoyWaypointIdx = 0;
    this.convoyWaypointNation = null;
    this.convoySpeed = 0;
    this.convoyPos.set(...CONVOY_PARK_HOME_POS);
    this.poetryTrackIndex = 0;
    this.audio.stopConvoyPoetry();
    this.activePresidentNation = null;
    this.foreignSeatedNation = null;
    this.presidentTalkTimer = 0;
    this.presidentTalkNation = null;
    this.foreignSamTimer = 0;
    this.isisInsurgentTimer = 4.5;
    this.squadOrder = 'follow';
    this.directReserveOrder = false;
    this.tankOrder = DEFAULT_TANK_ORDER;
    this.tankTargetPoint = null;
    this.tunnelRoofOpen = false;
    if (this.batteries?.extensions?.tunnelComplex) {
      this.batteries.extensions.tunnelComplex.roofOpenProgress = 0;
    }
    this.bombardmentCoverTimer = 0;
    this.timeOfDay = 'day';
    this.weather = 'clear';
    this.thermalActive = false;
    this.ewJamTimer = 0;
    this.hqSeated = false;
    this.paradeSeated = false;
    this.paradeMode = 'infantry_march';
    this.paradeActive = false;
    this.paradeCustomConfig = { ...DEFAULT_PARADE_CUSTOM_CONFIG };
    this.paradeTime = 0;
    this.ballisticSalvoRemaining = 0;
    this.designatedStrikeTarget = null;
    this.fx.setStrikeTargetMarker(false, 0, 0);
    this.captureSectors = createInitialCaptureSectors();
    this.arrestedCount = 0;
    this.arrestOrderTimer = 0;
    for (const rig of Object.values(this.batteries.extensions.captureSectorRigs)) {
      rig.ringMesh.visible = false;
      rig.ringMat.color.setHex(0xf59e0b);
      rig.flagGroup.visible = false;
    }
    this.clearIntelDrones();
    this.intelDroneMonitorOpen = false;
    this.selectedIntelDroneIdx = 0;
    this.listeningActive = false;
    this.truceTimer = 0;
    this.truceCooldown = 0;
    this.moraleBoostTimer = 0;
    this.hqIntegrity = OUR_HQ_COMPLEX.maxIntegrity;
    this.hqDoorAngleFront = 0;
    this.hqDoorAngleInner = 0;
    this.intelMapTimer = 0;
    this.listenPingTimer = 0;
    this.hqLightFlickerTimer = 0;
    this.hqSamTimer = 0;
    this.reserveSamTimer = 0;
    this.reserveSamCycle = 0;
    this.nukeCooldown = 0;
    this.nukeFlashTimer = 0;
    this.nukeTargetingActive = false;
    this.nukeTargetPoint.set(0, 0, -148);
    if (this.activeNuclearIcbm) {
      this.scene.remove(this.activeNuclearIcbm.mesh);
      this.activeNuclearIcbm = null;
    }
    this.fx.setNukeTargetMarker(false, 0, 0);
    this.sleeperCooldown = 0;
    this.trainingSpawnTimer = 6.0;
    this.embassyTurretTimer = 1.6;
    this.supportCooldowns = {
      joint_strike: 0,
      reinforce_50: 0,
      swarm_drones: 0,
      paratroopers: 0,
      ew_jam: 0,
      naval_barrage: 0,
      artillery_barrage: 0,
      desert_tunnels: 0,
    };

    this.baseHp = MAX_BASE_HP;
    this.credits = 12500;
    this.score = 0;
    this.kills = 0;
    this.elapsedTime = 0;
    this.upgrades = createInitialUpgrades();
    this.activeWeapon = 'rifle';
    this.activeFirearm = 'ak47';
    this.firearmCooldown = 0;
    this.firearmReloadTimer = 0;
    this.branchFilter = 'all';
    this.embassyDefensePools = createInitialEmbassyDefensePools();
    this.activeFlight = null;
    this.activeFlightOriginSpec = null;
    this.activeFlightDestSpec = null;
    this.currentArrivalNationId = null;
    this.presidentPhoneOpen = false;
    this.presidentPhoneNationId = null;
    this.presidentPhoneMessages = [];
    this.presidentPendingTransfer = null;
    this.presidentPhoneLoading = false;
    this.presidentPhoneError = null;
    this.isZoomed = false;
    this.binocularStage = 0;
    this.watchingForeignParadeNation = null;
    this.strategicAlliedManpower = MAX_STRATEGIC_FORCE_POOL;
    this.squadBriefingOpen = false;
    this.empDisruptionTimer = 0;
    this.legionReplenishTimer = 0;
    this.foreignSalvoWaveIdx = 0;
    this.seekerCandidateId = null;
    this.seekerLockProgress = 0;
    this.lockedTarget = null;
    this.trauma = 0;
    this.retaliationSpawnTimer = 0;
    this.nationTacticalStates = createInitialNationTacticalStates();
    this.nationPendingEchelons = [];
    for (const ea of this.enemyAirliftAircraft) {
      this.scene.remove(ea.mesh);
    }
    this.enemyAirliftAircraft = [];
    this.initAirDefenseStates();

    this.playerTankHp = PLAYER_TANK_CONFIG.maxHp;
    this.playerTankCannonCd = 0;
    this.playerTankCoaxCd = 0;
    this.smokeScreenCd = 0;
    this.playerTankPos.set(0, 0.04, -14);
    this.playerTankHullYaw = 0;
    this.playerTankTurretYaw = 0;

    // Player starts outdoors facing -Z toward city & embassies, with Our Embassy right behind (+Z)
    this.playerFootY = 0;
    this.playerVelY = 0;
    this.isGrounded = true;
    this.playerPos.set(0, 1.72, 4);
    this.aimYaw = 0;
    this.aimPitch = 0.04;
    this.targetYaw = 0;
    this.targetPitch = 0.04;
    this.camPos.copy(this.playerPos);

    for (const w of WEAPON_ORDER) {
      const stats = getWeaponStats(w, this.upgrades);
      this.weaponMag[w] = stats.magSize;
      this.weaponCooldowns[w] = 0;
      this.reloadTimers[w] = 0;
    }
    this.firearmMag = createInitialFirearmMag(this.upgrades);

    this.initAlliedForces();
    this.applyEnvironmentVisuals();
    this.syncFirstPersonWeaponModel();
    this.camera.fov = 60;
    this.camera.far = VIEW_DISTANCE_METERS[this.graphicsSettings.viewDistance].far;
    this.camera.updateProjectionMatrix();
    this.emitHud();
  }

  public setPaused(paused: boolean): void {
    if (this.screenState === 'title') return;
    this.screenState = paused ? 'paused' : 'playing';
    this.fireHeld = false;
    this.touchDragging = false;
    this.activeLookPointerId = null;
    this.emitHud();
  }

  public returnToTitle(): void {
    this.clearEnemies();
    this.clearProjectiles();
    this.screenState = 'title';
    this.combatMode = 'ground';
    this.thermalActive = false;
    this.poetryTrackIndex = 0;
    this.audio.stopConvoyPoetry();
    if (this.playerJetRig) {
      this.scene.remove(this.playerJetRig.group);
      this.playerJetRig = null;
    }
    if (this.playerTankRig) {
      this.scene.remove(this.playerTankRig.group);
      this.playerTankRig = null;
    }
    this.warDeclared = false;
    this.warElapsedSec = 0;
    this.weaponHolstered = false;
    this.reservesMobilized = false;
    this.directReserveOrder = false;
    this.ballisticSalvoRemaining = 0;
    this.designatedStrikeTarget = null;
    this.fx.setStrikeTargetMarker(false, 0, 0);
    this.captureSectors = createInitialCaptureSectors();
    this.arrestedCount = 0;
    this.arrestOrderTimer = 0;
    this.clearIntelDrones();
    this.intelDroneMonitorOpen = false;
    this.selectedIntelDroneIdx = 0;
    this.hqSeated = false;
    this.paradeSeated = false;
    this.paradeMode = 'infantry_march';
    this.paradeActive = false;
    this.paradeCustomConfig = { ...DEFAULT_PARADE_CUSTOM_CONFIG };
    this.paradeTime = 0;
    this.listeningActive = false;
    this.truceTimer = 0;
    this.truceCooldown = 0;
    this.moraleBoostTimer = 0;
    this.hqIntegrity = OUR_HQ_COMPLEX.maxIntegrity;
    this.secretSites = createInitialSecretSites();
    this.nations = createInitialNations();
    this.activePresidentNation = null;
    this.foreignSeatedNation = null;
    this.presidentTalkTimer = 0;
    this.presidentTalkNation = null;
    this.tankOrder = DEFAULT_TANK_ORDER;
    this.tankTargetPoint = null;
    this.bombardmentCoverTimer = 0;
    this.embassies = createInitialEmbassies();
    this.infra = createInitialInfrastructure();
    this.fx.clearBattlefieldMarks();
    this.hqLightFlickerTimer = 0;
    this.reserveSamTimer = 0;
    this.reserveSamCycle = 0;
    this.convoyWaypointIdx = 0;
    this.convoyWaypointNation = null;
    this.embassyDefensePools = createInitialEmbassyDefensePools();
    this.activeFlight = null;
    this.activeFlightOriginSpec = null;
    this.activeFlightDestSpec = null;
    this.currentArrivalNationId = null;
    this.presidentPhoneLoading = false;
    this.presidentPhoneError = null;
    this.tunnelRoofOpen = false;
    if (this.batteries?.extensions?.tunnelComplex) {
      this.batteries.extensions.tunnelComplex.roofOpenProgress = 0;
    }
    this.resetCityBuildings();
    this.resetNationWalls();
    this.fpRig.group.visible = false;
    this.initAlliedForces();
    this.applyEnvironmentVisuals();
    this.emitHud();
  }

  public cycleTimeOfDay(): void {
    this.audio.unlock(true);
    const order: TimeOfDay[] = ['day', 'sunset', 'night'];
    this.timeOfDay = order[(order.indexOf(this.timeOfDay) + 1) % order.length];
    this.applyEnvironmentVisuals();
    this.audio.playUiClick();
    this.emitHud();
  }

  public cycleWeather(): void {
    this.audio.unlock(true);
    const order: WeatherType[] = ['clear', 'fog', 'rain', 'storm'];
    this.weather = order[(order.indexOf(this.weather) + 1) % order.length];
    this.applyEnvironmentVisuals();
    this.audio.playUiClick();
    if (this.weather === 'storm') {
      this.audio.playThunder();
    }
    this.emitHud();
  }

  public triggerSupportOp(op: SupportOpId): void {
    if (this.screenState !== 'playing' || this.supportCooldowns[op] > 0) return;
    this.audio.unlock(true);
    this.supportCooldowns[op] = SUPPORT_OP_COOLDOWNS[op];

    if (op === 'joint_strike') {
      this.launchJointStrike();
    } else if (op === 'reinforce_50') {
      this.deploy50Soldiers();
    } else if (op === 'swarm_drones') {
      this.launchSwarmDrones();
    } else if (op === 'paratroopers') {
      this.launchParatrooperDrop();
    } else if (op === 'ew_jam') {
      this.ewJamTimer = 10;
      this.audio.playEwJammer();
      for (const p of this.projectiles) {
        if (p.active && p.fromEnemy) {
          p.velocity.x += (Math.random() - 0.5) * 45;
          p.velocity.y += (Math.random() - 0.5) * 20;
        }
      }
      for (const e of this.enemies) {
        e.windupTimer = 0;
        e.rig.telegraphRing.visible = false;
      }
    } else if (op === 'naval_barrage') {
      this.launchNavalBarrage();
    } else if (op === 'artillery_barrage') {
      this.launchArtilleryBarrage();
    } else if (op === 'desert_tunnels') {
      this.launchDesertTunnelStrike();
    }
    this.emitHud();
  }

  public activateSleeperCell(): void {
    if (this.screenState !== 'playing' || this.sleeperCooldown > 0) return;
    this.audio.unlock(true);
    this.sleeperCooldown = SLEEPER_CELL_COOLDOWN;
    this.audio.playSleeperAmbush();

    const targetEmb =
      this.embassies.find((e) => e.atWar) ||
      this.embassies[1] ||
      this.embassies[0];
    const spec = EMBASSY_SPECS.find((s) => s.id === targetEmb.id) ?? EMBASSY_SPECS[0];

    // Covert sleeper strike immediately triggers retaliation & breaches target embassy perimeter
    const atkRes = applyEmbassyAttack(this.embassies, spec.id, 65, 'embassy');
    this.embassies = atkRes.nextEmbassies;
    this.warDeclared = atkRes.anyWarDeclared;
    this.updateEmbassyDamageVisual(spec.id);
    if (atkRes.newlyDeclaredWar) this.onNewWarDeclared(spec.id);

    // Spawn 8 elite Sleeper Cell Commandos surrounding the target embassy/palace flanks!
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const sx = spec.position[0] + Math.cos(ang) * 19;
      const sz = spec.position[2] + Math.sin(ang) * 15;
      const pos = new THREE.Vector3(sx, 0.04, sz);
      this.spawnGroundSoldier(
        'ally',
        i % 3 === 0 ? 'sniper' : 'infantry',
        pos,
        true,
        spec.id,
      );
      this.fx.spawnFireGlow(new THREE.Vector3(sx, 1.2, sz), 0xf97316, 1.2, 3.0, 0.28, 2.0);
    }
    this.emitHud();
  }

  private ensureFieldCommander(spawnPos?: THREE.Vector3): GroundSoldierUnit {
    const existing = this.groundUnits.find(
      (u) => u.faction === 'ally' && u.alive && !u.dying && u.isFieldCommander,
    );
    if (existing) {
      if (spawnPos) existing.homeSlot.copy(spawnPos);
      return existing;
    }
    const pos =
      spawnPos ??
      new THREE.Vector3(
        FORTIFIED_TRAINING_BASE.centerX,
        0.04,
        FORTIFIED_TRAINING_BASE.gateZ + 4,
      );
    const cmd = this.spawnGroundSoldier(
      'ally',
      'infantry',
      pos,
      false,
      null,
      true,
      true,
      'commander',
      false,
      null,
      true,
    );
    cmd.isFieldCommander = true;
    this.fieldCommanderUnitId = cmd.id;
    return cmd;
  }

  public setCommanderOrder(order: CommanderTacticalOrder): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.commanderOrder = order;
    if (order === 'advance') {
      this.squadOrder = 'advance';
    }
    this.ensureFieldCommander();
    this.audio.playUiClick();
    this.emitHud();
  }

  public authorizeManualMissileStrike(
    mode: 'air_defense' | 'ballistic' | 'all' = 'all',
  ): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.playerMissileAuthorized = true;
    this.missileAuthorizeTimer = 24.0;
    this.missileAuthMode = mode;
    if (mode === 'air_defense' || mode === 'all') {
      this.hqSamTimer = Math.min(this.hqSamTimer, 0.15);
      this.reserveSamTimer = Math.min(this.reserveSamTimer, 0.15);
      for (const ad of this.batteries.extensions.airDefenseBatteries) {
        if (ad.kind !== 'tracked_mlrs_heavy') ad.cooldown = Math.min(ad.cooldown, 0.15);
      }
    }
    if (mode === 'ballistic' || mode === 'all') {
      for (const tel of this.batteries.extensions.ballisticTels) {
        if (tel.hasMissileLoaded && tel.elevProgress < 0.45) {
          tel.elevProgress = 0.45;
        }
      }
      for (const ad of this.batteries.extensions.airDefenseBatteries) {
        if (ad.kind === 'tracked_mlrs_heavy') ad.cooldown = Math.min(ad.cooldown, 0.15);
      }
      for (const m of this.alliedMlrsList) {
        if (m.alive) m.fireCooldown = Math.min(m.fireCooldown, 0.15);
      }
      if (this.ballisticSalvoRemaining <= 0) {
        this.launchDesertTunnelStrike(this.ballisticLaunchCount);
      }
    }
    this.audio.playUiClick();
    this.emitHud();
  }

  public deployAirDefenseAxis(axis: AirDefenseAxis): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const batteries = this.batteries.extensions.airDefenseBatteries;
    if (batteries.length === 0) return;

    const plans = planCardinalAirDefenseDeployments(axis, batteries.length);
    this.airDefenseAxis = axis;
    for (let i = 0; i < batteries.length; i++) {
      const ad = batteries[i];
      const plan = plans[i];
      const prev = this.airDefenseStates[ad.id];
      const safeDest = resolveCircleObstacleCollision(
        plan.destX,
        plan.destZ,
        4.4,
        this.effectiveWorldObstacles,
      );
      this.airDefenseStates[ad.id] = {
        startDelay: plan.deployDelaySec,
        waypoints: plan.waypoints.map((wp) =>
          resolveCircleObstacleCollision(wp.x, wp.z, 4.2, this.effectiveWorldObstacles),
        ),
        waypointIdx: 0,
        destPos: new THREE.Vector3(safeDest.x, 0.04, safeDest.z),
        targetYaw: plan.facingYaw,
        moving: false,
        deployed: false,
        stabilizerProgress: prev?.stabilizerProgress ?? 1,
        ammoLoaded: prev?.ammoLoaded ?? Math.max(2, ad.muzzles.length),
        maxAmmo: prev?.maxAmmo ?? Math.max(2, ad.muzzles.length),
        reloadActive: prev?.reloadActive ?? false,
        reloadProgress: prev?.reloadProgress ?? 0,
      };
    }
    this.audio.playConvoyHorn();
    this.emitHud();
  }

  public dispatchIntlIntelSquad(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.arrestOrderTimer = 5.0;

    // Detain surrendering or weakened enemies so Intl Intel officers & vans transport them to Luxury Prison
    let queued = 0;
    for (const u of this.groundUnits) {
      if (u.faction !== 'enemy' || !u.alive || u.dying) continue;
      if (u.detaineeStage && u.detaineeStage !== 'none') continue;
      if (u.captureStatus === 'surrendering' || u.hp <= u.maxHp * 0.6) {
        u.captureStatus = 'surrendering';
        u.detaineeStage = 'field_arrested';
        queued++;
      }
    }

    // Also route Intl Intel officers & parked prisoner transport vans toward waiting detainees or prison plaza
    const waiting = this.groundUnits.find(
      (u) => u.faction === 'enemy' && u.alive && !u.dying && u.detaineeStage === 'field_arrested',
    );
    for (const van of this.intelTransports) {
      if (van.state === 'parked') {
        if (waiting) {
          van.state = 'outbound_pickup';
          van.targetPos.copy(waiting.position);
        } else {
          van.state = 'returning_prison';
          van.targetPos.set(...PRISON_DROP_OFF_POS);
        }
        break;
      }
    }
    if (queued > 0) {
      this.audio.playNegotiationSignal('truce');
    } else {
      this.audio.playUiClick();
    }
    this.emitHud();
  }

  private deploy50Soldiers(): void {
    const aliveAllies = this.groundUnits.filter((u) => u.faction === 'ally' && u.alive).length;
    const toSpawn = computeReinforcementCount(aliveAllies, 50, MAX_ALLIED_SOLDIERS);
    this.audio.playReinforcementsHorn();
    // Strict fire discipline: summoning soldiers NEVER triggers autonomous missile launches
    this.playerMissileAuthorized = false;
    this.missileAuthorizeTimer = 0;
    this.ballisticSalvoRemaining = 0;
    if (toSpawn <= 0) return;

    this.ensureFieldCommander();
    const axis = this.resolveActiveReserveAxis();
    const convoyPlan = resolveRemoteMechanizedConvoyPlan({
      originX: FORTIFIED_TRAINING_BASE.centerX,
      originZ: FORTIFIED_TRAINING_BASE.gateZ - 8,
      targetX: axis.x,
      targetZ: axis.z,
      soldierCount: toSpawn,
      requestedHumvees: 0,
    });

    const carrierHumveeIds: number[] = [];
    if (convoyPlan.isRemoteBattle && convoyPlan.carrierHumveesTotal > 0) {
      this.reservesMobilized = true;
      this.directReserveOrder = true;
      for (const hm of this.humvees) {
        if (carrierHumveeIds.length >= convoyPlan.carrierHumveesTotal) break;
        if (hm.alive && hm.isReserve && !hm.reserveDeployed) {
          hm.reserveDeployed = true;
          carrierHumveeIds.push(hm.id);
        }
      }
      while (carrierHumveeIds.length < convoyPlan.carrierHumveesTotal) {
        const idx = carrierHumveeIds.length;
        const col = (idx % 4) - 1.5;
        const row = Math.floor(idx / 4);
        const pos = new THREE.Vector3(
          FORTIFIED_TRAINING_BASE.centerX + col * 10,
          0.04,
          FORTIFIED_TRAINING_BASE.gateZ - 6 + row * 9,
        );
        this.spawnHumveeUnit(pos, true, true);
        const created = this.humvees[this.humvees.length - 1];
        if (created) carrierHumveeIds.push(created.id);
        else break;
      }
    }

    const branches: AlliedForceBranch[] = ['iraq_army', 'pmf', 'ctu'];
    for (let i = 0; i < toSpawn; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const basePt = new THREE.Vector3(
        FORTIFIED_TRAINING_BASE.centerX + (col - 1) * 4.5,
        0.04,
        FORTIFIED_TRAINING_BASE.gateZ - 8 - row * 3.0,
      );
      const u = this.spawnGroundSoldier(
        'ally',
        i % 5 === 0 ? 'sniper' : 'infantry',
        basePt,
        false,
        null,
        i % 4 === 0,
        convoyPlan.isRemoteBattle,
        branches[i % branches.length],
        false,
        null,
        convoyPlan.isRemoteBattle,
      );
      u.escortOrderIndex = i;
      if (convoyPlan.isRemoteBattle && carrierHumveeIds.length > 0 && i < convoyPlan.mountedSoldiers) {
        u.mountedVehicleId = carrierHumveeIds[i % carrierHumveeIds.length];
        if (u.rig) u.rig.group.visible = false;
      }
    }
    if (this.squadOrder === 'follow') {
      this.squadOrder = 'advance';
    }
  }

  public toggleWeaponHolster(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.weaponHolstered = !this.weaponHolstered;
    if (this.weaponHolstered) this.fireHeld = false;
    this.audio.playWeaponHolster(this.weaponHolstered);
    this.syncFirstPersonWeaponModel();
    this.emitHud();
  }

  public deployReserveSelection(rawSelection: Partial<ReserveDeploySelection>): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const sel = normalizeReserveSelection(rawSelection);
    if (sel.soldiers === 0 && sel.tanks === 0 && sel.humvees === 0) return;

    const plan = computeReserveArrivalPlan(sel);
    this.reservesMobilized = true;
    this.directReserveOrder = true;
    // Strict fire discipline: summoning reserves NEVER auto-launches missiles
    this.playerMissileAuthorized = false;
    this.missileAuthorizeTimer = 0;
    this.ballisticSalvoRemaining = 0;
    this.ensureFieldCommander();

    const battleAxis = this.resolveActiveReserveAxis();
    const convoyPlan = resolveRemoteMechanizedConvoyPlan({
      originX: FORTIFIED_TRAINING_BASE.centerX,
      originZ: FORTIFIED_TRAINING_BASE.gateZ,
      targetX: battleAxis.x,
      targetZ: battleAxis.z,
      soldierCount: sel.soldiers,
      requestedHumvees: plan.humveeCount,
    });
    const effectiveHumvees = convoyPlan.isRemoteBattle
      ? convoyPlan.carrierHumveesTotal
      : plan.humveeCount;
    const effectiveMounted = convoyPlan.isRemoteBattle
      ? convoyPlan.mountedSoldiers
      : plan.mountedSoldiers;
    const effectivePerHumvee = convoyPlan.isRemoteBattle
      ? convoyPlan.soldiersPerCarrier
      : plan.soldiersPerHumvee;

    // 1. Dispatch Armored Humvees FIRST so mounted squads can ride inside them
    const dispatchedHumveeIds: number[] = [];
    let humveesToDispatch = effectiveHumvees;
    for (const hm of this.humvees) {
      if (humveesToDispatch <= 0) break;
      if (hm.alive && hm.isReserve && !hm.reserveDeployed) {
        hm.reserveDeployed = true;
        dispatchedHumveeIds.push(hm.id);
        humveesToDispatch--;
      }
    }
    for (let i = 0; i < humveesToDispatch; i++) {
      const col = (i % 4) - 1.5;
      const row = Math.floor(i / 4);
      const pos = new THREE.Vector3(
        FORTIFIED_TRAINING_BASE.centerX + col * 10,
        0.04,
        FORTIFIED_TRAINING_BASE.gateZ + 14 + row * 9,
      );
      this.spawnHumveeUnit(pos, true, true);
      const created = this.humvees[this.humvees.length - 1];
      if (created) dispatchedHumveeIds.push(created.id);
    }

    // 2. Dispatch requested soldiers cleanly split between Humvee-mounted dismounts + 3 Organized Battalions
    let soldiersToDispatch = sel.soldiers;
    let assignedIdx = 0;
    const dispatchedSoldiers: GroundSoldierUnit[] = [];
    const assignDispatchedUnit = (u: GroundSoldierUnit) => {
      u.reserveDeployed = true;
      u.escortOrderIndex = assignedIdx;
      if (assignedIdx < effectiveMounted && dispatchedHumveeIds.length > 0) {
        const hvIdx = convoyPlan.isRemoteBattle
          ? assignedIdx % dispatchedHumveeIds.length
          : Math.floor(assignedIdx / effectivePerHumvee) % dispatchedHumveeIds.length;
        u.mountedVehicleId = dispatchedHumveeIds[hvIdx];
        if (u.rig) u.rig.group.visible = false;
      } else {
        u.mountedVehicleId = undefined;
      }
      dispatchedSoldiers.push(u);
      assignedIdx++;
    };

    for (const pass of [0, 1]) {
      for (const s of this.groundUnits) {
        if (soldiersToDispatch <= 0) break;
        if (s.faction === 'ally' && s.alive && !s.dying && s.isReserve && !s.reserveDeployed) {
          if (pass === 0 && !doesSoldierMatchBranchCommand(s.branch, s.role, this.branchFilter)) continue;
          assignDispatchedUnit(s);
          soldiersToDispatch--;
        }
      }
    }
    const branches: AlliedForceBranch[] = ['iraq_army', 'pmf', 'ctu'];
    for (let i = 0; i < soldiersToDispatch; i++) {
      if (this.groundUnits.filter((u) => u.faction === 'ally' && u.alive).length >= MAX_ALLIED_SOLDIERS + 320) {
        break;
      }
      const col = i % Math.max(1, plan.columnCount);
      const row = Math.floor(i / Math.max(1, plan.columnCount));
      const pos = new THREE.Vector3(
        FORTIFIED_TRAINING_BASE.centerX + (col - 1) * 6.5,
        0.04,
        FORTIFIED_TRAINING_BASE.gateZ + 12 + row * 3.2,
      );
      const spawned = this.spawnGroundSoldier(
        'ally',
        this.branchFilter === 'snipers' || i % 5 === 0 ? 'sniper' : 'infantry',
        pos,
        false,
        null,
        i % 4 === 0,
        true,
        this.branchFilter === 'pmf' || this.branchFilter === 'ctu' || this.branchFilter === 'iraq_army'
          ? this.branchFilter
          : branches[i % branches.length],
        false,
        null,
        true,
      );
      assignDispatchedUnit(spawned);
    }

    // 3. Dispatch requested Abrams tanks from reserve (or spawn extras inside staging lane)
    let tanksToDispatch = plan.tankCount;
    const dispatchedTanks: ActiveTank[] = [];
    for (const tk of this.tanks) {
      if (tanksToDispatch <= 0) break;
      if (tk.faction === 'ally' && tk.alive && tk.isReserve && !tk.reserveDeployed) {
        tk.reserveDeployed = true;
        dispatchedTanks.push(tk);
        tanksToDispatch--;
      }
    }
    for (let i = 0; i < tanksToDispatch; i++) {
      const col = (i % 4) - 1.5;
      const row = Math.floor(i / 4);
      const pos = new THREE.Vector3(
        FORTIFIED_TRAINING_BASE.centerX + col * 14,
        0.04,
        FORTIFIED_TRAINING_BASE.gateZ + 22 + row * 12,
      );
      this.spawnTankUnit('ally', pos, 1, true);
      const createdTank = this.tanks[this.tanks.length - 1];
      if (createdTank) dispatchedTanks.push(createdTank);
    }

    const dispatchedHumvees = this.humvees.filter((h) => dispatchedHumveeIds.includes(h.id));
    const battalionPlan = assignReserveBattalions({
      soldierIndices: dispatchedSoldiers.map((s) => s.id),
      tankCount: dispatchedTanks.length,
      humveeCount: dispatchedHumvees.length,
      mlrsCount: this.alliedMlrsList.filter((m) => m.alive && m.isReserve).length,
    });
    for (const s of dispatchedSoldiers) {
      s.battalion = battalionPlan.soldierBattalions[s.id];
    }
    dispatchedTanks.forEach((tk, idx) => {
      tk.battalion = battalionPlan.tankBattalions[idx];
    });
    dispatchedHumvees.forEach((hm, idx) => {
      hm.battalion = battalionPlan.humveeBattalions[idx];
    });
    let mlrsBi = 0;
    for (const m of this.alliedMlrsList) {
      if (m.alive && m.isReserve) {
        m.battalion = battalionPlan.mlrsBattalions[mlrsBi++] ?? 'overwatch_support';
      }
    }

    if (this.squadOrder === 'follow') {
      this.squadOrder = 'advance';
    }
    this.audio.playReserveMobilize();
    this.emitHud();
  }

  public mobilizeReserves(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.reservesMobilized = true;
    this.directReserveOrder = true;
    // Strict fire discipline: mobilizing reserve troops NEVER triggers autonomous missile launches
    this.playerMissileAuthorized = false;
    this.missileAuthorizeTimer = 0;
    this.ballisticSalvoRemaining = 0;
    this.ensureFieldCommander();

    const battleAxis = this.resolveActiveReserveAxis();
    const matchingReserves = this.groundUnits.filter(
      (s) =>
        s.faction === 'ally' &&
        s.alive &&
        !s.dying &&
        s.isReserve &&
        doesSoldierMatchBranchCommand(s.branch, s.role, this.branchFilter),
    );
    const mobHumvees: ActiveHumvee[] = [];
    for (const hm of this.humvees) {
      if (hm.alive && hm.isReserve) {
        hm.reserveDeployed = true;
        mobHumvees.push(hm);
      }
    }
    const convoyPlan = resolveRemoteMechanizedConvoyPlan({
      originX: FORTIFIED_TRAINING_BASE.centerX,
      originZ: FORTIFIED_TRAINING_BASE.gateZ,
      targetX: battleAxis.x,
      targetZ: battleAxis.z,
      soldierCount: matchingReserves.length,
      requestedHumvees: mobHumvees.length,
    });
    while (convoyPlan.isRemoteBattle && mobHumvees.length < convoyPlan.carrierHumveesTotal) {
      const ci = mobHumvees.length;
      const pos = new THREE.Vector3(
        FORTIFIED_TRAINING_BASE.centerX + ((ci % 4) - 1.5) * 10,
        0.04,
        FORTIFIED_TRAINING_BASE.gateZ + 12 + Math.floor(ci / 4) * 9,
      );
      this.spawnHumveeUnit(pos, true, true);
      const created = this.humvees[this.humvees.length - 1];
      if (created) mobHumvees.push(created);
      else break;
    }

    const activeHumveeIds = this.humvees.filter((h) => h.alive).map((h) => h.id);
    const mobilizedSoldiers: GroundSoldierUnit[] = [];
    let idx = 0;
    for (const s of matchingReserves) {
      s.reserveDeployed = true;
      s.escortOrderIndex = idx;
      if (activeHumveeIds.length > 0 && idx < convoyPlan.mountedSoldiers) {
        s.mountedVehicleId = convoyPlan.isRemoteBattle
          ? activeHumveeIds[idx % activeHumveeIds.length]
          : activeHumveeIds[Math.floor(idx / 4) % activeHumveeIds.length];
        if (s.rig) s.rig.group.visible = false;
      }
      mobilizedSoldiers.push(s);
      idx++;
    }
    const mobTanks: ActiveTank[] = [];
    for (const tk of this.tanks) {
      if (tk.faction === 'ally' && tk.isReserve) {
        tk.reserveDeployed = true;
        mobTanks.push(tk);
      }
    }
    const mobMlrs = this.alliedMlrsList.filter((m) => m.alive && m.isReserve);
    const battalionPlan = assignReserveBattalions({
      soldierIndices: mobilizedSoldiers.map((s) => s.id),
      tankCount: mobTanks.length,
      humveeCount: mobHumvees.length,
      mlrsCount: mobMlrs.length,
    });
    for (const s of mobilizedSoldiers) s.battalion = battalionPlan.soldierBattalions[s.id];
    mobTanks.forEach((tk, i) => {
      tk.battalion = battalionPlan.tankBattalions[i];
    });
    mobHumvees.forEach((hm, i) => {
      hm.battalion = battalionPlan.humveeBattalions[i];
    });
    mobMlrs.forEach((m, i) => {
      m.battalion = battalionPlan.mlrsBattalions[i];
    });
    this.audio.playReserveMobilize();
    this.emitHud();
  }

  public deployTunnelReserves(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.reservesMobilized = true;
    this.directReserveOrder = true;
    this.playerMissileAuthorized = false;
    this.missileAuthorizeTimer = 0;
    this.ballisticSalvoRemaining = 0;
    this.ensureFieldCommander();

    const battleAxis = this.resolveActiveReserveAxis();
    const tun = SECRET_UNDERGROUND_TUNNEL;
    const tunnelSoldiers = this.groundUnits.filter(
      (s) => s.faction === 'ally' && s.alive && !s.dying && s.isTunnelReserve,
    );
    const convoyPlan = resolveRemoteMechanizedConvoyPlan({
      originX: tun.centerX,
      originZ: tun.northPortalTopZ,
      targetX: battleAxis.x,
      targetZ: battleAxis.z,
      soldierCount: tunnelSoldiers.length,
      requestedHumvees: 0,
    });
    const tunnelCarrierIds: number[] = [];
    if (convoyPlan.isRemoteBattle && convoyPlan.carrierHumveesTotal > 0) {
      for (let i = 0; i < convoyPlan.carrierHumveesTotal; i++) {
        const pos = new THREE.Vector3(
          tun.centerX + ((i % 3) - 1) * 7,
          0.04,
          tun.northPortalTopZ - 14 - Math.floor(i / 3) * 9,
        );
        this.spawnHumveeUnit(pos, true, true);
        const created = this.humvees[this.humvees.length - 1];
        if (created) tunnelCarrierIds.push(created.id);
      }
    }

    let idx = 0;
    for (const s of tunnelSoldiers) {
      s.reserveDeployed = true;
      s.escortOrderIndex = idx;
      if (convoyPlan.isRemoteBattle && tunnelCarrierIds.length > 0 && idx < convoyPlan.mountedSoldiers) {
        s.mountedVehicleId = tunnelCarrierIds[idx % tunnelCarrierIds.length];
        if (s.rig) s.rig.group.visible = false;
      }
      idx++;
    }
    if (this.squadOrder === 'follow') {
      this.squadOrder = 'advance';
    }
    this.audio.playTunnelDoorHydraulic();
    this.audio.playReserveMobilize();
    this.emitHud();
  }

  public selectFirearm(id: FirearmId): void {
    this.audio.unlock(true);
    this.activeFirearm = id;
    this.activeWeapon = 'rifle';
    this.weaponHolstered = false;
    this.seekerLockProgress = 0;
    if (this.isZoomed && this.combatMode === 'ground') {
      this.camera.fov = getFirearmStats(id, this.upgrades).zoomFov;
      this.camera.updateProjectionMatrix();
    }
    this.syncFirstPersonWeaponModel();
    this.audio.playUiClick();
    this.emitHud();
  }

  public setBranchFilter(filter: TroopBranchFilter): void {
    this.audio.unlock(true);
    this.branchFilter = filter;
    this.audio.playUiClick();
    this.emitHud();
  }

  public openPresidentPhone(nationId?: NationId): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const insidePal = isInsideForeignPalace(this.playerPos.x, this.playerPos.z);
    const chosenId = nationId ?? this.activePresidentNation ?? insidePal ?? this.nations[0].id;
    const nation = this.nations.find((n) => n.id === chosenId) ?? this.nations[0];
    const changedNation = this.presidentPhoneNationId !== nation.id;
    this.presidentPhoneNationId = nation.id;
    this.presidentPhoneOpen = true;
    this.presidentPhoneError = null;
    this.fireHeld = false;
    if (changedNation || this.presidentPhoneMessages.length === 0) {
      this.presidentPendingTransfer = null;
      this.presidentPhoneMessages = [
        {
          id: this.nextPhoneMsgId++,
          sender: 'president',
          text: `أهلاً بسيادة القائد على الخط الرئاسي المباشر من ${nation.nameAr}. تفضل بطرح أي موضوع أو اتفاق مالي أو عسكري.`,
          timestampLabel: 'الآن',
        },
      ];
    }
    this.audio.playUiClick();
    this.emitHud();
  }

  public closePresidentPhone(): void {
    this.audio.unlock(true);
    this.presidentPhoneOpen = false;
    this.audio.playUiClick();
    this.emitHud();
  }

  public async sendPresidentPhoneMessage(
    text: string,
    proposedPrice = 0,
    dealLabel?: string,
    isExplicitDealRequest = false,
  ): Promise<void> {
    if (this.screenState !== 'playing' || this.presidentPhoneLoading) return;
    this.audio.unlock(true);
    const targetId = this.presidentPhoneNationId ?? this.nations[0].id;
    const nation = this.nations.find((n) => n.id === targetId);
    if (!nation) return;

    const clean = text.trim() || (dealLabel && proposedPrice > 0 ? `أقترح ${dealLabel} بسعر ${proposedPrice}$` : '');
    if (!clean && proposedPrice <= 0) return;

    this.presidentPhoneMessages = [
      ...this.presidentPhoneMessages.slice(-24),
      {
        id: this.nextPhoneMsgId++,
        sender: 'commander',
        text: clean,
        priceOffer: proposedPrice > 0 ? Math.round(proposedPrice) : undefined,
        dealLabel: isExplicitDealRequest || proposedPrice > 0 ? dealLabel : undefined,
        timestampLabel: 'أنت',
      },
    ];
    this.presidentPhoneLoading = true;
    this.presidentPhoneError = null;
    this.audio.playUiClick();
    this.emitHud();

    try {
      const resp = await fetch('/api/diplomacy/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nation,
          messages: this.presidentPhoneMessages,
          history: this.presidentPhoneMessages,
          messageText: clean,
          proposedPrice,
          dealLabel,
          isExplicitDealRequest,
          pendingProposal: this.presidentPendingTransfer,
          worldContext: {
            credits: this.credits,
            warDeclared: this.warDeclared,
            atWarNationsCount: this.nations.filter((n) => n.atWar).length,
            alliedNationsCount: this.nations.filter((n) => n.allied).length,
            alliedSoldiersAlive: this.groundUnits.filter((u) => u.faction === 'ally' && u.alive && !u.dying).length,
            alliedTanksAlive: this.tanks.filter((t) => t.faction === 'ally' && t.alive).length,
            nationPalaceHp: nation.palaceHp,
            nationPalaceMaxHp: nation.palaceMaxHp,
          },
        }),
      });
      const payload = (await resp.json().catch(() => null)) as
        | {
            replyText?: string;
            dealAccepted?: boolean;
            proposal?: { label: string; amount: number; isCounterOffer: boolean } | null;
            confirmPendingProposal?: boolean;
            makeAllied?: boolean;
            makePeace?: boolean;
            error?: string;
          }
        | null;

      if (!resp.ok || !payload || !payload.replyText) {
        this.presidentPhoneError = payload?.error || 'تعذر الاتصال بخط الرئاسة الفضائي حالياً.';
        this.presidentPhoneLoading = false;
        this.emitHud();
        return;
      }

      if (payload.makeAllied || payload.makePeace) {
        this.nations = this.nations.map((n) => {
          if (n.id !== nation.id) return n;
          return {
            ...n,
            atWar: payload.makePeace ? false : n.atWar,
            allied: payload.makeAllied ? true : n.allied,
          };
        });
        if (payload.makePeace) {
          const anyWarLeft =
            this.nations.some((n) => n.atWar) || this.embassies.some((e) => e.atWar);
          if (!anyWarLeft) {
            this.warDeclared = false;
          }
        }
      }

      this.presidentPhoneMessages = [
        ...this.presidentPhoneMessages.slice(-24),
        {
          id: this.nextPhoneMsgId++,
          sender: 'president',
          text: payload.replyText,
          priceOffer: payload.proposal ? payload.proposal.amount : undefined,
          dealLabel: payload.proposal ? payload.proposal.label : undefined,
          timestampLabel: nation.nameAr,
        },
      ];

      if (
        payload.confirmPendingProposal &&
        this.presidentPendingTransfer &&
        !this.presidentPendingTransfer.settled
      ) {
        this.presidentPendingTransfer = {
          ...this.presidentPendingTransfer,
          stage: 'confirmed',
        };
      } else if (payload.dealAccepted && payload.proposal && payload.proposal.amount > 0) {
        this.presidentPendingTransfer = {
          nationId: nation.id,
          amount: payload.proposal.amount,
          label: payload.proposal.label,
          stage: 'awaiting_confirm',
          isCounterOffer: payload.proposal.isCounterOffer,
          settled: false,
        };
      }
      this.presidentPhoneLoading = false;
      this.audio.playPresidentTalk(Boolean(nation.allied || payload.makeAllied));
      this.emitHud();
    } catch {
      this.presidentPhoneError = 'انقطع الاتصال بخط الرئاسة الفضائي. يرجى المحاولة مرة أخرى.';
      this.presidentPhoneLoading = false;
      this.emitHud();
    }
  }

  public confirmPresidentDealProposal(): void {
    if (
      !this.presidentPendingTransfer ||
      this.presidentPendingTransfer.settled ||
      this.presidentPendingTransfer.stage !== 'awaiting_confirm'
    ) {
      return;
    }
    this.audio.unlock(true);
    const pending = this.presidentPendingTransfer;
    const nation = this.nations.find((n) => n.id === pending.nationId);
    this.presidentPendingTransfer = {
      ...pending,
      stage: 'confirmed',
    };
    if (/تحالف|دفاع/.test(pending.label) && nation) {
      this.nations = this.nations.map((n) =>
        n.id === nation.id ? { ...n, allied: true, atWar: false } : n,
      );
    }
    this.presidentPhoneMessages = [
      ...this.presidentPhoneMessages.slice(-24),
      {
        id: this.nextPhoneMsgId++,
        sender: 'commander',
        text: `أؤكد الموافقة على "${pending.label}" بمبلغ ${pending.amount.toLocaleString()}$.`,
        priceOffer: pending.amount,
        dealLabel: pending.label,
        timestampLabel: 'تأكيد السعر',
      },
      {
        id: this.nextPhoneMsgId++,
        sender: 'president',
        text: `رئيس ${nation?.nameAr ?? 'الدولة'}: تم تأكيد الاتفاق من الطرفين! الخزينة جاهزة لتحويل ${pending.amount.toLocaleString()}$ إليك عند الضغط على زر التحويل.`,
        timestampLabel: 'جاهز للتحويل',
      },
    ];
    this.audio.playUiClick();
    this.emitHud();
  }

  public transferPresidentDealFunds(): void {
    if (
      !this.presidentPendingTransfer ||
      this.presidentPendingTransfer.settled ||
      this.presidentPendingTransfer.stage !== 'confirmed'
    ) {
      return;
    }
    this.audio.unlock(true);
    const amount = this.presidentPendingTransfer.amount;
    const nation = this.nations.find((n) => n.id === this.presidentPendingTransfer?.nationId);
    this.credits += amount;
    this.score += Math.round(amount * 0.25);
    this.updateBestScore();
    this.presidentPendingTransfer = {
      ...this.presidentPendingTransfer,
      stage: 'settled',
      settled: true,
    };
    this.presidentPhoneMessages = [
      ...this.presidentPhoneMessages.slice(-24),
      {
        id: this.nextPhoneMsgId++,
        sender: 'president',
        text: `تم تحويل مبلغ ${amount.toLocaleString()}$ مباشرة إلى رصيدك الآن بنجاح من خزينة ${nation?.nameAr ?? 'الدولة'}.`,
        timestampLabel: 'تم التحويل',
      },
    ];
    this.audio.playMoneyTransferChime();
    this.emitHud();
  }

  public declareWarOnNation(nationId: NationId): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const alreadyWar = this.nations.find((n) => n.id === nationId)?.atWar;
    this.nations = setNationWarState(this.nations, nationId, true);
    this.warDeclared = true;
    if (this.foreignSeatedNation === nationId) {
      this.foreignSeatedNation = null;
      this.playerFootY = 0;
    }
    if (this.watchingForeignParadeNation === nationId) {
      this.exitForeignParade();
    }
    if (this.convoyDestination === nationId && this.combatMode === 'convoy') {
      this.convoyDriveMode = 'manual';
    }
    if (!alreadyWar) {
      this.retaliationSpawnTimer = 0.25;
      this.audio.playAlarmSiren();
      const spec = getNationSpec(nationId);
      const tState = this.nationTacticalStates[nationId];
      if (tState) {
        tState.battlePhase = 'recon';
        tState.phaseElapsedSec = 0;
        tState.stagedWaveIndex = 0;
      }
      // Queue organized staged echelon deployments (recon -> frontline cover -> artillery/HQ guard -> convoy -> airlift)
      this.nationPendingEchelons = this.nationPendingEchelons.filter((e) => e.nationId !== nationId);
      const echelons = buildNationEchelonDeploymentQueue(spec);
      for (const wave of echelons) {
        this.nationPendingEchelons.push({
          nationId,
          remainingDelay: wave.delaySec,
          wave,
        });
      }
    }
    this.emitHud();
  }

  public makePeaceWithNation(nationId: NationId): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.nations = setNationWarState(this.nations, nationId, false);
    this.warDeclared =
      this.nations.some((n) => n.atWar) || this.embassies.some((e) => e.atWar);
    this.audio.playNegotiationSignal('truce');
    this.emitHud();
  }

  public coordinateSecurityWithNation(nationId: NationId): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.nations = coordinateNationSecurity(this.nations, nationId).nextNations;
    // Security intelligence exchange reveals up to 2 hidden sites
    let revealed = 0;
    for (const s of this.secretSites) {
      if (!s.revealed && !s.destroyed) {
        s.revealed = true;
        const rig = this.batteries.secretSites.find((r) => r.id === s.id);
        if (rig) rig.beaconMesh.visible = true;
        revealed++;
        if (revealed >= 2) break;
      }
    }
    this.audio.playIntelIntercept();
    this.emitHud();
  }

  public toggleTunnelRoof(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.tunnelRoofOpen = !this.tunnelRoofOpen;
    this.rebuildEffectiveWorldObstacles();
    this.audio.playTunnelDoorHydraulic();
    this.emitHud();
  }

  public triggerSecretSupportArsenal(id: SecretSupportArsenalId): void {
    if (this.screenState !== 'playing') return;
    const spec = SECRET_SUPPORT_ARSENAL_SPECS.find((s) => s.id === id);
    if (!spec) return;
    this.audio.unlock(true);

    const tun = SECRET_UNDERGROUND_TUNNEL;
    const tc = this.batteries.extensions.tunnelComplex;
    const tunCenterZ = (tun.hallMinZ + tun.hallMaxZ) * 0.5;

    if (id === 'tunnel_armor_convoy') {
      this.deployTunnelReserves();
      // Deploy underground Heavy Armor column emerging out North Tunnel Ramp
      for (let k = 0; k < 2; k++) {
        const spawnX = tun.centerX + (k === 0 ? -5.5 : 5.5);
        const spawnZ = tun.northPortalTopZ - 14 - k * 9;
        const safe = resolveCircleObstacleCollision(spawnX, spawnZ, 3.3, this.effectiveVehicleObstacles);
        this.spawnTankUnit('ally', new THREE.Vector3(safe.x, 0.04, safe.z), 1.15, true);
      }
      this.audio.playTunnelDoorHydraulic();
      this.audio.playReserveMobilize();
      this.emitHud();
      return;
    }

    if (id === 'tunnel_sam_shield') {
      this.playerMissileAuthorized = true;
      this.missileAuthorizeTimer = 25.0;
      this.missileAuthMode = 'air_defense';
      this.audio.playMissileLaunch('cold_sam');
      this.emitHud();
      return;
    }

    if (id === 'tunnel_mlrs') {
      this.playerMissileAuthorized = true;
      this.missileAuthorizeTimer = 22.0;
      this.missileAuthMode = 'ballistic';
      for (const m of this.alliedMlrsList) {
        if (m.alive && m.isReserve) {
          m.reserveDeployed = true;
          m.fireCooldown = Math.min(m.fireCooldown, 0.2);
        }
      }
      this.audio.playReserveMobilize();
      this.emitHud();
      return;
    }

    if (
      id === 'tunnel_ballistic' ||
      id === 'tunnel_hypersonic' ||
      id === 'tunnel_cruise_strike'
    ) {
      this.tunnelRoofOpen = true;
      this.rebuildEffectiveWorldObstacles();
      this.playerMissileAuthorized = true;
      this.missileAuthorizeTimer = 24.0;
      this.missileAuthMode = 'ballistic';
      this.audio.playTunnelDoorHydraulic();

      if (id === 'tunnel_cruise_strike') {
        this.launchIntelDrones();
      }

      const target =
        this.queryCommanderTarget(tun.centerX, tunCenterZ, 'ground_strike') ??
        this.resolveActiveReserveAxis() ??
        this.resolveDesertTunnelTarget();
      if (target) {
        const count = Math.min(spec.salvoCount, tc.launchOrigins.length);
        const isHypersonic = id === 'tunnel_hypersonic';
        for (let i = 0; i < count; i++) {
          const origin = tc.launchOrigins[i];
          const p = this.acquireProjectile(true, false, isHypersonic, false, true);
          if (!p) break;
          p.active = true;
          p.fromEnemy = false;
          p.isMissile = true;
          p.isHypersonic = isHypersonic;
          p.isBallistic = true;
          p.ballisticTimer = 0;
          p.climbingClear = true;
          p.isAirDefenseSam = false;
          p.position.set(origin.x, tun.ceilingY + 1.2, origin.z);
          p.velocity.set(
            (target.x - origin.x) * (isHypersonic ? 0.16 : 0.12),
            (isHypersonic ? 118 : 94) + i * 6,
            (target.z - origin.z) * (isHypersonic ? 0.16 : 0.12),
          );
          p.targetSpeed = isHypersonic ? 280 : 205;
          p.damage = isHypersonic ? 680 : 540;
          p.blastRadius = isHypersonic ? 30 : 26;
          p.homing = true;
          p.coldTimer = 0;
          p.turnRate = 5.0;
          p.targetEnemyId = null;
          p.targetWorldPos = new THREE.Vector3(target.x + (i - 1.5) * 8, 2.5, target.z);
          p.life = 18.0;
          p.smokeTimer = 0;
          p.mesh.position.copy(p.position);
          p.mesh.scale.set(2.3, 2.3, 3.1);
          p.mesh.lookAt(_vecC.copy(p.position).add(p.velocity));
          p.mesh.visible = true;
          if (tc.siloMissiles[i]) {
            tc.siloMissiles[i].visible = false;
            tc.siloReloadTimers[i] = 16.0;
          }
          this.fx.spawnOrganizedLaunchPlume(p.position, _vecB.set(0, -1, 0), true, true);
        }
        this.audio.playBallisticLaunch();
      }
      this.emitHud();
    }
  }

  private queryCommanderTarget(
    originX: number,
    originZ: number,
    mode: 'air_defense' | 'ground_strike',
  ) {
    return resolveCommanderArsenalTarget({
      mode: mode === 'air_defense' ? 'air_defense' : 'surface',
      originX,
      originZ,
      airTargets: this.enemies.filter((e) => !e.crashing).map((e) => ({ id: e.id, x: e.position.x, y: e.position.y, z: e.position.z })),
      incomingMissiles: this.projectiles.filter((p) => p.active && p.fromEnemy && p.isMissile && p.position.y >= 10).map((p) => ({ x: p.position.x, y: p.position.y, z: p.position.z })),
      enemyTanks: this.tanks.filter((t) => t.faction === 'enemy' && t.alive).map((t) => ({ x: t.position.x, y: t.position.y, z: t.position.z })),
      enemyMlrs: this.enemyMlrsUnits.filter((m) => m.alive).map((m) => ({ x: m.position.x, y: m.position.y, z: m.position.z })),
      enemySoldiers: this.groundUnits.filter((u) => u.faction === 'enemy' && u.alive && !u.dying).map((u) => ({ x: u.position.x, y: u.position.y, z: u.position.z })),
      warNationWalls: this.nationWalls.filter((w) => !w.destroyed && this.nations.some((n) => n.id === w.nationId && n.atWar)).map((w) => ({ x: w.cx, z: w.cz })),
      warNationPalaces: this.nations.filter((n) => n.atWar).map((n) => {
        const sp = getNationSpec(n.id);
        return { x: sp.palacePos[0], z: sp.palacePos[2] };
      }),
      warEmbassies: this.embassies.filter((e) => e.atWar).map((e) => {
        const sp = EMBASSY_SPECS.find((s) => s.id === e.id);
        return { x: sp ? sp.position[0] : 0, z: sp ? sp.position[2] : -120 };
      }),
      revealedSecretSites: this.secretSites.filter((s) => s.revealed && !s.destroyed).map((s) => ({ x: s.position[0], z: s.position[2] })),
      isisBlocks: this.isisBlocks.filter((b) => !b.destroyed).map((b) => ({ x: b.position.x, z: b.position.z })),
      designatedTarget: this.designatedStrikeTarget ? { x: this.designatedStrikeTarget.x, z: this.designatedStrikeTarget.z } : null,
      tankTargetPoint: this.tankTargetPoint ? { x: this.tankTargetPoint.x, z: this.tankTargetPoint.z } : null,
      warDeclared: this.warDeclared,
    });
  }

  private collectCommanderCandidateTargets() {
    const out: Array<{ x: number; y: number; z: number; kind: 'enemy_tank' | 'enemy_mlrs' | 'designated' | 'war_wall' | 'war_palace' | 'war_embassy' | 'secret_site' | 'enemy_soldier' | 'isis_block' }> = [];
    for (const t of this.tanks) {
      if (t.faction === 'enemy' && t.alive) out.push({ x: t.position.x, y: t.position.y, z: t.position.z, kind: 'enemy_tank' });
    }
    for (const m of this.enemyMlrsUnits) {
      if (m.alive) out.push({ x: m.position.x, y: m.position.y, z: m.position.z, kind: 'enemy_mlrs' });
    }
    if (this.designatedStrikeTarget) {
      out.push({ x: this.designatedStrikeTarget.x, y: 2.0, z: this.designatedStrikeTarget.z, kind: 'designated' });
    }
    if (this.tankTargetPoint) {
      out.push({ x: this.tankTargetPoint.x, y: 1.5, z: this.tankTargetPoint.z, kind: 'designated' });
    }
    for (const n of this.nations) {
      if (!n.atWar) continue;
      const w = this.nationWalls.find((nw) => nw.nationId === n.id && !nw.destroyed);
      if (w) out.push({ x: w.cx, y: 4.5, z: w.cz, kind: 'war_wall' });
      const sp = getNationSpec(n.id);
      out.push({ x: sp.palacePos[0], y: 4.0, z: sp.palacePos[2], kind: 'war_palace' });
    }
    for (const s of this.secretSites) {
      if (s.revealed && !s.destroyed) out.push({ x: s.position[0], y: 3.0, z: s.position[2], kind: 'secret_site' });
    }
    return out;
  }

  private initNationAirWings(): void {
    for (const w of this.nationAirWings) {
      for (const l of w.lods) {
        this.scene.remove(l);
      }
    }
    this.nationAirWings = NATION_SPECS.map((spec) => {
      const lods: THREE.LOD[] = [];
      const angles: number[] = [];
      for (let k = 0; k < 3; k++) {
        const lod = buildNationFighterJetLod(spec.accentHex, spec.secondaryHex);
        lod.visible = k === 0;
        this.scene.add(lod);
        lods.push(lod);
        angles.push((k / 3) * Math.PI * 2);
      }
      return { nationId: spec.id, lods, angles };
    });
  }

  private updateNationAirWings(dt: number): void {
    for (const wing of this.nationAirWings) {
      const spec = getNationSpec(wing.nationId);
      const status = this.nations.find((n) => n.id === wing.nationId);
      const airCfg = computeNationAirWingSpec(spec, status);
      const homeX = spec.palacePos[0];
      const homeZ = spec.palacePos[2];

      for (let i = 0; i < wing.lods.length; i++) {
        const lod = wing.lods[i];
        const active = i < airCfg.patrolCount;
        lod.visible = active;
        if (!active) continue;

        const angularRate = (airCfg.cruiseSpeed / airCfg.patrolRadius) * (status?.atWar ? 1.35 : 1.0);
        wing.angles[i] += angularRate * dt;
        const a = wing.angles[i];

        let targetX: number;
        let targetZ: number;
        let dxDt: number;
        let dzDt: number;

        if (status?.atWar) {
          // Sweep combat attack pass toward northern Baghdad defense ring
          const midX = homeX * 0.55;
          const midZ = homeZ * 0.55 - 30;
          targetX = midX + Math.cos(a) * (airCfg.patrolRadius * 0.85);
          targetZ = midZ + Math.sin(a * 0.5) * 140;
          dxDt = -Math.sin(a) * airCfg.patrolRadius * 0.85;
          dzDt = Math.cos(a * 0.5) * 70;
        } else if (airCfg.coordinatedCorridor) {
          // Coordinated Joint Security Corridor linking nation airspace with Baghdad periphery
          const cx = homeX * 0.45;
          const cz = homeZ * 0.45;
          const rx = Math.max(95, Math.abs(homeX) * 0.38);
          const rz = Math.max(95, Math.abs(homeZ) * 0.38);
          targetX = cx + Math.cos(a) * rx;
          targetZ = cz + Math.sin(a) * rz;
          dxDt = -Math.sin(a) * rx;
          dzDt = Math.cos(a) * rz;
        } else {
          // Sovereign Airspace CAP orbit around capital/airbase
          targetX = homeX + Math.cos(a) * airCfg.patrolRadius;
          targetZ = homeZ + Math.sin(a) * airCfg.patrolRadius;
          dxDt = -Math.sin(a) * airCfg.patrolRadius;
          dzDt = Math.cos(a) * airCfg.patrolRadius;
        }

        const alt = airCfg.cruiseAltitude + i * 11 + Math.sin(a * 2) * 3.5;
        lod.position.set(targetX, alt, targetZ);
        lod.rotation.order = 'YXZ';
        lod.rotation.y = Math.atan2(dxDt, dzDt);
        lod.rotation.z = status?.atWar ? 0.32 : 0.16;
      }
    }
  }

  private updateConstructionCrews(dt: number): void {
    const crew = this.batteries?.extensions?.constructionCrew;
    if (!crew) return;
    for (let sIdx = 0; sIdx < crew.sites.length; sIdx++) {
      const site = crew.sites[sIdx];
      const pose = computeConstructionCyclePose(sIdx, this.elapsedTime);
      const curH = site.maxBuildHeight * pose.buildingHeightRatio;
      site.risingCore.scale.y = pose.buildingHeightRatio;
      site.risingCore.position.y = 0.2 + curH * 0.5;
      site.rebarGroup.position.y = 0.2 + curH;

      site.loaderGroup.position.set(pose.loaderLocalX, 0.02, pose.loaderLocalZ);
      site.loaderGroup.rotation.y = pose.loaderYaw;
      site.boomPivot.rotation.x = pose.boomLiftRad;
      site.bucketPivot.rotation.x = pose.bucketTiltRad;
      site.loadHeap.visible = pose.carryingLoad;
      for (const w of site.wheels) {
        w.rotation.x -= pose.wheelSpinDelta * dt * 2.2;
      }
    }

    for (let wi = 0; wi < crew.workerAnchors.length; wi++) {
      const wa = crew.workerAnchors[wi];
      const site = crew.sites[wa.siteIdx];
      if (!site) continue;
      const cosR = Math.cos(site.spec.yaw);
      const sinR = Math.sin(site.spec.yaw);
      const sway = Math.sin(this.elapsedTime * 2.6 + wa.phase) * 0.55;
      const lx = wa.localX + sway;
      const lz = wa.localZ;
      const wx = site.spec.x + lx * cosR + lz * sinR;
      const wz = site.spec.z - lx * sinR + lz * cosR;
      const bob = Math.abs(Math.sin(this.elapsedTime * 5.2 + wa.phase)) * 0.08;

      this._constrDummy.position.set(wx, 0.85 + bob, wz);
      this._constrDummy.rotation.set(0, site.spec.yaw + Math.sin(this.elapsedTime + wa.phase) * 0.4, 0);
      this._constrDummy.scale.set(1, 1, 1);
      this._constrDummy.updateMatrix();
      crew.workerTorsoInst.setMatrixAt(wi, this._constrDummy.matrix);

      this._constrDummy.position.set(wx, 1.62 + bob, wz);
      this._constrDummy.updateMatrix();
      crew.workerHelmetInst.setMatrixAt(wi, this._constrDummy.matrix);
    }
    crew.workerTorsoInst.instanceMatrix.needsUpdate = true;
    crew.workerHelmetInst.instanceMatrix.needsUpdate = true;
  }

  private resolveTargetKindAndCodeAt(
    x: number,
    z: number,
    defaultCode = 'TGT',
  ): DesignatedStrikeTarget {
    for (const s of this.secretSites) {
      if (!s.destroyed && Math.hypot(x - s.position[0], z - s.position[2]) <= 68) {
        return {
          x: s.position[0],
          z: s.position[2],
          kind: 'secret_site',
          code: s.code,
          siteId: s.id,
        };
      }
    }
    for (const b of this.isisBlocks) {
      if (!b.destroyed && Math.hypot(x - b.position.x, z - b.position.z) <= 55) {
        return {
          x: b.position.x,
          z: b.position.z,
          kind: 'isis_block',
          code: b.id.toUpperCase(),
          siteId: b.id,
        };
      }
    }
    for (const spec of NATION_SPECS) {
      if (Math.hypot(x - spec.palacePos[0], z - spec.palacePos[2]) <= 120) {
        return {
          x: spec.palacePos[0],
          z: spec.palacePos[2],
          kind: 'nation',
          code: spec.code,
          nationId: spec.id,
        };
      }
    }
    for (const emb of EMBASSY_SPECS) {
      if (Math.hypot(x - emb.position[0], z - emb.position[2]) <= 55) {
        return {
          x: emb.position[0],
          z: emb.position[2],
          kind: 'embassy',
          code: emb.id.slice(0, 2).toUpperCase(),
          embassyId: emb.id,
        };
      }
    }
    return {
      x: Math.round(x),
      z: Math.round(z),
      kind: 'ground',
      code: defaultCode,
    };
  }

  public designateStrikeTargetPoint(target: DesignatedStrikeTarget | null): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.designatedStrikeTarget = target ? { ...target } : null;
    if (this.designatedStrikeTarget) {
      this.tankTargetPoint = new THREE.Vector3(this.designatedStrikeTarget.x, 0.04, this.designatedStrikeTarget.z);
      this.fx.setStrikeTargetMarker(true, this.designatedStrikeTarget.x, this.designatedStrikeTarget.z, this.elapsedTime);
    } else {
      this.fx.setStrikeTargetMarker(false, 0, 0, this.elapsedTime);
    }
    this.audio.playUiClick();
    this.emitHud();
  }

  public designateStrikeTargetFromCrosshair(): void {
    if (this.screenState !== 'playing') return;
    const pt = this.getCrosshairGroundPoint(1800);
    const target = this.resolveTargetKindAndCodeAt(pt.x, pt.z, 'AIM');
    this.designateStrikeTargetPoint(target);
  }

  public designateStrikeTargetFromDrone(): void {
    if (this.screenState !== 'playing' || this.intelDrones.length === 0) return;
    const drone = this.intelDrones[this.selectedIntelDroneIdx % this.intelDrones.length];
    if (!drone) return;
    const target = this.resolveTargetKindAndCodeAt(drone.targetPos.x, drone.targetPos.z, 'UAV');
    this.designateStrikeTargetPoint(target);
  }

  public orderArrestAndSecure(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.arrestOrderTimer = 3.5;
    this.squadOrder = 'attack';
    this.audio.playUiClick();
    this.emitHud();
  }

  private resolveDesertTunnelTarget(): THREE.Vector3 {
    const designated = resolveDesignatedTargetPoint({
      designatedTarget: this.designatedStrikeTarget,
      fallbackTarget: null,
    });
    if (designated) {
      return new THREE.Vector3(designated.x, 4, designated.z);
    }
    const activeFront = this.resolveActiveReserveAxis();
    if (
      this.warDeclared ||
      this.enemies.some((e) => !e.crashing) ||
      this.tanks.some((t) => t.faction === 'enemy' && t.alive) ||
      Math.hypot(activeFront.x, activeFront.z + 46) > 40
    ) {
      return new THREE.Vector3(activeFront.x, 4, activeFront.z);
    }
    const warNation = this.nations.find((n) => n.atWar);
    if (warNation) {
      return new THREE.Vector3(...getNationSpec(warNation.id).palacePos);
    }
    const revealedSecret = this.secretSites.find((s) => s.revealed && !s.destroyed);
    if (revealedSecret) {
      return new THREE.Vector3(...revealedSecret.position);
    }
    const anySecret = this.secretSites.find((s) => !s.destroyed);
    if (anySecret) {
      return new THREE.Vector3(...anySecret.position);
    }
    // Deep desert hostile range well beyond our city & embassies
    return new THREE.Vector3(-168, 4, -850);
  }

  private fireBallisticMissileFromTunnel(
    silo: (typeof this.batteries.extensions.desertTunnels)[number],
    index: number,
    targetPoint: THREE.Vector3,
  ): boolean {
    if (!isWithinDesertTunnelRange(targetPoint.x, targetPoint.z, DESERT_TUNNEL_SPECS[index].position)) {
      return false;
    }
    const p = this.acquireProjectile(true, false, true, false, true);
    if (!p) return false;
    const origin = new THREE.Vector3();
    silo.muzzle.getWorldPosition(origin);
    if (origin.y < 3.5) {
      origin.copy(silo.worldPos).add(new THREE.Vector3(0, 14.5, 0));
    }
    const impact = targetPoint.clone().add(new THREE.Vector3((index - 1) * 12, 2, (index - 1) * 8));
    p.active = true;
    p.fromEnemy = false;
    p.isMissile = true;
    p.isHypersonic = true;
    p.isBallistic = true;
    p.ballisticTimer = 0;
    p.climbingClear = true;
    p.position.copy(origin);
    p.velocity.set(0, 112 + index * 8, 0);
    const strikeProfile = getBallisticStrikeProfile({
      targetKind: this.designatedStrikeTarget?.kind ?? 'generic',
    });
    p.targetSpeed = strikeProfile.cruiseSpeed;
    p.damage = strikeProfile.damage;
    p.blastRadius = strikeProfile.splashRadius;
    p.homing = true;
    p.coldTimer = 0;
    p.turnRate = 5.4;
    p.targetEnemyId = null;
    p.targetWorldPos = impact;
    p.life = 28.0;
    p.smokeTimer = 0;
    p.mesh.position.copy(origin);
    p.mesh.scale.set(2.2, 2.2, 3.0);
    p.mesh.lookAt(_vecC.copy(origin).add(p.velocity));
    p.mesh.visible = true;
    // Hide the static missile inside the silo carriage the moment the real rocket blasts off!
    silo.missileMesh.visible = false;
    this.fx.spawnLaunchPlume(origin, true);
    this.fx.spawnSmokePuff(
      _vecB.set(silo.worldPos.x, 1.8, silo.worldPos.z),
      0xd6d3d1,
      3.0,
      6.4,
      1.8,
      0.85,
      2.6,
      1.1,
    );
    return true;
  }

  public setBallisticLaunchCount(count: number): void {
    this.ballisticLaunchCount = normalizeBallisticCount(count);
    this.audio.playUiClick();
    this.emitHud();
  }

  public launchDesertTunnelStrike(countOverride?: number): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const salvo = normalizeBallisticCount(countOverride ?? this.ballisticLaunchCount);
    this.ballisticSalvoRemaining = salvo;
    const tunnels = this.batteries.extensions.desertTunnels;
    this.audio.playTunnelDoorsOpen();
    const activeSilos = Math.min(tunnels.length, salvo);
    for (let i = 0; i < activeSilos; i++) {
      const silo = tunnels[i];
      if (silo.phase === 'retracted' || silo.phase === 'reloading') {
        silo.phase = 'doors_opening';
        silo.phaseTimer = 0;
      }
    }
    this.trauma = Math.min(1, this.trauma + 0.18);
    this.emitHud();
  }

  private isPlayerNearConvoy(): boolean {
    if (
      this.convoyTahoes.some(
        (t) => Math.hypot(this.playerPos.x - t.position.x, this.playerPos.z - t.position.z) <= 14,
      )
    ) {
      return true;
    }
    return this.convoyHumvees.some(
      (h) => Math.hypot(this.playerPos.x - h.position.x, this.playerPos.z - h.position.z) <= 14,
    );
  }

  public toggleConvoyMode(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    if (this.combatMode === 'convoy') {
      this.convoySpeed = 0;
      this.poetryTrackIndex = 0;
      this.audio.stopConvoyPoetry();
      const rawExitX = THREE.MathUtils.clamp(
        this.convoyPos.x - Math.cos(this.convoyYaw) * 4.5,
        WORLD_PLAYABLE_BOUNDS.minX + 6,
        WORLD_PLAYABLE_BOUNDS.maxX - 4,
      );
      const rawExitZ = THREE.MathUtils.clamp(
        this.convoyPos.z + Math.sin(this.convoyYaw) * 4.5,
        WORLD_PLAYABLE_BOUNDS.minZ + 6,
        WORLD_PLAYABLE_BOUNDS.maxZ - 6,
      );
      const safeExit = resolveCircleObstacleCollision(rawExitX, rawExitZ, 0.85, this.effectiveWorldObstacles);
      this.playerPos.set(safeExit.x, 1.72, safeExit.z);
      this.playerFootY = 0;
      this.playerVelY = 0;
      this.isGrounded = true;
      this.combatMode = 'ground';
      this.camera.fov = this.isZoomed ? 30 : 60;
      this.camera.updateProjectionMatrix();
      this.syncFirstPersonWeaponModel();
      this.audio.playUiClick();
      this.emitHud();
      return;
    }

    if (this.playerJetRig) {
      this.scene.remove(this.playerJetRig.group);
      this.playerJetRig = null;
      this.batteries.parkedJets.stealth_jet.visible = true;
      this.batteries.parkedJets.ru_jet.visible = true;
    }
    if (this.playerTankRig) {
      this.scene.remove(this.playerTankRig.group);
      this.playerTankRig = null;
    }

    this.hqSeated = false;
    this.fireHeld = false;
    this.weaponHolstered = true;
    this.combatMode = 'convoy';
    if (this.convoyTahoes.length > 0) {
      this.convoyPos.copy(this.convoyTahoes[0].position);
      this.convoyYaw = this.convoyTahoes[0].yaw;
    }
    this.aimYaw = this.targetYaw = this.convoyYaw;
    this.aimPitch = this.targetPitch = 0.06;
    this.fpRig.group.visible = false;
    this.camera.fov = 64;
    this.camera.updateProjectionMatrix();
    this.audio.playConvoyHorn();
    this.emitHud();
  }

  public setConvoyDriveMode(mode: ConvoyDriveMode): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.convoyDriveMode = mode;
    this.audio.playUiClick();
    this.emitHud();
  }

  public startDiplomaticConvoy(dest: NationId | 'home'): void {
    if (this.screenState !== 'playing') return;
    if (!canLaunchDiplomaticConvoy(this.nations, dest)) return;
    this.audio.unlock(true);
    this.convoyDestination = dest;
    this.convoyDriveMode = 'chauffeur';
    if (this.combatMode !== 'convoy') {
      this.toggleConvoyMode();
    } else {
      this.audio.playConvoyHorn();
      this.emitHud();
    }
  }

  public setPoetryTrack(trackIndex: number): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const next = Math.max(0, Math.min(4, Math.floor(trackIndex)));
    this.poetryTrackIndex = next;
    if (next === 0) {
      this.audio.stopConvoyPoetry();
    } else {
      this.audio.setConvoyPoetryTrack(next);
    }
    this.emitHud();
  }

  public soundConvoyHorn(): void {
    this.audio.unlock(true);
    this.audio.playConvoyHorn();
  }

  public selectWeapon(weapon: WeaponType): void {
    this.audio.unlock(true);
    this.activeWeapon = weapon;
    this.weaponHolstered = false;
    this.seekerLockProgress = 0;
    this.syncFirstPersonWeaponModel();
    this.audio.playUiClick();
    this.emitHud();
  }

  public setSquadOrder(order: SquadOrder): void {
    this.audio.unlock(true);
    this.squadOrder = order;
    this.audio.playUiClick();
    this.emitHud();
  }

  public toggleForeignPalaceSeat(): void {
    if (this.screenState !== 'playing' || this.combatMode !== 'ground') return;
    this.audio.unlock(true);
    if (this.foreignSeatedNation) {
      const spec = getNationSpec(this.foreignSeatedNation);
      this.foreignSeatedNation = null;
      this.playerFootY = 0.24;
      this.playerPos.set(spec.palacePos[0], 1.96, spec.palacePos[2] - 12.4);
      this.audio.playUiClick();
      this.syncFirstPersonWeaponModel();
      this.emitHud();
      return;
    }

    const nearNation = isNearForeignPalaceChair(this.playerPos.x, this.playerPos.z);
    if (!nearNation) return;
    const status = this.nations.find((n) => n.id === nearNation);
    if (status?.atWar) return;

    const spec = getNationSpec(nearNation);
    this.foreignSeatedNation = nearNation;
    this.hqSeated = false;
    this.fireHeld = false;
    this.weaponHolstered = true;
    this.playerFootY = 0.24;
    this.playerVelY = 0;
    this.isGrounded = true;
    this.playerPos.set(spec.palacePos[0], 1.56, spec.palacePos[2] - 14.8);
    this.aimYaw = this.targetYaw = 0;
    this.aimPitch = this.targetPitch = 0.04;
    this.presidentTalkNation = nearNation;
    this.presidentTalkTimer = 2.5;
    this.audio.playPresidentTalk(Boolean(status?.allied));
    this.syncFirstPersonWeaponModel();
    this.emitHud();
  }

  public talkToForeignPresident(topic: 'greet' | 'alliance' | 'trade'): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const targetId =
      this.foreignSeatedNation ??
      isNearForeignPalaceChair(this.playerPos.x, this.playerPos.z) ??
      isInsideForeignPalace(this.playerPos.x, this.playerPos.z);
    if (!targetId) return;
    const current = this.nations.find((n) => n.id === targetId);
    if (!current || current.atWar) return;

    this.presidentTalkNation = targetId;
    this.presidentTalkTimer = 3.2;

    if (topic === 'alliance') {
      const newlyAllied = !current.allied;
      this.nations = this.nations.map((n) => (n.id === targetId ? { ...n, allied: true } : n));
      if (newlyAllied) {
        this.score += 350;
        this.credits += 400;
        this.updateBestScore();
      }
      this.audio.playPresidentTalk(true);
    } else if (topic === 'trade') {
      this.credits += 250;
      this.score += 120;
      this.updateBestScore();
      this.audio.playPresidentTalk(Boolean(current.allied));
    } else {
      this.score += 50;
      this.updateBestScore();
      this.audio.playPresidentTalk(Boolean(current.allied));
    }
    this.emitHud();
  }

  public toggleHqSeat(): void {
    if (this.screenState !== 'playing' || this.combatMode !== 'ground') return;
    this.audio.unlock(true);
    if (!this.hqSeated) {
      if (!isNearHqDesk(this.playerPos.x, this.playerPos.z)) return;
      this.hqSeated = true;
      this.paradeSeated = false;
      this.foreignSeatedNation = null;
      this.fireHeld = false;
      this.playerFootY = 0.04;
      this.playerVelY = 0;
      this.isGrounded = true;
      this.playerPos.set(0, 1.54, 33.42);
      this.aimYaw = this.targetYaw = 0;
      this.aimPitch = this.targetPitch = 0.02;
    } else {
      this.hqSeated = false;
      this.playerPos.set(0, 1.72, 32.85);
      this.playerFootY = 0;
    }
    this.audio.playUiClick();
    this.syncFirstPersonWeaponModel();
    this.emitHud();
  }

  public goToParadeStand(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    if (this.combatMode !== 'ground') {
      this.returnToGroundDefense();
    }
    this.hqSeated = false;
    this.foreignSeatedNation = null;
    this.paradeSeated = false;
    this.fireHeld = false;
    this.weaponHolstered = true;
    this.playerFootY = PARADE_PLAZA.standHeight;
    this.playerVelY = 0;
    this.isGrounded = true;
    this.playerPos.set(
      PARADE_PLAZA.standWalkPos[0],
      PARADE_PLAZA.standHeight + 1.72,
      PARADE_PLAZA.standWalkPos[2],
    );
    // Face South (+Z) directly across the Grand Parade Avenue without starting the parade automatically
    this.aimYaw = this.targetYaw = Math.PI;
    this.aimPitch = this.targetPitch = -0.025;
    this.syncFirstPersonWeaponModel();
    this.audio.playUiClick();
    this.emitHud();
  }

  public toggleParadeSeat(): void {
    if (this.screenState !== 'playing' || this.combatMode !== 'ground') return;
    this.audio.unlock(true);
    if (!this.paradeSeated) {
      if (!isNearParadeStand(this.playerPos.x, this.playerPos.z)) {
        this.goToParadeStand();
      }
      this.paradeSeated = true;
      this.hqSeated = false;
      this.foreignSeatedNation = null;
      this.fireHeld = false;
      this.weaponHolstered = true;
      this.playerFootY = PARADE_PLAZA.standHeight;
      this.playerVelY = 0;
      this.isGrounded = true;
      this.playerPos.set(
        PARADE_PLAZA.seatPos[0],
        PARADE_PLAZA.standHeight + 1.62,
        PARADE_PLAZA.seatPos[2],
      );
      this.aimYaw = this.targetYaw = Math.PI;
      this.aimPitch = this.targetPitch = -0.015;
    } else {
      this.paradeSeated = false;
      this.playerFootY = PARADE_PLAZA.standHeight;
      this.playerPos.set(
        PARADE_PLAZA.standWalkPos[0],
        PARADE_PLAZA.standHeight + 1.72,
        PARADE_PLAZA.standWalkPos[2],
      );
    }
    this.audio.playUiClick();
    this.syncFirstPersonWeaponModel();
    this.emitHud();
  }

  public startParade(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.paradeActive = true;
    this.audio.playUiClick();
    this.emitHud();
  }

  public stopParade(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.paradeActive = false;
    this.audio.playUiClick();
    this.emitHud();
  }

  public toggleParadeActive(): void {
    if (this.paradeActive) {
      this.stopParade();
    } else {
      this.startParade();
    }
  }

  public setParadeCustomConfig(partial: Partial<ParadeCustomConfig>): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.paradeCustomConfig = {
      ...this.paradeCustomConfig,
      ...partial,
      formationRows: Math.max(3, Math.min(6, Math.round(partial.formationRows ?? this.paradeCustomConfig.formationRows))),
    };
    this.audio.playUiClick();
    this.emitHud();
  }

  public setParadeMode(mode: ParadeMode): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.paradeMode = mode;
    this.audio.playUiClick();
    this.emitHud();
  }

  public cycleParadeMode(dir: 1 | -1 = 1): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.paradeMode = cycleParadeProgram(this.paradeMode, dir);
    this.audio.playUiClick();
    this.emitHud();
  }

  public toggleListening(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.listeningActive = !this.listeningActive;
    this.listenPingTimer = 0.15;
    this.audio.playNegotiationSignal('listen');
    this.emitHud();
  }

  public negotiate(stance: 'truce' | 'escalate'): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const res = resolveNegotiationAction({
      stance,
      warDeclared: this.warDeclared,
      credits: this.credits,
      truceCooldown: this.truceCooldown,
    });
    if (!res.accepted) {
      this.audio.playUiClick();
      this.emitHud();
      return;
    }
    this.credits -= res.creditsSpent;
    this.truceCooldown = res.cooldownSet;
    if (stance === 'truce') {
      this.truceTimer = res.truceDuration;
      for (const e of this.enemies) {
        e.windupTimer = 0;
        e.rig.telegraphRing.visible = false;
      }
      this.audio.playNegotiationSignal('truce');
    } else {
      this.truceTimer = 0;
      this.moraleBoostTimer = res.moraleBoostDuration;
      for (const w of WEAPON_ORDER) {
        this.weaponMag[w] = getWeaponStats(w, this.upgrades).magSize;
        this.reloadTimers[w] = 0;
      }
      this.audio.playNegotiationSignal('escalate');
    }
    this.emitHud();
  }

  public scanSecretSites(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    let newlyRevealed = 0;
    for (const s of this.secretSites) {
      if (!s.revealed && !s.destroyed) {
        s.revealed = true;
        newlyRevealed++;
        const rig = this.batteries.secretSites.find((r) => r.id === s.id);
        if (rig) rig.beaconMesh.visible = true;
      }
    }
    this.intelMapTimer = 0;
    this.audio.playIntelIntercept();
    if (newlyRevealed > 0) {
      this.score += newlyRevealed * 75;
      this.updateBestScore();
    }
    this.emitHud();
  }

  public attachDroneMonitorCanvas(canvas: HTMLCanvasElement | null): void {
    this.droneMonitorCanvas = canvas;
    this.droneFeedImageData = null;
  }

  public toggleIntelDroneMonitor(force?: boolean): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.intelDroneMonitorOpen = force !== undefined ? force : !this.intelDroneMonitorOpen;
    this.droneFeedTimer = 0;
    this.audio.playUiClick();
    this.emitHud();
  }

  public cycleIntelDroneFeed(dir: 1 | -1 = 1): void {
    if (this.intelDrones.length === 0) return;
    const len = this.intelDrones.length;
    this.selectedIntelDroneIdx = (this.selectedIntelDroneIdx + dir + len) % len;
    this.droneFeedTimer = 0;
    this.audio.playUiClick();
  }

  private clearIntelDrones(): void {
    for (const d of this.intelDrones) {
      this.scene.remove(d.mesh);
    }
    this.intelDrones = [];
    if (this.batteries && this.droneMatUsingLive) {
      this.batteries.droneFeedMat.map = this.batteries.droneStandbyTex;
      this.batteries.droneFeedMat.emissiveMap = this.batteries.droneStandbyTex;
      this.batteries.droneFeedMat.needsUpdate = true;
      this.droneMatUsingLive = false;
    }
  }

  public launchIntelDrones(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.clearIntelDrones();

    const targets: THREE.Vector3[] = [];
    for (const s of this.secretSites) {
      if (!s.destroyed) {
        targets.push(new THREE.Vector3(s.position[0], 4, s.position[2]));
      }
    }
    for (const n of this.nations) {
      if (targets.length >= 3) break;
      if (n.atWar) {
        const spec = getNationSpec(n.id);
        targets.push(new THREE.Vector3(spec.palacePos[0], 4, spec.palacePos[2]));
      }
    }
    for (const emb of EMBASSY_SPECS) {
      if (targets.length >= 3) break;
      targets.push(new THREE.Vector3(emb.position[0], 4, emb.position[2]));
    }
    while (targets.length < 3) {
      targets.push(new THREE.Vector3(0, 4, -140));
    }

    for (let i = 0; i < 3; i++) {
      const visual = buildEnemyModel('drone', this.sketchfabRegistry);
      visual.group.scale.setScalar(0.9);
      for (const m of visual.bodyMeshes) {
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.color.setHex(0x38bdf8);
        mat.emissive.setHex(0x0369a1);
        mat.emissiveIntensity = 0.28;
      }
      const tgt = targets[i];
      const pose = computeIntelDroneOrbitPose({
        index: i,
        total: 3,
        elapsedTime: this.elapsedTime,
        targetX: tgt.x,
        targetZ: tgt.z,
      });
      const pos = new THREE.Vector3(pose.x, pose.y, pose.z);
      visual.group.position.copy(pos);
      visual.group.rotation.y = pose.yaw;
      this.scene.add(visual.group);
      this.intelDrones.push({
        id: this.nextIntelDroneId++,
        position: pos,
        yaw: pose.yaw,
        targetPos: tgt,
        life: 65,
        mesh: visual.group,
        rotors: visual.rotors,
      });
    }

    this.selectedIntelDroneIdx = 0;
    this.intelDroneMonitorOpen = true;
    this.droneFeedTimer = 0;
    this.audio.playIntelIntercept();
    this.emitHud();
  }

  private updateIntelDrones(dt: number): void {
    if (this.intelDrones.length === 0) return;
    let removedAny = false;
    for (let i = this.intelDrones.length - 1; i >= 0; i--) {
      const d = this.intelDrones[i];
      d.life -= dt;
      if (d.life <= 0) {
        this.scene.remove(d.mesh);
        this.intelDrones.splice(i, 1);
        removedAny = true;
        continue;
      }
      const pose = computeIntelDroneOrbitPose({
        index: i,
        total: Math.max(1, this.intelDrones.length),
        elapsedTime: this.elapsedTime,
        targetX: d.targetPos.x,
        targetZ: d.targetPos.z,
      });
      d.position.set(pose.x, pose.y, pose.z);
      d.yaw = pose.yaw;
      d.mesh.position.copy(d.position);
      d.mesh.rotation.y = d.yaw;
      for (const r of d.rotors) {
        r.rotation.z += dt * 28;
      }
      for (const site of this.secretSites) {
        if (!site.revealed && !site.destroyed) {
          if (Math.hypot(d.position.x - site.position[0], d.position.z - site.position[2]) < 120) {
            site.revealed = true;
            const rig = this.batteries.secretSites.find((r) => r.id === site.id);
            if (rig) rig.beaconMesh.visible = true;
          }
        }
      }
    }
    if (this.intelDrones.length === 0 && removedAny) {
      this.clearIntelDrones();
      this.emitHud();
    }
  }

  private renderDroneReconFeed(dt: number): void {
    if (this.intelDrones.length === 0) {
      if (this.droneMatUsingLive) {
        this.batteries.droneFeedMat.map = this.batteries.droneStandbyTex;
        this.batteries.droneFeedMat.emissiveMap = this.batteries.droneStandbyTex;
        this.batteries.droneFeedMat.needsUpdate = true;
        this.droneMatUsingLive = false;
      }
      return;
    }

    const insideIntelWing =
      this.combatMode === 'ground' && isInsideOurEmbassy(this.playerPos.x, this.playerPos.z);
    if (!this.intelDroneMonitorOpen && !insideIntelWing) return;

    this.droneFeedTimer -= dt;
    if (this.droneFeedTimer > 0) return;
    this.droneFeedTimer = this.isSoftwareGl || this.isMobilePerf ? 0.42 : 0.28;

    const idx = this.selectedIntelDroneIdx % this.intelDrones.length;
    const drone = this.intelDrones[idx];
    this.droneFeedCam.position.set(drone.position.x, drone.position.y - 1.2, drone.position.z);
    this.droneFeedCam.lookAt(drone.targetPos.x, 1.5, drone.targetPos.z);

    if (!this.droneMatUsingLive) {
      this.batteries.droneFeedMat.map = this.droneFeedRT.texture;
      this.batteries.droneFeedMat.emissiveMap = this.droneFeedRT.texture;
      this.batteries.droneFeedMat.needsUpdate = true;
      this.droneMatUsingLive = true;
    }

    const prevFpVis = this.fpRig.group.visible;
    this.fpRig.group.visible = false;
    const prevTarget = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.droneFeedRT);
    this.renderer.clear();
    this.renderer.render(this.scene, this.droneFeedCam);
    this.renderer.setRenderTarget(prevTarget);
    this.fpRig.group.visible = prevFpVis;

    if (this.intelDroneMonitorOpen && this.droneMonitorCanvas) {
      const ctx = this.droneMonitorCanvas.getContext('2d');
      if (ctx) {
        const w = 256;
        const h = 144;
        this.renderer.readRenderTargetPixels(this.droneFeedRT, 0, 0, w, h, this.dronePixelBuffer);
        if (!this.droneFeedImageData || this.droneFeedImageData.width !== w || this.droneFeedImageData.height !== h) {
          this.droneFeedImageData = ctx.createImageData(w, h);
        }
        const dst = this.droneFeedImageData.data;
        const rowBytes = w * 4;
        for (let y = 0; y < h; y++) {
          const srcOff = (h - 1 - y) * rowBytes;
          const dstOff = y * rowBytes;
          dst.set(this.dronePixelBuffer.subarray(srcOff, srcOff + rowBytes), dstOff);
        }
        ctx.putImageData(this.droneFeedImageData, 0, 0);
        // Clean minimal optical gimbal reticle overlay (zero prose)
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.82)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 18, h * 0.5);
        ctx.lineTo(w * 0.5 - 6, h * 0.5);
        ctx.moveTo(w * 0.5 + 6, h * 0.5);
        ctx.lineTo(w * 0.5 + 18, h * 0.5);
        ctx.moveTo(w * 0.5, h * 0.5 - 14);
        ctx.lineTo(w * 0.5, h * 0.5 - 5);
        ctx.moveTo(w * 0.5, h * 0.5 + 5);
        ctx.lineTo(w * 0.5, h * 0.5 + 14);
        ctx.stroke();
        ctx.strokeRect(10, 10, w - 20, h - 20);
      }
    }
  }

  private getCrosshairGroundPoint(maxRange = 360): THREE.Vector3 {
    const fwd = _vecA.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    let gx: number;
    let gz: number;
    if (fwd.y < -0.04) {
      const t = Math.min(maxRange, Math.max(18, -this.camera.position.y / fwd.y));
      gx = this.camera.position.x + fwd.x * t;
      gz = this.camera.position.z + fwd.z * t;
    } else {
      const hLen = Math.hypot(fwd.x, fwd.z) || 1;
      gx = this.camera.position.x + (fwd.x / hLen) * 95;
      gz = this.camera.position.z + (fwd.z / hLen) * 95;
    }
    gx = THREE.MathUtils.clamp(gx, WORLD_PLAYABLE_BOUNDS.minX + 10, WORLD_PLAYABLE_BOUNDS.maxX - 8);
    gz = THREE.MathUtils.clamp(gz, WORLD_PLAYABLE_BOUNDS.minZ + 10, WORLD_PLAYABLE_BOUNDS.maxZ - 10);
    const safe = resolveCircleObstacleCollision(gx, gz, 3.6, this.effectiveWorldObstacles);
    return new THREE.Vector3(safe.x, 0.04, safe.z);
  }

  public issueTankOrder(order: TankOrder, useCrosshair = true): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.tankOrder = order;

    if (order === 'hold') {
      this.tankTargetPoint = null;
    } else if (order === 'move') {
      this.tankTargetPoint = useCrosshair
        ? this.getCrosshairGroundPoint(320)
        : new THREE.Vector3(0, 0.04, -56);
    } else {
      const eTank = this.tanks.find((x) => x.faction === 'enemy' && x.alive);
      const eMlrs = this.enemyMlrsUnits.find((m) => m.alive);
      if (useCrosshair) {
        const aimPt = this.getCrosshairGroundPoint(360);
        this.tankTargetPoint = aimPt;
      } else if (eTank) {
        this.tankTargetPoint = eTank.position.clone();
      } else if (eMlrs) {
        this.tankTargetPoint = eMlrs.position.clone();
      } else {
        this.tankTargetPoint = this.resolveJointStrikeTarget();
      }
      // Prime ONLY frontline / deployed reserve Tanks, Humvees, and Allied MLRS
      const autoReserve = shouldMobilizeReserves(this.squadOrder, this.directReserveOrder);
      const isTankReady = (tk: ActiveTank) =>
        tk.faction === 'ally' &&
        tk.alive &&
        (!tk.isReserve || tk.reserveDeployed || (!this.reservesMobilized && autoReserve));
      const isHumveeReady = (hm: ActiveHumvee) =>
        hm.alive && (!hm.isReserve || hm.reserveDeployed || (!this.reservesMobilized && autoReserve));
      const isMlrsReady = (am: ActiveAlliedMlrs) =>
        am.alive && (!am.isReserve || am.reserveDeployed || (!this.reservesMobilized && autoReserve));
      let idx = 0;
      for (const tk of this.tanks) {
        if (isTankReady(tk)) {
          tk.fireCooldown = Math.min(tk.fireCooldown, 0.08 + idx * 0.14);
          idx++;
        }
      }
      let hIdx = 0;
      for (const hm of this.humvees) {
        if (isHumveeReady(hm)) {
          hm.fireCooldown = Math.min(hm.fireCooldown, 0.05 + hIdx * 0.08);
          hIdx++;
        }
      }
      let mIdx = 0;
      for (const am of this.alliedMlrsList) {
        if (isMlrsReady(am)) {
          am.fireCooldown = Math.min(am.fireCooldown, 0.15 + mIdx * 0.35);
          mIdx++;
        }
      }
    }

    this.audio.playUiClick();
    this.emitHud();
  }

  public toggleMute(): void {
    this.audio.toggleMute();
    this.emitHud();
  }

  public toggleZoom(): void {
    this.isZoomed = !this.isZoomed;
    if (!this.isZoomed) {
      this.binocularStage = 0;
      const viewSpec = VIEW_DISTANCE_METERS[this.graphicsSettings.viewDistance];
      this.camera.far = viewSpec.far;
      if (this.scene.fog instanceof THREE.FogExp2) {
        this.scene.fog.density = viewSpec.fog;
      }
    }
    const rifleZoomFov =
      this.activeWeapon === 'rifle' ? getFirearmStats(this.activeFirearm, this.upgrades).zoomFov : 30;
    this.camera.fov = this.isZoomed
      ? this.combatMode === 'ground'
        ? rifleZoomFov
        : 30
      : this.combatMode === 'air'
      ? 68
      : 60;
    this.camera.updateProjectionMatrix();
    this.audio.playUiClick();
    this.emitHud();
  }

  public cycleBinoculars(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.binocularStage = ((this.binocularStage + 1) % 4) as BinocularStage;
    const spec = BINOCULAR_STAGES[this.binocularStage] ?? BINOCULAR_STAGES[0];
    const viewSpec = VIEW_DISTANCE_METERS[this.graphicsSettings.viewDistance];
    this.isZoomed = this.binocularStage > 0;
    this.camera.fov = this.binocularStage === 0 ? (this.combatMode === 'air' ? 68 : 60) : spec.fov;
    this.camera.far = this.binocularStage === 0 ? viewSpec.far : Math.max(viewSpec.far, spec.farClip);
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.density =
        this.binocularStage === 0
          ? viewSpec.fog
          : Math.max(0.000022, viewSpec.fog * (1 - this.binocularStage * 0.29));
    }
    this.camera.updateProjectionMatrix();
    this.audio.playUiClick();
    this.emitHud();
  }

  public watchForeignParade(nationId: NationId): void {
    if (this.screenState !== 'playing') return;
    const st = this.nations.find((n) => n.id === nationId);
    if (!st || st.atWar) return;
    this.audio.unlock(true);
    if (this.combatMode !== 'ground') {
      this.returnToGroundDefense();
    }
    const spec = getNationSpec(nationId);
    const stand = getForeignParadeStandPose(spec);
    this.watchingForeignParadeNation = nationId;
    this.hqSeated = false;
    this.paradeSeated = false;
    this.foreignSeatedNation = null;
    this.fireHeld = false;
    this.weaponHolstered = true;
    this.playerFootY = stand.playerSeatPos[1];
    this.playerVelY = 0;
    this.isGrounded = true;
    this.playerPos.set(
      stand.playerSeatPos[0],
      stand.playerSeatPos[1] + 1.56,
      stand.playerSeatPos[2],
    );
    const lookYaw = Math.atan2(
      -(stand.lookTarget[0] - stand.playerSeatPos[0]),
      -(stand.lookTarget[2] - stand.playerSeatPos[2]),
    );
    this.aimYaw = this.targetYaw = lookYaw;
    this.aimPitch = this.targetPitch = -0.04;
    this.syncFirstPersonWeaponModel();
    this.audio.playPresidentTalk(Boolean(st.allied));
    this.emitHud();
  }

  public exitForeignParade(): void {
    if (!this.watchingForeignParadeNation) return;
    const spec = getNationSpec(this.watchingForeignParadeNation);
    const plaza = getForeignParadePlazaSpec(spec);
    this.watchingForeignParadeNation = null;
    this.playerFootY = 0.04;
    this.playerPos.set(plaza.centerX - 11.5, 1.76, plaza.standZ + 6.5);
    this.aimYaw = this.targetYaw = Math.PI;
    this.aimPitch = this.targetPitch = -0.02;
    this.syncFirstPersonWeaponModel();
    this.audio.playUiClick();
    this.emitHud();
  }

  public openSquadBriefing(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.squadBriefingOpen = true;
    this.audio.playUiClick();
    this.emitHud();
  }

  public closeSquadBriefing(): void {
    this.squadBriefingOpen = false;
    this.audio.playUiClick();
    this.emitHud();
  }

  public setSquadMission(battalionId: ReserveBattalionId, mission: SquadMissionTarget): void {
    this.squadMissions = { ...this.squadMissions, [battalionId]: mission };
    this.audio.playUiClick();
    this.emitHud();
  }

  public launchCoordinatedSquadAssault(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const aimPt = this.designatedStrikeTarget
      ? { x: this.designatedStrikeTarget.x, z: this.designatedStrikeTarget.z }
      : (() => {
          const ax = this.resolveActiveReserveAxis();
          return { x: ax.x, z: ax.z };
        })();
    const plan = assignSquadBriefingMissions({
      missions: this.squadMissions,
      objectiveX: aimPt.x,
      objectiveZ: aimPt.z,
    });
    const intelAssign = plan.find((p) => p.battalionId === 'special_intel');
    this.deployForcesAtTarget(aimPt.x, aimPt.z);
    if (intelAssign) {
      this.deploySpecialIntelTeam(intelAssign.targetX, intelAssign.targetZ);
    }
    this.squadBriefingOpen = false;
    this.audio.playReserveMobilize();
    this.emitHud();
  }

  public deployForcesAtTarget(rawX?: number, rawZ?: number): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const fallback = this.getCrosshairGroundPoint(3200);
    const resolved = resolveFreeDeploymentTarget(rawX ?? fallback.x, rawZ ?? fallback.z);
    const targetKind = this.resolveTargetKindAndCodeAt(resolved.x, resolved.z, 'FREE');
    this.nationwideDeployActive = false;
    this.designatedStrikeTarget = {
      ...targetKind,
      x: resolved.x,
      z: resolved.z,
    };
    this.tankTargetPoint = new THREE.Vector3(resolved.x, 0.04, resolved.z);
    this.fx.setStrikeTargetMarker(true, resolved.x, resolved.z, this.elapsedTime);

    this.reservesMobilized = true;
    this.directReserveOrder = true;
    if (this.squadOrder === 'follow') {
      this.squadOrder = 'attack';
    }
    this.ensureFieldCommander();

    // Mobilize up to 36 troops (pulling from idle reserves or strategic pool)
    let mobilizedCount = 0;
    for (const s of this.groundUnits) {
      if (mobilizedCount >= 36) break;
      if (s.faction === 'ally' && s.alive && !s.dying && s.isReserve && !s.reserveDeployed) {
        s.reserveDeployed = true;
        s.escortOrderIndex = mobilizedCount;
        mobilizedCount++;
      }
    }
    if (mobilizedCount < 24 && this.strategicAlliedManpower > 0) {
      const aliveAllies = this.groundUnits.filter((u) => u.faction === 'ally' && u.alive).length;
      const plan = computeLegionReplenishPlan({
        manpowerRemaining: this.strategicAlliedManpower,
        activeAlive: aliveAllies,
        maxActivePool: MAX_ALLIED_SOLDIERS,
        batchSize: 24 - mobilizedCount,
      });
      this.strategicAlliedManpower = plan.nextManpowerRemaining;
      const branches: AlliedForceBranch[] = ['iraq_army', 'pmf', 'ctu'];
      for (let i = 0; i < plan.spawnCount; i++) {
        const pos = new THREE.Vector3(
          FORTIFIED_TRAINING_BASE.centerX + ((i % 4) - 1.5) * 4.5,
          0.04,
          FORTIFIED_TRAINING_BASE.gateZ - 8 - Math.floor(i / 4) * 3,
        );
        const u = this.spawnGroundSoldier(
          'ally',
          i % 4 === 0 ? 'sniper' : 'infantry',
          pos,
          false,
          null,
          i === 0,
          true,
          branches[i % branches.length],
          false,
          null,
          true,
        );
        u.escortOrderIndex = mobilizedCount + i;
      }
    }
    for (const tk of this.tanks) {
      if (tk.faction === 'ally' && tk.alive && tk.isReserve) tk.reserveDeployed = true;
    }
    for (const hm of this.humvees) {
      if (hm.alive && hm.isReserve) hm.reserveDeployed = true;
    }
    for (const am of this.alliedMlrsList) {
      if (am.alive && am.isReserve) am.reserveDeployed = true;
    }

    this.audio.playReserveMobilize();
    this.emitHud();
  }

  public deployNationwideDispersion(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.nationwideDeployActive = true;
    this.designatedStrikeTarget = null;
    this.tankTargetPoint = null;
    this.fx.setStrikeTargetMarker(false, 0, 0);
    this.reservesMobilized = true;
    this.directReserveOrder = true;
    if (this.squadOrder === 'follow') {
      this.squadOrder = 'attack';
    }
    this.ensureFieldCommander();
    let mobilizedCount = 0;
    for (const s of this.groundUnits) {
      if (s.faction === 'ally' && s.alive && !s.dying && s.isReserve) {
        s.reserveDeployed = true;
        s.escortOrderIndex = mobilizedCount++;
      }
    }
    for (const tk of this.tanks) {
      if (tk.faction === 'ally' && tk.alive && tk.isReserve) tk.reserveDeployed = true;
    }
    for (const hm of this.humvees) {
      if (hm.alive && hm.isReserve) hm.reserveDeployed = true;
    }
    for (const am of this.alliedMlrsList) {
      if (am.alive && am.isReserve) am.reserveDeployed = true;
    }
    this.audio.playReserveMobilize();
    this.emitHud();
  }

  public toggleIntelMap(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.intelMapOpen = !this.intelMapOpen;
    this.audio.playUiClick();
    this.emitHud();
  }

  public focusIntelMapNation(nationId: NationId | null): void {
    this.intelFocusNationId = nationId;
    this.audio.playUiClick();
    this.emitHud();
  }

  public toggleSubmarineMode(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    if (this.combatMode === 'submarine') {
      this.returnToGroundDefense();
      return;
    }
    if (this.combatMode === 'convoy') {
      this.poetryTrackIndex = 0;
      this.audio.stopConvoyPoetry();
    }
    if (this.playerJetRig) {
      this.scene.remove(this.playerJetRig.group);
      this.playerJetRig = null;
      this.batteries.parkedJets.stealth_jet.visible = true;
      this.batteries.parkedJets.ru_jet.visible = true;
    }
    if (this.playerTankRig) {
      this.scene.remove(this.playerTankRig.group);
      this.playerTankRig = null;
    }
    this.hqSeated = false;
    this.paradeSeated = false;
    this.foreignSeatedNation = null;
    this.fireHeld = false;
    this.combatMode = 'submarine';
    this.isZoomed = false;
    this.fpRig.group.visible = false;
    this.aimYaw = this.targetYaw = this.submarine.yaw;
    this.aimPitch = this.targetPitch = 0.08;
    this.camera.fov = 64;
    this.camera.updateProjectionMatrix();
    this.audio.playUiClick();
    this.emitHud();
  }

  public setSubmarineDiveInput(dir: number): void {
    if (dir === 0) {
      this.subDiveAutoTarget = null;
      return;
    }
    this.subDiveAutoTarget = dir > 0 ? 18 : 0;
  }

  public toggleSubmarineDive(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    if (this.submarine.targetDepth >= 4) {
      this.subDiveAutoTarget = 0;
      this.submarine = { ...this.submarine, targetDepth: 0 };
    } else {
      this.subDiveAutoTarget = 16;
      this.submarine = { ...this.submarine, targetDepth: 16 };
    }
    this.audio.playUiClick();
    this.emitHud();
  }

  public fireSubmarineMissile(targetPos?: { x: number; z: number }): void {
    if (this.screenState !== 'playing') return;
    if (this.subMissileCd > 0 || this.submarine.missilesReady <= 0) return;
    this.audio.unlock(true);

    let tx: number;
    let tz: number;
    if (targetPos) {
      tx = targetPos.x;
      tz = targetPos.z;
    } else if (this.designatedStrikeTarget) {
      tx = this.designatedStrikeTarget.x;
      tz = this.designatedStrikeTarget.z;
    } else if (this.intelFocusNationId) {
      const nSpec = getNationSpec(this.intelFocusNationId);
      tx = nSpec.palacePos[0];
      tz = nSpec.palacePos[2];
    } else {
      const warN = this.nations.find((n) => n.atWar);
      if (warN) {
        const nSpec = getNationSpec(warN.id);
        tx = nSpec.palacePos[0];
        tz = nSpec.palacePos[2];
      } else {
        const aim = this.getCrosshairGroundPoint(3200);
        tx = aim.x;
        tz = aim.z;
      }
    }

    const scenery = this.batteries?.extensions?.scenery;
    const subRig = scenery?.submarine;
    const slotIdx = Math.max(0, (this.submarine.maxMissiles - this.submarine.missilesReady) % 12);
    const launchWorld = new THREE.Vector3(this.submarine.x, -this.submarine.depth + 3.8, this.submarine.z);
    if (subRig && subRig.launchOrigins[slotIdx]) {
      launchWorld.copy(subRig.launchOrigins[slotIdx]).applyMatrix4(subRig.hullGroup.matrixWorld);
    }

    const p = this.acquireProjectile(true, false, false);
    if (!p) return;

    p.active = true;
    p.fromEnemy = false;
    p.isMissile = true;
    p.isBallistic = true;
    p.ballisticTimer = 0;
    p.climbingClear = false;
    p.isAirDefenseSam = false;
    p.isSubmarineMissile = true;
    p.wasUnderwater = launchWorld.y < 0.2;
    p.position.copy(launchWorld);
    p.velocity.set(0, 26, 0);
    p.targetSpeed = 240;
    p.damage = 420;
    p.blastRadius = 26;
    p.homing = true;
    p.coldTimer = 0;
    p.turnRate = 6.5;
    p.targetEnemyId = null;
    p.targetWorldPos = new THREE.Vector3(tx, 2.0, tz);
    p.life = 28;
    p.smokeTimer = 0;
    p.mesh.position.copy(launchWorld);
    p.mesh.scale.setScalar(2.1);
    p.mesh.lookAt(_vecC.copy(launchWorld).add(p.velocity));
    p.mesh.visible = true;

    this.submarine = {
      ...this.submarine,
      missilesReady: Math.max(0, this.submarine.missilesReady - 1),
    };
    this.subMissileCd = 0.65;
    if (p.wasUnderwater) {
      this.fx.spawnSmokePuff(launchWorld, 0xe0f2fe, 1.8, 7.5, 1.5, 0.85, 1.6, 1.8);
    } else {
      this.fx.spawnLaunchPlume(launchWorld, true);
    }
    this.audio.playMissileLaunch('cold_sam');
    this.emitHud();
  }

  public fireSubmarineAtNation(nationId: NationId): void {
    const spec = getNationSpec(nationId);
    this.intelFocusNationId = nationId;
    this.designateStrikeTargetPoint({
      x: spec.palacePos[0],
      z: spec.palacePos[2],
      kind: 'nation',
      code: spec.nameAr,
      nationId,
    });
    this.fireSubmarineMissile({ x: spec.palacePos[0], z: spec.palacePos[2] });
  }

  public deploySpecialIntelTeam(targetX?: number, targetZ?: number): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const fallback = this.designatedStrikeTarget
      ? { x: this.designatedStrikeTarget.x, z: this.designatedStrikeTarget.z }
      : this.getCrosshairGroundPoint(2400);
    const target = resolveFreeDeploymentTarget(targetX ?? fallback.x, targetZ ?? fallback.z);

    const suvGroup = buildSpecialIntelSuvRig();
    const startPos = new THREE.Vector3(8, 0.04, 18);
    suvGroup.position.copy(startPos);
    this.scene.add(suvGroup);

    this.specialIntelSuvs.push({
      id: this.nextSpecialEntityId++,
      position: startPos,
      yaw: 0,
      targetPos: new THREE.Vector3(target.x, 0.04, target.z),
      dismounted: false,
      group: suvGroup,
    });
    this.deployPocketStealthDrones(target.x, target.z);
    this.audio.playConvoyHorn();
    this.emitHud();
  }

  public deployPocketStealthDrones(targetX?: number, targetZ?: number): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const fallback = this.designatedStrikeTarget
      ? { x: this.designatedStrikeTarget.x, z: this.designatedStrikeTarget.z }
      : this.getCrosshairGroundPoint(2400);
    const target = resolveFreeDeploymentTarget(targetX ?? fallback.x, targetZ ?? fallback.z);

    const existing = this.pocketDrones.length;
    const toAdd = Math.max(0, Math.min(6, 12 - existing));
    for (let i = 0; i < toAdd; i++) {
      const mesh = buildStealthPocketDroneMesh();
      const pose = computePocketDroneOrbitPose({
        droneIndex: existing + i,
        totalDrones: 6,
        centerX: target.x,
        centerZ: target.z,
        elapsedTime: this.elapsedTime,
      });
      const pos = new THREE.Vector3(pose.x, pose.y, pose.z);
      mesh.position.copy(pos);
      mesh.rotation.y = pose.yaw;
      this.scene.add(mesh);
      this.pocketDrones.push({
        id: this.nextSpecialEntityId++,
        position: pos,
        yaw: pose.yaw,
        targetPos: new THREE.Vector3(target.x, 0.04, target.z),
        life: 95,
        mesh,
      });
    }
    this.audio.playIntelIntercept();
    this.emitHud();
  }

  public setVirtualFire(firing: boolean): void {
    this.audio.unlock(true);
    this.fireHeld = firing;
  }

  public setWalkInput(x: number, y: number): void {
    this.walkInput.x = THREE.MathUtils.clamp(x, -1, 1);
    this.walkInput.y = THREE.MathUtils.clamp(y, -1, 1);
  }

  public setVirtualSlew(x: number, y: number): void {
    this.virtualSlew.x = THREE.MathUtils.clamp(x, -1, 1);
    this.virtualSlew.y = THREE.MathUtils.clamp(y, -1, 1);
  }

  public buyUpgrade(slot: UpgradeSlotKey): void {
    this.audio.unlock(true);
    const costMult = getPeaceUpgradeCostMultiplier(this.warDeclared);
    const res = purchaseUpgrade(slot, this.upgrades, this.credits, costMult);
    if (!res.purchased) return;
    this.upgrades = res.upgrades;
    this.credits = res.credits;
    for (const w of WEAPON_ORDER) {
      this.weaponMag[w] = getWeaponStats(w, this.upgrades).magSize;
      this.reloadTimers[w] = 0;
    }
    this.firearmMag = createInitialFirearmMag(this.upgrades);
    this.firearmReloadTimer = 0;
    this.audio.playUpgrade();
    this.emitHud();
  }

  public jump(): void {
    if (this.screenState !== 'playing' || this.combatMode !== 'ground') return;
    if (!this.isGrounded) return;
    this.audio.unlock(true);
    this.playerVelY = 10.2;
    this.isGrounded = false;
    this.audio.playUiClick();
  }

  public toggleThermal(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.thermalActive = !this.thermalActive;
    this.applyEnvironmentVisuals();
    this.audio.playUiClick();
    this.emitHud();
  }

  public toggleTankMode(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    if (this.combatMode === 'tank') {
      this.returnToGroundDefense();
      return;
    }
    if (this.combatMode === 'convoy') {
      this.poetryTrackIndex = 0;
      this.audio.stopConvoyPoetry();
    }
    if (this.playerJetRig) {
      this.scene.remove(this.playerJetRig.group);
      this.playerJetRig = null;
      this.batteries.parkedJets.stealth_jet.visible = true;
      this.batteries.parkedJets.ru_jet.visible = true;
    }
    if (!this.playerTankRig) {
      this.playerTankRig = buildTankUnitRig(
        'ally',
        this.textures?.camoArmorTex,
        this.textures?.armorNormal,
        this.textures?.iraqiFlagTex,
        this.sketchfabRegistry,
        this.makeThermalSyncCallback(0x38bdf8, 0.38),
      );
    }
    this.playerTankHp = PLAYER_TANK_CONFIG.maxHp;
    this.playerTankPos.set(
      THREE.MathUtils.clamp(this.playerPos.x, -110, 110),
      0.04,
      THREE.MathUtils.clamp(this.playerPos.z - 6, -180, 4),
    );
    this.playerTankHullYaw = this.aimYaw;
    this.playerTankTurretYaw = this.aimYaw;
    this.playerTankBarrelPitch = 0.04;
    this.targetPitch = 0.04;
    this.aimPitch = 0.04;
    this.playerTankRig.group.position.copy(this.playerTankPos);
    this.playerTankRig.group.rotation.y = this.playerTankHullYaw;
    this.scene.add(this.playerTankRig.group);

    this.combatMode = 'tank';
    this.isZoomed = false;
    this.fpRig.group.visible = false;
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
    this.applyEnvironmentVisuals();
    this.audio.playTankCannon();
    this.emitHud();
  }

  public deployTankSmokeScreen(): void {
    if (this.screenState !== 'playing' || this.combatMode !== 'tank' || this.smokeScreenCd > 0) return;
    this.audio.unlock(true);
    this.smokeScreenCd = 9.0;
    this.fx.spawnSmokeScreen(this.playerTankPos);
    this.audio.playEwJammer();
    this.emitHud();
  }

  public launchFighterTakeoff(jetType: PlayerJetType): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    this.selectedJet = jetType;

    if (this.combatMode === 'convoy') {
      this.poetryTrackIndex = 0;
      this.audio.stopConvoyPoetry();
    }
    if (this.playerTankRig) {
      this.scene.remove(this.playerTankRig.group);
      this.playerTankRig = null;
    }
    this.batteries.parkedJets.stealth_jet.visible = false;
    this.batteries.parkedJets.ru_jet.visible = true;

    if (this.playerJetRig) {
      this.scene.remove(this.playerJetRig.group);
    }
    this.playerJetRig = buildPlayerJetMesh(jetType, this.textures?.iraqiFlagTex, this.sketchfabRegistry);
    this.jetPos.set(...CARRIER_OPERATIONS.catapultStart);
    this.jetYaw = CARRIER_OPERATIONS.launchHeadingRad;
    this.jetPitch = 0.02;
    this.jetRoll = 0;
    this.jetSpeed = 18;
    this.takeoffTimer = 2.2;
    this.combatMode = 'takeoff';
    this.isZoomed = false;
    this.fpRig.group.visible = false;

    this.playerJetRig.group.position.copy(this.jetPos);
    this.scene.add(this.playerJetRig.group);

    this.fx.spawnSmokePuff(this.jetPos, 0xe2e8f0, 1.4, 4.2, 1.1, 0.5, 1.4, 1.1);
    this.audio.playJetTakeoffAfterburner();
    this.camera.fov = 66;
    this.camera.updateProjectionMatrix();
    this.emitHud();
  }

  public initiateCarrierLanding(): void {
    if (this.screenState !== 'playing') return;
    if (
      this.combatMode === 'ground' ||
      this.combatMode === 'tank' ||
      this.combatMode === 'convoy' ||
      this.combatMode === 'submarine'
    ) {
      this.returnToGroundDefense();
      return;
    }
    if (this.combatMode === 'landing') {
      // Second press completes carrier deck arrest immediately
      this.returnToGroundDefense();
      return;
    }
    this.audio.unlock(true);
    this.fireHeld = false;
    this.combatMode = 'landing';
    this.carrierLandingStage =
      this.jetPos.z < -165 && this.jetPos.x > 160 ? 'glideslope' : 'approach';
    this.audio.playUiClick();
    this.emitHud();
  }

  public returnToGroundDefense(): void {
    if (this.combatMode === 'ground') return;
    if (this.combatMode === 'convoy') {
      this.toggleConvoyMode();
      return;
    }
    if (this.combatMode === 'tank') {
      this.playerPos.set(
        THREE.MathUtils.clamp(this.playerTankPos.x + 3.2, WORLD_PLAYABLE_BOUNDS.minX + 6, WORLD_PLAYABLE_BOUNDS.maxX - 4),
        1.72,
        THREE.MathUtils.clamp(this.playerTankPos.z, WORLD_PLAYABLE_BOUNDS.minZ + 6, WORLD_PLAYABLE_BOUNDS.maxZ - 6),
      );
      this.playerFootY = 0;
      this.playerVelY = 0;
      this.isGrounded = true;
    } else if (this.combatMode === 'submarine') {
      this.playerPos.set(
        112,
        1.72,
        THREE.MathUtils.clamp(this.submarine.z, -280, 280),
      );
      this.playerFootY = 0;
      this.playerVelY = 0;
      this.isGrounded = true;
    }
    this.combatMode = 'ground';
    if (this.playerJetRig) {
      this.scene.remove(this.playerJetRig.group);
      this.playerJetRig = null;
    }
    if (this.playerTankRig) {
      this.scene.remove(this.playerTankRig.group);
      this.playerTankRig = null;
    }
    this.batteries.parkedJets.stealth_jet.visible = true;
    this.batteries.parkedJets.ru_jet.visible = true;
    this.aimYaw = this.targetYaw = 0;
    this.aimPitch = this.targetPitch = 0.04;
    this.camera.fov = this.isZoomed ? 30 : 60;
    this.camera.updateProjectionMatrix();
    this.applyEnvironmentVisuals();
    this.syncFirstPersonWeaponModel();
    this.audio.playUiClick();
    this.emitHud();
  }

  public boardAircraftCarrierDeck(): void {
    if (this.screenState !== 'playing') return;
    if (!isNearAircraftCarrierAccess(this.playerPos.x, this.playerPos.z, this.playerFootY)) return;
    this.audio.unlock(true);
    if (this.combatMode === 'convoy') {
      this.toggleConvoyMode();
    }
    if (this.playerJetRig) {
      this.scene.remove(this.playerJetRig.group);
      this.playerJetRig = null;
      this.batteries.parkedJets.stealth_jet.visible = true;
      this.batteries.parkedJets.ru_jet.visible = true;
    }
    if (this.playerTankRig) {
      this.scene.remove(this.playerTankRig.group);
      this.playerTankRig = null;
    }
    this.hqSeated = false;
    this.paradeSeated = false;
    this.foreignSeatedNation = null;
    this.combatMode = 'ground';
    const [sx, sy, sz] = AIRCRAFT_CARRIER_DECK_BOUNDS.spawnOnDeck;
    this.playerPos.set(sx, sy + 1.72, sz);
    this.playerFootY = sy;
    this.playerVelY = 0;
    this.isGrounded = true;
    this.aimYaw = this.targetYaw = 0;
    this.aimPitch = this.targetPitch = 0;
    this.camera.fov = this.isZoomed ? 30 : 60;
    this.camera.updateProjectionMatrix();
    this.syncFirstPersonWeaponModel();
    this.audio.playUiClick();
    this.emitHud();
  }

  public disembarkAircraftCarrierDeck(): void {
    if (this.screenState !== 'playing') return;
    if (!isOnAircraftCarrierDeck(this.playerPos.x, this.playerPos.z, this.playerFootY)) return;
    this.audio.unlock(true);
    const [dx, , dz] = AIRCRAFT_CARRIER_DECK_BOUNDS.disembarkPoint;
    this.playerPos.set(dx, 1.72, dz);
    this.playerFootY = 0;
    this.playerVelY = 0;
    this.isGrounded = true;
    this.audio.playUiClick();
    this.emitHud();
  }

  public deployCarrierStrikeTeam(zone: CarrierDeploymentZoneId = 'designated'): void {
    if (this.screenState !== 'playing') return;
    if (!canDeployCarrierStrikeTeam(this.playerPos.x, this.playerPos.z, this.playerFootY)) return;
    this.audio.unlock(true);
    const warNation = this.nations.find((n) => n.atWar);
    const warEmb = this.embassies.find((e) => e.atWar);
    const warEmbSpec = warEmb ? EMBASSY_SPECS.find((sp) => sp.id === warEmb.id) : null;
    const warNationPos = warNation ? getNationSpec(warNation.id).palacePos : null;
    const warEmbassyPos = warEmbSpec ? warEmbSpec.position : null;
    const targetZone = resolveCarrierDeploymentZone({
      zone,
      designatedTarget: this.designatedStrikeTarget,
      warNationPos,
      warEmbassyPos,
    });
    const destLabel =
      zone === 'north_coast'
        ? 'NORTH_COAST'
        : zone === 'south_front'
        ? 'SOUTH_FRONT'
        : zone === 'active_war'
        ? 'ACTIVE_WAR'
        : 'CARRIER_OPS';
    this.designatedStrikeTarget = {
      x: targetZone.x,
      z: targetZone.z,
      kind: 'ground',
      code: destLabel,
    };

    const aliveAllies = this.groundUnits.filter((u) => u.faction === 'ally' && u.alive && !u.dying).length;
    const count = Math.min(24, Math.max(0, MAX_ALLIED_SOLDIERS + 120 - aliveAllies));
    const [baseX, , baseZ] = AIRCRAFT_CARRIER_DECK_BOUNDS.disembarkPoint;
    for (let i = 0; i < count; i++) {
      const col = (i % 6) - 2.5;
      const row = Math.floor(i / 6);
      const pos = new THREE.Vector3(baseX + col * 2.2, 0.04, baseZ + row * 2.4);
      const u = this.spawnGroundSoldier(
        'ally',
        i % 5 === 0 ? 'sniper' : 'infantry',
        pos,
        false,
        null,
        i === 0,
        true,
        i % 2 === 0 ? 'ctu' : 'iraq_army',
        false,
        null,
        true,
      );
      u.battalion = i % 3 === 0 ? 'spearhead_armor' : 'flank_capture';
    }
    // Dispatch 2 amphibious assault Humvees from the coastal landing zone
    for (let hi = 0; hi < 2; hi++) {
      const hPos = new THREE.Vector3(baseX - 6 + hi * 12, 0.04, baseZ + 10);
      this.spawnHumveeUnit(hPos, true, true);
      const created = this.humvees[this.humvees.length - 1];
      if (created) created.battalion = 'spearhead_armor';
    }
    this.reservesMobilized = true;
    this.directReserveOrder = true;
    if (this.squadOrder === 'follow') {
      this.squadOrder = 'attack';
    }
    this.ensureFieldCommander();
    this.audio.playConvoyHorn();
    this.emitHud();
  }

  public consultAdvisors(): void {
    if (this.screenState !== 'playing') return;
    this.audio.unlock(true);
    const nationsAtWar = this.nations.filter((n) => n.atWar).length;
    const nationsAllied = this.nations.filter((n) => n.allied).length;
    const alliedSoldiers = this.groundUnits.filter((u) => u.faction === 'ally' && u.alive && !u.dying).length;
    const enemySoldiers = this.groundUnits.filter((u) => u.faction === 'enemy' && u.alive && !u.dying).length;
    const secretSitesRevealed = this.secretSites.filter((s) => s.revealed).length;
    this.advisorsBriefingText = consultAdvisorsBriefing({
      warDeclared: this.warDeclared,
      alliedSoldiers,
      enemySoldiers,
      baseHp: this.baseHp,
      nationsAtWar,
      nationsAllied,
      credits: this.credits,
      reservesMobilized: this.reservesMobilized,
      secretSitesRevealed,
      secretSitesTotal: this.secretSites.length,
    });
    this.audio.playPresidentTalk(nationsAtWar === 0 && !this.warDeclared);
    this.emitHud();
  }

  public dismissAdvisorsBriefing(): void {
    if (!this.advisorsBriefingText) return;
    this.advisorsBriefingText = null;
    this.audio.playUiClick();
    this.emitHud();
  }

  public boardPassengerAirliner(destId: NationId | 'iraq'): void {
    if (this.screenState !== 'playing' || this.combatMode === 'airliner_flight') return;
    const origin = findNearestAirport(this.playerPos.x, this.playerPos.z, 120) ?? IRAQ_AIRPORT_SPEC;
    const dest = destId === 'iraq' ? IRAQ_AIRPORT_SPEC : getNationAirportSpec(getNationSpec(destId));
    if (origin.id === dest.id) return;
    if (destId !== 'iraq') {
      const targetNation = this.nations.find((n) => n.id === destId);
      if (targetNation?.atWar) return;
    }
    this.audio.unlock(true);
    if (this.combatMode === 'convoy') {
      this.toggleConvoyMode();
    }
    if (this.playerJetRig) {
      this.scene.remove(this.playerJetRig.group);
      this.playerJetRig = null;
      this.batteries.parkedJets.stealth_jet.visible = true;
      this.batteries.parkedJets.ru_jet.visible = true;
    }
    if (this.playerTankRig) {
      this.scene.remove(this.playerTankRig.group);
      this.playerTankRig = null;
    }
    this.hqSeated = false;
    this.paradeSeated = false;
    this.foreignSeatedNation = null;
    this.fireHeld = false;
    this.weaponHolstered = true;
    this.fpRig.group.visible = false;

    this.batteries.airlinerRig.visible = true;
    for (const ap of this.batteries.extensions.nationAirports) {
      ap.parkedAirliner.visible = ap.spec.id !== origin.id;
    }

    this.activeFlightOriginSpec = origin;
    this.activeFlightDestSpec = dest;
    this.activeFlight = {
      originId: origin.id,
      destId: dest.id,
      phase: 'boarding',
      progress: 0,
      altitudeM: 0,
      speedKts: 0,
    };
    this.combatMode = 'airliner_flight';
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
    this.audio.playUiClick();
    this.emitHud();
  }

  private updateAirlinerFlight(dt: number): void {
    if (!this.activeFlight || !this.activeFlightOriginSpec || !this.activeFlightDestSpec) {
      this.combatMode = 'ground';
      return;
    }
    this.activeFlight.progress = Math.min(1, this.activeFlight.progress + dt / 14);
    const pose = computePassengerFlightPose({
      origin: this.activeFlightOriginSpec,
      dest: this.activeFlightDestSpec,
      progress: this.activeFlight.progress,
    });
    this.activeFlight.phase = pose.phase;
    this.activeFlight.altitudeM = pose.altitudeM;
    this.activeFlight.speedKts = pose.speedKts;

    this.batteries.airlinerRig.position.set(pose.x, pose.y, pose.z);
    this.batteries.airlinerRig.rotation.order = 'YXZ';
    this.batteries.airlinerRig.rotation.set(-pose.pitch, pose.yaw, 0);

    const sinY = Math.sin(pose.yaw);
    const cosY = Math.cos(pose.yaw);
    this.camera.position.set(pose.x - sinY * 32, pose.y + 9.5, pose.z - cosY * 32);
    this.camera.lookAt(pose.x + sinY * 14, pose.y + 2.8, pose.z + cosY * 14);

    if (this.activeFlight.progress >= 1) {
      const dest = this.activeFlightDestSpec;
      this.batteries.airlinerRig.position.set(
        IRAQ_AIRPORT_SPEC.apronPos[0] - 8,
        0.04,
        IRAQ_AIRPORT_SPEC.apronPos[2] - 4,
      );
      this.batteries.airlinerRig.rotation.set(0, Math.PI * 0.5, 0);
      for (const ap of this.batteries.extensions.nationAirports) {
        ap.parkedAirliner.visible = true;
      }
      this.playerPos.set(dest.apronPos[0] + 10, 1.72, dest.apronPos[2] + 6);
      this.playerFootY = 0;
      this.playerVelY = 0;
      this.isGrounded = true;
      this.currentArrivalNationId = dest.id === 'iraq' ? null : dest.id;
      this.combatMode = 'ground';
      this.activeFlight = null;
      this.activeFlightOriginSpec = null;
      this.activeFlightDestSpec = null;
      this.camera.fov = this.isZoomed ? 30 : 60;
      this.camera.updateProjectionMatrix();
      this.syncFirstPersonWeaponModel();
      this.audio.playUiClick();
      this.emitHud();
    }
  }

  public boardArrivalReceptionMotorcade(): void {
    if (this.screenState !== 'playing') return;
    const nearAp = findNearestAirport(this.playerPos.x, this.playerPos.z, 120);
    const nationId = (nearAp && nearAp.id !== 'iraq' ? nearAp.id : null) ?? this.currentArrivalNationId;
    if (!nationId) return;
    const spec = getNationSpec(nationId);
    const airport = getNationAirportSpec(spec);
    const dx = spec.welcomeGatePos[0] - airport.motorcadePos[0];
    const dz = spec.welcomeGatePos[2] - airport.motorcadePos[2];
    const faceYaw = Math.atan2(-dx, -dz);
    const fwdX = -Math.sin(faceYaw);
    const fwdZ = -Math.cos(faceYaw);
    const rightX = -fwdZ;
    const rightZ = fwdX;

    this.convoyTahoes.forEach((tv, i) => {
      const back = i === 0 ? 0 : i * 7.2;
      const lat = i === 0 ? 0 : (i % 2 === 1 ? -1 : 1) * 2.2;
      tv.position.set(
        airport.motorcadePos[0] - fwdX * back + rightX * lat,
        0.04,
        airport.motorcadePos[2] - fwdZ * back + rightZ * lat,
      );
      tv.yaw = faceYaw;
      tv.rig.group.position.copy(tv.position);
      tv.rig.group.rotation.y = faceYaw;
    });

    this.convoyHumvees.forEach((hv, i) => {
      const back = 11.5 + i * 7.5;
      const lat = (i % 2 === 0 ? -1 : 1) * 4.5;
      hv.position.set(
        airport.motorcadePos[0] - fwdX * back + rightX * lat,
        0.04,
        airport.motorcadePos[2] - fwdZ * back + rightZ * lat,
      );
      hv.yaw = faceYaw;
      hv.rig.group.position.copy(hv.position);
      hv.rig.group.rotation.y = faceYaw;
      hv.gunnerRig.group.position.set(hv.position.x, hv.position.y + 1.55, hv.position.z);
      hv.gunnerRig.group.rotation.y = faceYaw;
    });

    const wps = getNationConvoyWaypoints(spec);
    this.convoyDestination = nationId;
    this.convoyWaypointNation = nationId;
    this.convoyWaypointIdx = Math.max(0, wps.length - 1);
    this.convoyDriveMode = 'chauffeur';
    this.convoySpeed = 0;

    if (this.combatMode !== 'convoy') {
      this.toggleConvoyMode();
    } else {
      this.convoyPos.set(airport.motorcadePos[0], 0.04, airport.motorcadePos[2]);
      this.convoyYaw = faceYaw;
      this.audio.playConvoyHorn();
      this.emitHud();
    }
  }

  private updateNukeGroundAim(): void {
    if (!this.nukeTargetingActive) return;
    const fwd = _vecA.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    if (fwd.y < -0.05) {
      const t = Math.min(420, Math.max(8, -this.camera.position.y / fwd.y));
      this.nukeTargetPoint.set(
        THREE.MathUtils.clamp(this.camera.position.x + fwd.x * t, WORLD_PLAYABLE_BOUNDS.minX + 10, WORLD_PLAYABLE_BOUNDS.maxX + 80),
        0,
        THREE.MathUtils.clamp(this.camera.position.z + fwd.z * t, WORLD_PLAYABLE_BOUNDS.minZ + 10, WORLD_PLAYABLE_BOUNDS.maxZ - 20),
      );
    } else {
      const hLen = Math.hypot(fwd.x, fwd.z) || 1;
      this.nukeTargetPoint.set(
        THREE.MathUtils.clamp(this.camera.position.x + (fwd.x / hLen) * 145, WORLD_PLAYABLE_BOUNDS.minX + 10, WORLD_PLAYABLE_BOUNDS.maxX + 80),
        0,
        THREE.MathUtils.clamp(this.camera.position.z + (fwd.z / hLen) * 145, WORLD_PLAYABLE_BOUNDS.minZ + 10, WORLD_PLAYABLE_BOUNDS.maxZ - 20),
      );
    }
  }

  private aimNukeAtScreenPoint(clientX: number, clientY: number): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    const rayVec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(this.camera);
    const dir = rayVec.sub(this.camera.position).normalize();
    if (dir.y < -0.03) {
      const t = Math.min(440, Math.max(8, -this.camera.position.y / dir.y));
      this.nukeTargetPoint.set(
        THREE.MathUtils.clamp(this.camera.position.x + dir.x * t, WORLD_PLAYABLE_BOUNDS.minX + 10, WORLD_PLAYABLE_BOUNDS.maxX + 80),
        0,
        THREE.MathUtils.clamp(this.camera.position.z + dir.z * t, WORLD_PLAYABLE_BOUNDS.minZ + 10, WORLD_PLAYABLE_BOUNDS.maxZ - 20),
      );
      this.audio.playNukeTargetLock();
      this.emitHud();
    }
  }

  public cancelNukeTargeting(): void {
    if (!this.nukeTargetingActive) return;
    this.nukeTargetingActive = false;
    this.fx.setNukeTargetMarker(false, 0, 0);
    this.emitHud();
  }

  public launchNuclearStrike(): void {
    if (this.screenState !== 'playing' || this.nukeCooldown > 0 || this.activeNuclearIcbm) return;
    this.audio.unlock(true);

    if (!this.nukeTargetingActive) {
      this.nukeTargetingActive = true;
      this.updateNukeGroundAim();
      this.audio.playNukeTargetLock();
      this.emitHud();
      return;
    }

    // Confirm and launch realistic 3D Strategic Nuclear ICBM to the chosen target coordinate!
    this.nukeTargetingActive = false;
    this.fx.setNukeTargetMarker(false, 0, 0);
    this.nukeCooldown = NUKE_COOLDOWN_SECONDS;

    const launchOrigin = new THREE.Vector3(-18, 4.5, -14);
    const mesh = buildDetailedMissileMesh(false, 'nuclear', this.sketchfabRegistry);
    mesh.position.copy(launchOrigin);
    this.scene.add(mesh);

    this.activeNuclearIcbm = {
      position: launchOrigin,
      velocity: new THREE.Vector3(0, 62, -18),
      target: new THREE.Vector3(this.nukeTargetPoint.x, 1.5, this.nukeTargetPoint.z),
      life: 9.0,
      smokeTimer: 0,
      mesh,
    };

    this.fx.spawnLaunchPlume(launchOrigin, true);
    this.audio.playHypersonicLaunch();
    this.trauma = Math.min(1, this.trauma + 0.45);
    this.emitHud();
  }

  private detonateNuclearAt(impactPos: THREE.Vector3): void {
    this.nukeFlashTimer = 0.95;
    this.trauma = 1.0;

    this.fx.spawnNuclearBlast(impactPos, this.camera.position);
    this.audio.playNuclearDetonation();

    // Splash damage scaled accurately from chosen nuclear ground zero
    for (const rig of this.batteries.embassies) {
      const dmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        rig.worldPos.x,
        rig.worldPos.z,
        NUKE_BLAST_RADIUS + 30,
        420,
      );
      if (dmg > 0) {
        const res = applyEmbassyAttack(this.embassies, rig.id, dmg, 'embassy');
        this.embassies = res.nextEmbassies;
        this.warDeclared = res.anyWarDeclared;
        this.updateEmbassyDamageVisual(rig.id);
        if (res.newlyDeclaredWar) this.onNewWarDeclared(rig.id);
      }
    }

    for (const pRig of this.batteries.palaces) {
      const dmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        pRig.worldPos.x,
        pRig.worldPos.z,
        NUKE_BLAST_RADIUS + 30,
        480,
      );
      if (dmg > 0) {
        const res = applyEmbassyAttack(this.embassies, pRig.id, dmg, 'palace');
        this.embassies = res.nextEmbassies;
        this.warDeclared = res.anyWarDeclared;
        this.updateEmbassyDamageVisual(pRig.id);
        if (res.newlyDeclaredWar) this.onNewWarDeclared(pRig.id);
      }
    }

    for (const iRig of this.batteries.infraRigs) {
      const dmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        iRig.worldPos.x,
        iRig.worldPos.z,
        NUKE_BLAST_RADIUS + 20,
        360,
      );
      if (dmg > 0) {
        const res = applyInfraDamage(this.infra, iRig.id, dmg);
        this.infra = res.nextInfra;
        this.updateInfraDamageVisual(iRig.id);
      }
    }

    for (const enemy of this.enemies) {
      const dmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        enemy.position.x,
        enemy.position.z,
        NUKE_BLAST_RADIUS + 55,
        550,
      );
      if (!enemy.crashing && dmg > 0) {
        enemy.hp = 0;
        enemy.crashing = true;
        enemy.crashSpin = (Math.random() > 0.5 ? 1 : -1) * 4.2;
        this.kills++;
        this.score += ENEMY_CONFIGS[enemy.type].rewardScore;
        this.credits += ENEMY_CONFIGS[enemy.type].rewardCredits;
      }
    }

    for (const s of this.groundUnits) {
      if (s.faction === 'enemy' && s.alive && !s.dying) {
        const dmg = computeNukeSplashDamage(
          impactPos.x,
          impactPos.z,
          s.position.x,
          s.position.z,
          NUKE_BLAST_RADIUS + 15,
          300,
        );
        if (dmg > 0) {
          s.hp = 0;
          this.markSoldierDying(s);
          this.kills++;
          this.credits += 75;
          this.score += 110;
        }
      }
    }

    for (const t of this.tanks) {
      if (t.faction === 'enemy' && t.alive) {
        const dmg = computeNukeSplashDamage(
          impactPos.x,
          impactPos.z,
          t.position.x,
          t.position.z,
          NUKE_BLAST_RADIUS + 20,
          450,
        );
        if (dmg > 0) {
          this.damageEnemyTank(t, dmg);
        }
      }
    }

    for (const b of this.cityBuildings) {
      const dmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        b.x,
        b.z,
        NUKE_BLAST_RADIUS + 28,
        520,
      );
      if (dmg > 0) {
        this.damageCityBuilding(b, dmg, new THREE.Vector3(b.x, Math.min(b.h * 0.45, 10), b.z));
      }
    }

    for (let hi = 0; hi < RESIDENTIAL_HOUSE_SPECS.length; hi++) {
      if (this.destroyedHouses.has(hi)) continue;
      const h = RESIDENTIAL_HOUSE_SPECS[hi];
      const dmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        h.x,
        h.z,
        NUKE_BLAST_RADIUS + 24,
        480,
      );
      if (dmg > 0) {
        this.damageResidentialHouse(hi, dmg, new THREE.Vector3(h.x, 2.5, h.z));
      }
    }

    for (let mi = 0; mi < MOSQUE_SPECS.length; mi++) {
      if (this.destroyedMosques.has(mi)) continue;
      const m = MOSQUE_SPECS[mi];
      const dmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        m.x,
        m.z,
        NUKE_BLAST_RADIUS + 24,
        460,
      );
      if (dmg > 0) {
        this.damageMosque(mi, dmg, new THREE.Vector3(m.x, 4.0, m.z));
      }
    }

    for (let ci = 0; ci < COVER_BARRIER_SPECS.length; ci++) {
      if (this.destroyedCovers.has(ci)) continue;
      const cb = COVER_BARRIER_SPECS[ci];
      const dmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        cb.x,
        cb.z,
        NUKE_BLAST_RADIUS + 18,
        360,
      );
      if (dmg > 0) {
        this.damageCoverBarrier(ci, dmg, new THREE.Vector3(cb.x, 0.8, cb.z));
      }
    }

    for (const nr of this.batteries.extensions.nations) {
      const mDmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        nr.ministryPos.x,
        nr.ministryPos.z,
        NUKE_BLAST_RADIUS + 26,
        460,
      );
      if (mDmg > 0) {
        this.damageForeignMinistry(nr.id, mDmg, nr.ministryPos.clone());
      }
      const bDmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        nr.milBasePos.x,
        nr.milBasePos.z,
        NUKE_BLAST_RADIUS + 26,
        460,
      );
      if (bDmg > 0) {
        this.damageForeignMilBase(nr.id, bDmg, nr.milBasePos.clone());
      }
    }

    for (const m of this.enemyMlrsUnits) {
      if (!m.alive) continue;
      const dmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        m.position.x,
        m.position.z,
        NUKE_BLAST_RADIUS + 22,
        420,
      );
      if (dmg > 0) {
        this.damageEnemyMlrs(m, dmg);
      }
    }

    let wallBreachedByNuke = false;
    for (const w of this.nationWalls) {
      if (w.destroyed) continue;
      const dmg = computeNukeSplashDamage(
        impactPos.x,
        impactPos.z,
        w.cx,
        w.cz,
        NUKE_BLAST_RADIUS + 35,
        620,
      );
      if (dmg > 0) {
        w.hp = Math.max(0, w.hp - dmg);
        this.declareWarOnNation(w.nationId);
        const rig = this.batteries.extensions.nationWalls.find((r) => r.id === w.id);
        if (w.hp <= 0) {
          w.destroyed = true;
          wallBreachedByNuke = true;
          if (rig) {
            rig.intactGroup.visible = false;
            rig.rubbleGroup.visible = true;
          }
          this.kills++;
          this.score += 180;
        } else if (rig) {
          rig.intactMat.color.lerp(new THREE.Color(0x1f1d1b), 0.45);
        }
      }
    }
    if (wallBreachedByNuke) {
      this.rebuildEffectiveWorldObstacles();
    }

    this.updateBestScore();
    this.emitHud();
  }

  public fireBatterySalvo(): void {
    if (this.screenState !== 'playing' || this.combatMode !== 'ground') return;
    this.audio.unlock(true);
    const systems: WeaponType[] = ['patriot', 'thaad', 's400', 'hq9'];
    let fired = 0;
    for (const w of systems) {
      if (this.weaponMag[w] <= 0) continue;
      this.launchSingleBatteryRound(w, this.seekerCandidateId);
      this.weaponMag[w]--;
      if (this.weaponMag[w] <= 0) {
        this.reloadTimers[w] = getWeaponStats(w, this.upgrades).reloadTime;
      }
      fired++;
    }
    if (fired > 0) {
      this.trauma = Math.min(1, this.trauma + 0.3);
      this.emitHud();
    }
  }

  // ---- ENVIRONMENT & SPECIAL OPS ----

  private applyEnvironmentVisuals(): void {
    if (!this.scene || !this.skyRig) return;
    const mods = getEnvironmentTacticalModifiers({
      timeOfDay: this.timeOfDay,
      weather: this.weather,
      infra: this.infra,
      ewJamActive: this.ewJamTimer > 0,
    });

    // Physically based Atmospheric Scattering + Cloud Layer + Night Starfield + Thermal FLIR mode
    let cloudTint = 0xffffff;
    let cloudOpacity = 0.58;
    let starOpacity = 0.0;
    let fogHex = 0xe8d5b3;
    let fogDensity = 0.00022;
    let sunHex = 0xfff1d4;
    let sunIntensity = 3.25;
    let sunPos: [number, number, number] = [62, 52, 88];
    let hemiSky = 0xdbeafe;
    let hemiGround = 0xb99866;
    let hemiInt = 1.15;
    let turbidity = 4.6;
    let rayleigh = 1.55;
    let mieCoefficient = 0.0022;
    let mieDirectionalG = 0.8;

    if (this.timeOfDay === 'sunset') {
      cloudTint = 0xfdba74;
      cloudOpacity = 0.78;
      fogHex = 0xd99b72;
      fogDensity = 0.00056;
      sunHex = 0xff9f5a;
      sunIntensity = 2.2;
      sunPos = [-95, 11, -135];
      hemiSky = 0xfbbf24;
      hemiGround = 0x443528;
      hemiInt = 0.72;
      turbidity = 8.4;
      rayleigh = 2.85;
      mieCoefficient = 0.012;
      mieDirectionalG = 0.9;
    } else if (this.timeOfDay === 'night') {
      cloudTint = 0x1e293b;
      cloudOpacity = 0.42;
      starOpacity = 0.88;
      fogHex = 0x0b1324;
      fogDensity = 0.00068;
      sunHex = 0x93c5fd;
      sunIntensity = 0.72;
      sunPos = [-45, -18, -95];
      hemiSky = 0x1e3a8a;
      hemiGround = 0x0f172a;
      hemiInt = 0.48;
      turbidity = 1.6;
      rayleigh = 0.25;
      mieCoefficient = 0.002;
    }

    if (this.weather === 'fog') {
      fogDensity = Math.max(fogDensity, 0.0036);
      cloudTint = this.timeOfDay === 'night' ? 0x1e293b : 0xcbd5e1;
      cloudOpacity = 0.92;
      starOpacity = 0.0;
      sunIntensity *= 0.65;
      turbidity = 12;
    } else if (this.weather === 'rain') {
      fogDensity = Math.max(fogDensity, 0.0014);
      cloudTint = this.timeOfDay === 'night' ? 0x111827 : 0x64748b;
      cloudOpacity = 0.94;
      starOpacity = 0.0;
      sunIntensity *= 0.72;
      turbidity = 10;
    } else if (this.weather === 'storm') {
      fogDensity = Math.max(fogDensity, 0.0022);
      cloudTint = 0x334155;
      cloudOpacity = 0.96;
      starOpacity = 0.0;
      fogHex = this.timeOfDay === 'night' ? 0x090d16 : 0x475569;
      sunIntensity *= 0.45;
      turbidity = 14;
    }

    if (this.thermalActive) {
      cloudTint = 0x0f172a;
      cloudOpacity = 0.35;
      fogHex = 0x070d18;
      fogDensity = 0.00035;
      sunHex = 0x94a3b8;
      sunIntensity = 1.1;
      hemiSky = 0x1e293b;
      hemiGround = 0x090d16;
      hemiInt = 0.55;
      turbidity = 1.2;
      rayleigh = 0.12;
    }

    const uniforms = this.skyRig.sky.material.uniforms;
    uniforms['turbidity'].value = turbidity;
    uniforms['rayleigh'].value = rayleigh;
    uniforms['mieCoefficient'].value = mieCoefficient;
    uniforms['mieDirectionalG'].value = mieDirectionalG;
    uniforms['sunPosition'].value.set(...sunPos).normalize().multiplyScalar(400);

    this.skyRig.cloudMat.color.setHex(cloudTint);
    this.skyRig.cloudMat.opacity = cloudOpacity;
    this.skyRig.starsMat.opacity = starOpacity;

    (this.scene.fog as THREE.FogExp2).color.setHex(fogHex);
    (this.scene.fog as THREE.FogExp2).density = fogDensity;
    this.sunLight.color.setHex(sunHex);
    this.sunLight.intensity = sunIntensity;
    this.sunLight.position.set(sunPos[0], Math.max(18, sunPos[1]), sunPos[2]);
    this.hemiLight.color.setHex(hemiSky);
    this.hemiLight.groundColor.setHex(hemiGround);
    this.hemiLight.intensity = hemiInt;

    // Night city windows & searchlights (blackout turns them off when power_plant is destroyed!)
    this.batteries.cityNightMat.emissiveIntensity = mods.cityLightsOn ? 1.25 : 0.0;
    this.batteries.cityFacadeMat.emissiveIntensity = mods.cityLightsOn ? 1.1 : 0.0;
    for (const beam of this.batteries.nightLightBeams) {
      beam.visible = this.timeOfDay === 'night' && mods.cityLightsOn && !this.thermalActive;
    }
    const scenery = this.batteries.extensions?.scenery;
    if (scenery) {
      scenery.urbanPool.winMat.emissiveIntensity = mods.cityLightsOn ? 1.15 : 0.0;
    }
    for (const cone of this.batteries.extensions?.baseWatchtowerLights ?? []) {
      cone.visible = (this.timeOfDay === 'night' || this.timeOfDay === 'sunset') && mods.cityLightsOn && !this.thermalActive;
    }

    this.renderer.toneMappingExposure = this.thermalActive
      ? 0.88
      : this.timeOfDay === 'night'
        ? 0.82
        : 0.68;

    // Highlight hot hostile & cool allied signatures when Thermal / FLIR mode is active
    for (const e of this.enemies) {
      for (const m of e.rig.bodyMeshes) {
        const mat = m.material as THREE.MeshStandardMaterial;
        if (this.thermalActive) {
          mat.emissive.setHex(0xffedd5);
          mat.emissiveIntensity = 1.35;
        } else if (e.hitFlashTimer <= 0) {
          mat.emissiveIntensity = 0;
        }
      }
    }
    for (const t of this.tanks) {
      if (!t.alive) continue;
      for (const m of t.rig.bodyMeshes) {
        const mat = m.material as THREE.MeshStandardMaterial;
        if (this.thermalActive) {
          mat.emissive.setHex(t.faction === 'enemy' ? 0xfb923c : 0x38bdf8);
          mat.emissiveIntensity = t.faction === 'enemy' ? 1.25 : 0.36;
        } else {
          mat.emissiveIntensity = 0;
        }
      }
    }
    if (this.playerTankRig) {
      for (const m of this.playerTankRig.bodyMeshes) {
        const mat = m.material as THREE.MeshStandardMaterial;
        if (this.thermalActive) {
          mat.emissive.setHex(0x38bdf8);
          mat.emissiveIntensity = 0.38;
        } else {
          mat.emissiveIntensity = 0;
        }
      }
    }

    this.fx.setWeatherPrecipitation(
      this.weather === 'rain' || this.weather === 'storm',
      this.weather === 'storm',
    );
  }

  private launchSwarmDrones(): void {
    this.audio.playMissileLaunch('manpads');
    const battleTarget = this.resolveActiveReserveAxis();
    for (let i = 0; i < 5; i++) {
      const rig = buildEnemyModel('drone', this.sketchfabRegistry);
      rig.group.scale.setScalar(0.55);
      const startPos = new THREE.Vector3(
        battleTarget.x - 14 + i * 7,
        18,
        battleTarget.z + 92,
      );
      rig.group.position.copy(startPos);
      this.scene.add(rig.group);

      const targetAir =
        this.enemies
          .filter((e) => !e.crashing)
          .sort((a, b) => a.position.distanceTo(battleTarget) - b.position.distanceTo(battleTarget))[0] ||
        null;
      const targetPos = targetAir
        ? targetAir.position.clone()
        : new THREE.Vector3(
            battleTarget.x + (i - 2) * 5,
            4.5,
            battleTarget.z + (i % 2 === 0 ? -4 : 4),
          );

      this.swarmDrones.push({
        position: startPos,
        velocity: new THREE.Vector3(0, 12, -26),
        targetPos,
        targetEnemyId: targetAir ? targetAir.id : null,
        life: 10.0,
        smokeTimer: 0,
        mesh: rig.group,
      });
    }
  }

  private launchParatrooperDrop(): void {
    this.audio.playJetFlyby();
    const battleTarget = this.resolveActiveReserveAxis();
    const mesh = buildCargoTransportRig(this.sketchfabRegistry);
    const startPos = new THREE.Vector3(
      battleTarget.x + (Math.random() - 0.5) * 12,
      68,
      battleTarget.z + 75,
    );
    mesh.position.copy(startPos);
    this.scene.add(mesh);
    this.cargoPlanes.push({
      position: startPos,
      velocity: new THREE.Vector3(0, 0, -34),
      dropsRemaining: 5,
      dropTimer: 0.9,
      life: 8.5,
      mesh,
    });
  }

  private launchNavalBarrage(): void {
    this.audio.playNavalSalvo();
    const designated = resolveDesignatedTargetPoint({
      designatedTarget: this.designatedStrikeTarget,
      fallbackTarget: null,
    });
    const activeFront = this.resolveActiveReserveAxis();
    const warNation = this.nations.find((n) => n.atWar);
    const warWalls = warNation
      ? this.nationWalls.filter((w) => w.nationId === warNation.id && !w.destroyed)
      : [];
    const origin = new THREE.Vector3();

    for (let i = 0; i < 4; i++) {
      const p = this.acquireProjectile(true, false, true);
      if (!p) break;

      const muzzles = this.batteries.navalMuzzles;
      if (muzzles.length > 0) {
        const idx = (this.batteryFireCycles.naval + i) % muzzles.length;
        muzzles[idx].getWorldPosition(origin);
      } else {
        origin.copy(this.batteries.carrierDeckOrigin);
      }

      const airTarget = designated ? null : this.enemies.find((e) => !e.crashing);
      const wallTarget = warWalls.length > 0 ? warWalls[i % warWalls.length] : null;
      const tgtPos = designated
        ? new THREE.Vector3(designated.x + (Math.random() - 0.5) * 12, 4.5, designated.z + (Math.random() - 0.5) * 12)
        : airTarget
        ? airTarget.position.clone()
        : wallTarget
        ? new THREE.Vector3(wallTarget.cx + (Math.random() - 0.5) * 6, 4.5, wallTarget.cz + (Math.random() - 0.5) * 6)
        : new THREE.Vector3(
            activeFront.x + (Math.random() - 0.5) * 14,
            4.5,
            activeFront.z + (Math.random() - 0.5) * 14,
          );

      p.active = true;
      p.fromEnemy = false;
      p.isMissile = true;
      p.position.copy(origin);
      p.velocity.set(0, 32, 0);
      p.targetSpeed = 215;
      p.damage = 280;
      p.blastRadius = 16;
      p.homing = true;
      p.coldTimer = 0;
      p.turnRate = 8.8;
      p.targetEnemyId = airTarget ? airTarget.id : null;
      p.targetWorldPos = airTarget ? null : tgtPos;
      p.life = 14.0;
      p.smokeTimer = 0;
      p.mesh.position.copy(origin);
      p.mesh.scale.setScalar(1.65);
      p.mesh.lookAt(_vecC.copy(origin).add(p.velocity));
      p.mesh.visible = true;
      this.fx.spawnLaunchPlume(origin, true);
    }
    this.batteryFireCycles.naval += 4;
  }

  private launchArtilleryBarrage(): void {
    this.audio.playTankCannon();
    const designated = resolveDesignatedTargetPoint({
      designatedTarget: this.designatedStrikeTarget,
      fallbackTarget: null,
    });
    const baseTarget = designated
      ? new THREE.Vector3(designated.x, 2.5, designated.z)
      : this.resolveActiveReserveAxis();

    for (let i = 0; i < 6; i++) {
      const p = this.acquireProjectile(true, false, false);
      if (!p) break;
      const origin = new THREE.Vector3(-12 + i * 4.8, 4.5, -18);
      const tgt = new THREE.Vector3(
        baseTarget.x + (Math.random() - 0.5) * 24,
        1.2,
        baseTarget.z + (Math.random() - 0.5) * 22,
      );
      p.active = true;
      p.fromEnemy = false;
      p.isMissile = true;
      p.position.copy(origin);
      p.velocity.set((tgt.x - origin.x) * 0.35, 58 + i * 3, (tgt.z - origin.z) * 0.35);
      p.targetSpeed = 195;
      p.damage = 240;
      p.blastRadius = 15;
      p.homing = true;
      p.coldTimer = 0;
      p.turnRate = 5.6;
      p.targetEnemyId = null;
      p.targetWorldPos = tgt;
      p.life = 14.0;
      p.smokeTimer = 0;
      p.mesh.position.copy(origin);
      p.mesh.scale.setScalar(1.55);
      p.mesh.lookAt(_vecC.copy(origin).add(p.velocity));
      p.mesh.visible = true;
      this.fx.spawnLaunchPlume(origin, true);
    }
    this.trauma = Math.min(1, this.trauma + 0.35);
  }

  private resolveJointStrikeTarget(override?: THREE.Vector3): THREE.Vector3 {
    if (override) return override.clone();
    const designated = resolveDesignatedTargetPoint({
      designatedTarget: this.designatedStrikeTarget,
      fallbackTarget: null,
    });
    if (designated) return new THREE.Vector3(designated.x, 4, designated.z);
    const revealedSecret = this.secretSites.find((s) => s.revealed && !s.destroyed);
    if (revealedSecret) return new THREE.Vector3(...revealedSecret.position);
    const activeEnemy = this.enemies.find((e) => !e.crashing);
    if (activeEnemy) return activeEnemy.position.clone();
    const enemyTank = this.tanks.find((t) => t.faction === 'enemy' && t.alive);
    if (enemyTank) return enemyTank.position.clone();
    const warNation = this.nations.find((n) => n.atWar);
    if (warNation) {
      const intactWall = this.nationWalls.find((w) => w.nationId === warNation.id && !w.destroyed);
      if (intactWall) return new THREE.Vector3(intactWall.cx, 4, intactWall.cz);
      const ns = getNationSpec(warNation.id);
      return new THREE.Vector3(ns.palacePos[0], 4, ns.palacePos[2]);
    }
    const warEmb = this.embassies.find((e) => e.atWar) || this.embassies[1];
    const spec = EMBASSY_SPECS.find((s) => s.id === warEmb.id);
    return spec
      ? new THREE.Vector3(spec.position[0], 4, spec.position[2])
      : new THREE.Vector3(0, 4, -142);
  }

  private spawnSortieJet(target: THREE.Vector3): void {
    const rig = buildPlayerJetMesh('stealth_jet', this.textures?.iraqiFlagTex, this.sketchfabRegistry);
    const startPos = new THREE.Vector3(...CARRIER_OPERATIONS.catapultStart);
    rig.group.position.copy(startPos);
    this.scene.add(rig.group);
    this.audio.playJetFlyby();
    this.sortieJets.push({
      id: this.nextSortieId++,
      position: startPos,
      target: target.clone(),
      phase: 'launch',
      timer: 1.35,
      bombsDropped: false,
      rig,
    });
  }

  private launchJointStrike(overrideTarget?: THREE.Vector3): void {
    const target = this.resolveJointStrikeTarget(overrideTarget);
    const activeSecretTargets = this.secretSites
      .filter((s) => s.revealed && !s.destroyed)
      .map((s) => new THREE.Vector3(...s.position));
    const pickStrikeTarget = (idx: number) =>
      activeSecretTargets.length > 0 && !overrideTarget
        ? activeSecretTargets[idx % activeSecretTargets.length]
        : target;

    // 1. Land Armor: Nearest 3 frontline or deployed Allied M1A2 Tanks
    const autoReserve = shouldMobilizeReserves(this.squadOrder, this.directReserveOrder);
    const allyTanks = this.tanks
      .filter(
        (t) =>
          t.faction === 'ally' &&
          t.alive &&
          (!t.isReserve || t.reserveDeployed || (!this.reservesMobilized && autoReserve)),
      )
      .sort((a, b) => a.position.distanceTo(target) - b.position.distanceTo(target))
      .slice(0, 3);
    const origin = new THREE.Vector3();
    allyTanks.forEach((tank, tIdx) => {
      const subTarget = pickStrikeTarget(tIdx);
      tank.rig.turret.lookAt(subTarget.x, Math.max(2, subTarget.y), subTarget.z);
      tank.rig.muzzle.getWorldPosition(origin);
      const p = this.acquireProjectile(true, false, false);
      if (p) {
        const dir = _vecA.copy(subTarget).sub(origin).normalize();
        p.active = true;
        p.fromEnemy = false;
        p.isMissile = true;
        p.position.copy(origin);
        p.velocity.copy(dir).multiplyScalar(175);
        p.targetSpeed = 175;
        p.damage = 220;
        p.blastRadius = 14;
        p.homing = true;
        p.coldTimer = 0.08;
        p.turnRate = 6.2;
        p.targetEnemyId = null;
        p.targetWorldPos = subTarget.clone();
        p.life = 5.5;
        p.smokeTimer = 0;
        p.mesh.position.copy(origin);
        p.mesh.lookAt(_vecC.copy(origin).add(p.velocity));
        p.mesh.visible = true;
        this.fx.spawnLaunchPlume(origin, false);
      }
    });
    if (allyTanks.length > 0) this.audio.playTankCannon();

    // 2. Allied MLRS Rocket Artillery Units fire synchronized precision salvos (never unmobilized Reserves!)
    this.alliedMlrsList.forEach((m, mIdx) => {
      if (
        !m.alive ||
        (m.isReserve && !m.reserveDeployed && (this.reservesMobilized || !autoReserve))
      ) {
        return;
      }
      const subTarget = pickStrikeTarget(mIdx);
      m.rig.yawGroup.rotation.y = Math.atan2(-(subTarget.x - m.position.x), -(subTarget.z - m.position.z)) - m.rig.group.rotation.y;
      for (let s = 0; s < 3; s++) {
        const p = this.acquireProjectile(true, false, false);
        if (!p) break;
        const tubeIdx = s % m.rig.muzzles.length;
        const muz = m.rig.muzzles[tubeIdx];
        muz.getWorldPosition(origin);
        p.active = true;
        p.fromEnemy = false;
        p.isMissile = true;
        p.position.copy(origin);
        p.velocity.set((subTarget.x - origin.x) * 0.35, 58 + s * 3, (subTarget.z - origin.z) * 0.35);
        p.targetSpeed = 178;
        p.damage = 210;
        p.blastRadius = 14;
        p.homing = true;
        p.coldTimer = 0;
        p.turnRate = 6.0;
        p.targetEnemyId = null;
        p.targetWorldPos = subTarget.clone();
        p.life = 10.0;
        p.smokeTimer = 0;
        p.mesh.position.copy(origin);
        p.mesh.scale.setScalar(1.55);
        p.mesh.lookAt(_vecC.copy(origin).add(p.velocity));
        p.mesh.visible = true;
        if (m.rig.railMissiles?.[tubeIdx] && m.rig.reloadTimers) {
          m.rig.railMissiles[tubeIdx].visible = false;
          m.rig.reloadTimers[tubeIdx] = 7.5;
        }
        this.fx.spawnLaunchPlume(origin, true);
      }
      this.audio.playMlrsSalvoLaunch(3);
    });

    // 3. Sea Fleet: 2 Naval VLS Missiles from Destroyers
    const navalMuzzles = this.batteries.navalMuzzles;
    for (let i = 0; i < 2; i++) {
      const subTarget = pickStrikeTarget(i);
      const p = this.acquireProjectile(true, false, true);
      if (!p) break;
      if (navalMuzzles.length > 0) {
        navalMuzzles[(this.batteryFireCycles.naval + i) % navalMuzzles.length].getWorldPosition(origin);
      } else {
        origin.copy(this.batteries.carrierDeckOrigin);
      }
      p.active = true;
      p.fromEnemy = false;
      p.isMissile = true;
      p.position.copy(origin);
      p.velocity.set(0, 26, 0);
      p.targetSpeed = 200;
      p.damage = 260;
      p.blastRadius = 15;
      p.homing = true;
      p.coldTimer = 0.22;
      p.turnRate = 8.4;
      p.targetEnemyId = null;
      p.targetWorldPos = subTarget.clone();
      p.life = 7.0;
      p.smokeTimer = 0;
      p.mesh.position.copy(origin);
      p.mesh.lookAt(_vecC.copy(origin).add(p.velocity));
      p.mesh.visible = true;
      this.fx.spawnLaunchPlume(origin, true);
    }
    this.batteryFireCycles.naval += 2;
    this.audio.playNavalSalvo();

    // 4. Air Force: Launch Unified Flagship Fighter Jet Sortie from Aircraft Carrier
    this.spawnSortieJet(target);
    this.trauma = Math.min(1, this.trauma + 0.3);
  }

  private updateSortieJets(dt: number): void {
    for (let i = this.sortieJets.length - 1; i >= 0; i--) {
      const sj = this.sortieJets[i];
      sj.timer -= dt;
      const desired = _vecA;
      let speed = 96;

      if (sj.phase === 'launch') {
        desired.set(sj.position.x, 48, sj.position.z - 80).sub(sj.position);
        speed = 68;
        if (sj.timer <= 0) {
          sj.phase = 'inbound';
          sj.timer = 6.5;
        }
      } else if (sj.phase === 'inbound') {
        desired.set(sj.target.x, Math.max(46, sj.target.y + 38), sj.target.z).sub(sj.position);
        speed = 112;
        if (!sj.bombsDropped && Math.hypot(desired.x, desired.z) < 42) {
          sj.bombsDropped = true;
          for (let m = 0; m < 2; m++) {
            const p = this.acquireProjectile(true, false, false);
            if (!p) break;
            p.active = true;
            p.fromEnemy = false;
            p.isMissile = true;
            p.position.copy(sj.position).add(new THREE.Vector3(m === 0 ? -2.2 : 2.2, -1.2, 0));
            p.velocity.copy(sj.target).sub(p.position).normalize().multiplyScalar(170);
            p.targetSpeed = 170;
            p.damage = 250;
            p.blastRadius = 15;
            p.homing = true;
            p.coldTimer = 0;
            p.turnRate = 8.0;
            p.targetEnemyId = null;
            p.targetWorldPos = sj.target.clone();
            p.life = 4.2;
            p.smokeTimer = 0;
            p.mesh.position.copy(p.position);
            p.mesh.lookAt(_vecC.copy(p.position).add(p.velocity));
            p.mesh.visible = true;
            this.fx.spawnLaunchPlume(p.position, false);
          }
          this.audio.playMissileLaunch('manpads');
          sj.phase = 'egress';
          sj.timer = 4.5;
        } else if (sj.timer <= 0) {
          sj.phase = 'egress';
          sj.timer = 4.5;
        }
      } else {
        desired.set(CARRIER_OPERATIONS.approachEntry[0], 56, CARRIER_OPERATIONS.approachEntry[2]).sub(sj.position);
        speed = 104;
        if (desired.length() < 26 || sj.timer <= 0) {
          this.scene.remove(sj.rig.group);
          this.sortieJets.splice(i, 1);
          continue;
        }
      }

      if (desired.lengthSq() > 0.01) {
        desired.normalize();
        sj.position.addScaledVector(desired, speed * dt);
        sj.rig.group.position.copy(sj.position);
        sj.rig.group.lookAt(_vecB.copy(sj.position).add(desired));
        sj.rig.group.rotateY(Math.PI);
      }
      const pulse = 0.85 + Math.sin(this.elapsedTime * 36 + sj.id) * 0.2;
      for (const fl of sj.rig.afterburners) {
        fl.scale.set(1, 1, pulse);
      }
    }
  }

  // ---- INTERNAL HELPERS ----

  private syncFirstPersonWeaponModel(): void {
    if (!this.fpRig) return;
    const insidePeacePalace = (() => {
      const fn = isInsideForeignPalace(this.playerPos.x, this.playerPos.z);
      if (!fn) return false;
      const st = this.nations.find((n) => n.id === fn);
      return Boolean(st && !st.atWar);
    })();
    const insideMinistry = isInsideAnyMinistryOfDefense(this.playerPos.x, this.playerPos.z);
    const insidePeaceMinistry =
      insideMinistry === 'iraq' ||
      (insideMinistry !== null && !this.nations.find((n) => n.id === insideMinistry)?.atWar);
    const insideCityDiplomatic =
      isInsideCityEmbassyHall(this.playerPos.x, this.playerPos.z) !== null ||
      isInsideCityPalace(this.playerPos.x, this.playerPos.z) !== null;
    const hideFp =
      this.screenState !== 'playing' ||
      this.combatMode !== 'ground' ||
      isInsideOurEmbassy(this.playerPos.x, this.playerPos.z) ||
      insidePeacePalace ||
      insidePeaceMinistry ||
      insideCityDiplomatic ||
      this.foreignSeatedNation !== null ||
      this.paradeSeated ||
      (this.weaponHolstered && this.holsterLerp >= 0.96);

    this.fpRig.group.visible = !hideFp;
    if (hideFp) return;

    this.fpRig.rifleGroup.visible = this.activeWeapon === 'rifle';
    if (this.activeWeapon === 'rifle') {
      for (const fid of FIREARM_ORDER) {
        this.fpRig.rifleSubGroups[fid].visible = fid === this.activeFirearm;
      }
    }
    this.fpRig.manpadsGroup.visible = this.activeWeapon === 'manpads';
    this.fpRig.heavyAaGroup.visible = this.activeWeapon === 'heavy_aa';
    this.fpRig.laserGroup.visible = this.activeWeapon === 'laser';
    this.fpRig.designatorGroup.visible =
      this.activeWeapon === 'patriot' ||
      this.activeWeapon === 'thaad' ||
      this.activeWeapon === 's400' ||
      this.activeWeapon === 'hq9' ||
      this.activeWeapon === 'hypersonic';
  }

  private updateEmbassyDamageVisual(id: EmbassyId): void {
    const status = this.embassies.find((e) => e.id === id);
    const baseHex =
      id === 'us_embassy' ? 0xd8dee9 : id === 'ru_embassy' ? 0xe5d8c8 : 0xdccbb4;

    const rig = this.batteries.embassies.find((e) => e.id === id);
    if (status && rig) {
      const ratio = status.hp / Math.max(1, status.maxHp);
      rig.facadeMat.color.setHex(baseHex).lerp(_sootColor, (1 - ratio) * 0.88);
      if (status.hp <= 0) {
        rig.group.scale.y = 0.16;
        if (!this.destroyedEmbassies.has(id)) {
          this.destroyedEmbassies.add(id);
          this.rebuildEffectiveWorldObstacles();
          this.fx.spawnDebrisBurst(rig.worldPos.clone().setY(3.5), 10, 5.2);
          this.fx.spawnBlastCraterAndRubble(rig.worldPos, 1.35);
        }
      } else {
        rig.group.scale.y = ratio < 0.7 ? Math.max(0.42, 0.42 + (ratio / 0.7) * 0.58) : 1;
      }
    }

    const pRig = this.batteries.palaces.find((p) => p.id === id);
    if (status && pRig) {
      const pRatio = status.palaceHp / Math.max(1, status.palaceMaxHp);
      pRig.facadeMat.color.setHex(baseHex).lerp(_sootColor, (1 - pRatio) * 0.88);
      if (status.palaceHp <= 0) {
        pRig.group.scale.y = 0.16;
        pRig.presidentGroup.visible = false;
        if (!this.destroyedPalaces.has(id)) {
          this.destroyedPalaces.add(id);
          this.rebuildEffectiveWorldObstacles();
          this.fx.spawnDebrisBurst(pRig.worldPos.clone().setY(4.2), 12, 5.8);
          this.fx.spawnBlastCraterAndRubble(pRig.worldPos, 1.5);
        }
      } else {
        pRig.group.scale.y = pRatio < 0.7 ? Math.max(0.38, 0.38 + (pRatio / 0.7) * 0.62) : 1;
      }
    }
  }

  private updateInfraDamageVisual(id: InfraId): void {
    const st = this.infra.find((i) => i.id === id);
    const rig = this.batteries.infraRigs.find((r) => r.id === id);
    if (!st || !rig) return;
    const ratio = st.hp / Math.max(1, st.maxHp);
    rig.bodyMat.color.lerp(_sootColor, (1 - ratio) * 0.62);
    if (st.destroyed) {
      rig.group.scale.y = 0.18;
      if (!this.destroyedInfra.has(id)) {
        this.destroyedInfra.add(id);
        this.rebuildEffectiveWorldObstacles();
      }
      this.applyEnvironmentVisuals();
    } else if (ratio < 0.7) {
      rig.group.scale.y = Math.max(0.48, 0.48 + (ratio / 0.7) * 0.52);
    }
  }

  private damageCityBuilding(b: CityBuildingRuntime, dmg: number, hitPos: THREE.Vector3): void {
    b.hp = Math.max(0, b.hp - dmg);
    const dmgRatio = 1 - b.hp / Math.max(1, b.maxHp);
    const { bldgInst, crownTowerInst, roofInst, sketchfabLayers } = this.batteries.citySkyscrapers;
    const csTarget = SKETCHFAB_MODELS.city_skyscraper.targetSize;

    const charColor = _dmgColor.setHex(b.tone).lerp(_sootColor, Math.min(0.92, dmgRatio * 0.96));
    bldgInst.setColorAt(b.id, charColor);
    crownTowerInst.setColorAt(b.id, charColor);
    if (bldgInst.instanceColor) bldgInst.instanceColor.needsUpdate = true;
    if (crownTowerInst.instanceColor) crownTowerInst.instanceColor.needsUpdate = true;

    const mainH = b.h * 0.72;
    const crownH = b.h * 0.28;
    const justCollapsed = b.hp <= 0 && !b.collapsed;
    if (justCollapsed) {
      b.collapsed = true;
      this.destroyedBuildings.add(b.id);
      this.rebuildEffectiveWorldObstacles();
      this.kills++;
      this.credits += 180;
      this.score += 260;
      this.updateBestScore();
      this.fx.spawnDebrisBurst(new THREE.Vector3(b.x, Math.max(4, b.h * 0.4), b.z), 10, 5.5);
      this.fx.spawnBlastCraterAndRubble(new THREE.Vector3(b.x, 0.06, b.z), 1.55);
      this.audio.playExplosion(1.18);
    }

    const bodyCollapseScale = b.collapsed ? 0.14 : Math.max(0.55, 1 - dmgRatio * 0.45);
    const collapsedMainH = mainH * bodyCollapseScale;
    const tiltFactor = b.collapsed ? 1.0 : Math.max(0, (dmgRatio - 0.3) / 0.7);

    _dmgDummy.position.set(b.x, collapsedMainH * 0.5, b.z);
    _dmgDummy.rotation.set(b.tiltX * tiltFactor * 0.65, 0, b.tiltZ * tiltFactor * 0.65);
    _dmgDummy.scale.set(b.w, collapsedMainH, b.d);
    _dmgDummy.updateMatrix();
    bldgInst.setMatrixAt(b.id, _dmgDummy.matrix);
    bldgInst.instanceMatrix.needsUpdate = true;

    const crownScaleY = b.collapsed ? 0.12 : Math.max(0.35, 1 - dmgRatio * 0.65);
    const collapsedCrownH = crownH * crownScaleY;
    _dmgDummy.position.set(
      b.x + b.tiltZ * tiltFactor * 2.6,
      b.collapsed ? collapsedMainH * 0.75 : collapsedMainH + collapsedCrownH * 0.42,
      b.z - b.tiltX * tiltFactor * 2.6,
    );
    _dmgDummy.rotation.set(b.tiltX * tiltFactor * 1.8, 0.12 * tiltFactor, b.tiltZ * tiltFactor * 1.8);
    _dmgDummy.scale.set(b.w * 0.74, collapsedCrownH, b.d * 0.74);
    _dmgDummy.updateMatrix();
    crownTowerInst.setMatrixAt(b.id, _dmgDummy.matrix);
    crownTowerInst.instanceMatrix.needsUpdate = true;

    const roofTopY = collapsedMainH + collapsedCrownH * 0.85;
    _dmgDummy.position.set(b.x - 1.0, b.collapsed ? 0.65 : roofTopY + 0.6, b.z + 0.8);
    _dmgDummy.rotation.set(b.tiltX * 2.5 * tiltFactor, 0.2, b.tiltZ * 2.5 * tiltFactor);
    _dmgDummy.scale.set(b.w * 0.32, b.collapsed ? 0.6 : 1.6, b.d * 0.32);
    _dmgDummy.updateMatrix();
    roofInst.setMatrixAt(b.id * 2, _dmgDummy.matrix);

    _dmgDummy.position.set(b.x + 1.4, b.collapsed ? 0.45 : roofTopY + 1.4, b.z - 0.8);
    _dmgDummy.rotation.set(b.tiltX * 3.4 * tiltFactor, 0, b.tiltZ * 3.4 * tiltFactor);
    _dmgDummy.scale.set(0.32, b.collapsed ? 0.9 : 4.2, 0.32);
    _dmgDummy.updateMatrix();
    roofInst.setMatrixAt(b.id * 2 + 1, _dmgDummy.matrix);
    roofInst.instanceMatrix.needsUpdate = true;

    if (sketchfabLayers && sketchfabLayers.length > 0) {
      _dmgDummy.position.set(b.x, 0, b.z);
      _dmgDummy.rotation.set(b.tiltX * tiltFactor * 0.65, 0, b.tiltZ * tiltFactor * 0.65);
      _dmgDummy.scale.set(
        b.w / csTarget[0],
        (b.h * bodyCollapseScale) / csTarget[1],
        b.d / csTarget[2],
      );
      _dmgDummy.updateMatrix();
      for (const sfInst of sketchfabLayers) {
        sfInst.setMatrixAt(b.id, _dmgDummy.matrix);
        sfInst.setColorAt(b.id, charColor);
        sfInst.instanceMatrix.needsUpdate = true;
        if (sfInst.instanceColor) sfInst.instanceColor.needsUpdate = true;
      }
    }

    this.addActiveFire(
      new THREE.Vector3(hitPos.x, Math.min(collapsedMainH, Math.max(1.4, hitPos.y)), hitPos.z),
      b.collapsed ? 1.35 : 1.0,
      b.collapsed ? 24 : 16,
    );
  }

  private markSoldierDying(s: GroundSoldierUnit): void {
    if (s.dying) return;
    s.dying = true;
    s.collapseProgress = 0;
    if (s.faction === 'enemy' && s.embassyId) {
      const pool = this.embassyDefensePools[s.embassyId];
      if (pool) {
        pool.aliveCount = Math.max(0, pool.aliveCount - 1);
        pool.deadCount += 1;
      }
    }
  }

  private registerVehicleWreck(
    kind: 'tank' | 'humvee' | 'mlrs',
    id: number,
    group: THREE.Group,
    pos: THREE.Vector3,
    tiltSign = 1,
  ): void {
    group.visible = true;
    group.position.set(pos.x, Math.max(-0.22, pos.y - 0.18), pos.z);
    group.rotation.x = tiltSign * 0.14;
    group.rotation.z = -tiltSign * 0.17;
    // Zero-allocation shared charred wreck materials + realistic blown-turret tilt
    let meshIdx = 0;
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.material = meshIdx % 3 === 0 ? _charredDarkMat : _charredMetalMat;
        meshIdx++;
      } else if (obj !== group && obj.children.length > 0 && obj.position.y > 0.8) {
        obj.rotation.x = tiltSign * 0.24;
        obj.rotation.z = -tiltSign * 0.2;
      }
    });
    if (!this.vehicleWrecks.some((w) => w.kind === kind && w.id === id)) {
      this.vehicleWrecks.push({ kind, id, group });
    }
    // Permanent battlefield wrecks with frozen matrix updates for strict zero-lag performance
    group.updateMatrixWorld(true);
    group.traverse((obj) => {
      obj.matrixAutoUpdate = false;
      obj.updateMatrix();
    });
  }

  private damageResidentialHouse(idx: number, dmg: number, hitPos: THREE.Vector3): void {
    if (this.destroyedHouses.has(idx)) return;
    const h = RESIDENTIAL_HOUSE_SPECS[idx];
    const ch = this.batteries?.cityHouses;
    if (!h || !ch) return;
    const maxHp = Math.round(95 + h.h * 8);
    this.houseHp[idx] = Math.max(0, (this.houseHp[idx] ?? maxHp) - dmg);
    const dmgRatio = 1 - this.houseHp[idx] / Math.max(1, maxHp);
    _dmgColor.setHex(h.tone).lerp(_sootColor, Math.min(0.9, dmgRatio * 0.96));
    ch.houseWallInst.setColorAt(idx, _dmgColor);
    ch.houseUpperInst.setColorAt(idx, _dmgColor);
    _dmgColor.setHex(h.roofTone).lerp(_sootColor, Math.min(0.9, dmgRatio * 0.96));
    ch.houseRoofInst.setColorAt(idx, _dmgColor);
    ch.housePorchInst.setColorAt(idx, _dmgColor);
    if (ch.houseWallInst.instanceColor) ch.houseWallInst.instanceColor.needsUpdate = true;
    if (ch.houseUpperInst.instanceColor) ch.houseUpperInst.instanceColor.needsUpdate = true;
    if (ch.houseRoofInst.instanceColor) ch.houseRoofInst.instanceColor.needsUpdate = true;
    if (ch.housePorchInst.instanceColor) ch.housePorchInst.instanceColor.needsUpdate = true;

    const justDestroyed = this.houseHp[idx] <= 0;
    const scaleY = justDestroyed ? 0.14 : Math.max(0.62, 1 - dmgRatio * 0.38);
    const yaw = h.yawQuarter * Math.PI * 0.5;
    const setHP = (
      inst: THREE.InstancedMesh,
      index: number,
      lx: number,
      ly: number,
      lz: number,
      sx: number,
      sy: number,
      sz: number,
      tilt = 0,
    ) => {
      _dmgHouseParent.position.set(h.x, 0, h.z);
      _dmgHouseParent.rotation.set(tilt * 0.16, yaw, -tilt * 0.14);
      _dmgHouseChild.position.set(lx, ly, lz);
      _dmgHouseChild.scale.set(sx, sy, sz);
      _dmgHouseParent.updateMatrixWorld(true);
      inst.setMatrixAt(index, _dmgHouseChild.matrixWorld);
      inst.instanceMatrix.needsUpdate = true;
    };
    const collapsedH = h.h * scaleY;
    const baseY = 0.13;
    setHP(ch.houseWallInst, idx, 0, baseY + collapsedH * 0.5, 0, h.w, collapsedH, h.d, dmgRatio);
    const style = h.style;
    const upperH = (style === 1 ? 2.4 : style === 3 ? 2.1 : 1.65) * (justDestroyed ? 0.18 : 0.72);
    const upperW = style === 2 ? h.w * 0.68 : style === 3 ? h.w * 0.58 : h.w * 0.48;
    const upperD = style === 2 ? h.d * 0.62 : style === 3 ? h.d * 0.56 : h.d * 0.46;
    const upperX = style === 0 ? -h.w * 0.16 : style === 3 ? h.w * 0.14 : 0;
    const upperZ = style === 1 ? 0 : -h.d * 0.15;
    setHP(ch.houseUpperInst, idx, upperX, baseY + collapsedH + upperH * 0.4, upperZ, upperW, upperH, upperD, dmgRatio * 1.4);
    setHP(ch.houseRoofInst, idx, 0, baseY + collapsedH + 0.16, 0, h.w + 0.55, 0.34, h.d + 0.55, dmgRatio);
    setHP(ch.houseAcInst, idx, h.w * 0.2, baseY + collapsedH + 0.3, h.d * 0.15, 0.9, 0.35, 0.8, dmgRatio);
    if (justDestroyed) {
      this.destroyedHouses.add(idx);
      this.rebuildEffectiveWorldObstacles();
      setHP(ch.housePorchInst, idx, 0, -2, 0, 0.01, 0.01, 0.01);
      setHP(ch.houseDoorInst, idx, 0, -2, 0, 0.01, 0.01, 0.01);
      setHP(ch.houseDoorFrameInst, idx, 0, -2, 0, 0.01, 0.01, 0.01);
      setHP(ch.houseBalconyInst, idx, 0, -2, 0, 0.01, 0.01, 0.01);
      for (let wi = 0; wi < 8; wi++) {
        setHP(ch.houseWinInst, idx * 8 + wi, 0, -2, 0, 0.01, 0.01, 0.01);
      }
      this.kills++;
      this.credits += 110;
      this.score += 150;
      this.updateBestScore();
      this.fx.spawnDebrisBurst(new THREE.Vector3(h.x, 2.8, h.z), 8, 4.5);
      this.fx.spawnBlastCraterAndRubble(new THREE.Vector3(h.x, 0.06, h.z), 1.15);
      this.audio.playExplosion(1.0);
    }
    this.addActiveFire(new THREE.Vector3(hitPos.x, 1.4, hitPos.z), justDestroyed ? 1.2 : 0.85, 18);
  }

  private damageMosque(idx: number, dmg: number, hitPos: THREE.Vector3): void {
    if (this.destroyedMosques.has(idx)) return;
    const m = MOSQUE_SPECS[idx];
    const cm = this.batteries?.cityMosques;
    if (!m || !cm) return;
    this.mosqueHp[idx] = Math.max(0, (this.mosqueHp[idx] ?? 240) - dmg);
    const dmgRatio = 1 - this.mosqueHp[idx] / 240;
    _dmgColor.setHex(0xffffff).lerp(_sootColor, dmgRatio * 0.88);
    cm.mHallInst.setColorAt(idx, _dmgColor);
    cm.mDomeInst.setColorAt(idx, _dmgColor);
    cm.mMinaretInst.setColorAt(idx, _dmgColor);
    if (cm.mHallInst.instanceColor) cm.mHallInst.instanceColor.needsUpdate = true;
    if (cm.mDomeInst.instanceColor) cm.mDomeInst.instanceColor.needsUpdate = true;
    if (cm.mMinaretInst.instanceColor) cm.mMinaretInst.instanceColor.needsUpdate = true;

    const justDestroyed = this.mosqueHp[idx] <= 0;
    const scaleY = justDestroyed ? 0.16 : Math.max(0.62, 1 - dmgRatio * 0.38);
    _dmgDummy.position.set(m.x, 4.2 * scaleY, m.z);
    _dmgDummy.rotation.set(justDestroyed ? 0.12 : 0, 0, justDestroyed ? -0.1 : 0);
    _dmgDummy.scale.set(m.w, 8.4 * scaleY, m.d);
    _dmgDummy.updateMatrix();
    cm.mHallInst.setMatrixAt(idx, _dmgDummy.matrix);
    cm.mHallInst.instanceMatrix.needsUpdate = true;

    _dmgDummy.position.set(m.x, 8.3 * scaleY, m.z);
    _dmgDummy.scale.set(5.2, 4.8 * (justDestroyed ? 0.25 : 0.85), 5.2);
    _dmgDummy.updateMatrix();
    cm.mDomeInst.setMatrixAt(idx, _dmgDummy.matrix);
    cm.mDomeInst.instanceMatrix.needsUpdate = true;

    const mx = m.x + m.w * 0.42;
    const mz = m.z - m.d * 0.42;
    _dmgDummy.position.set(mx, 11 * scaleY, mz);
    _dmgDummy.rotation.set(justDestroyed ? 0.42 : 0, 0, justDestroyed ? 0.32 : 0);
    _dmgDummy.scale.set(1, scaleY, 1);
    _dmgDummy.updateMatrix();
    cm.mMinaretInst.setMatrixAt(idx, _dmgDummy.matrix);
    cm.mMinaretInst.instanceMatrix.needsUpdate = true;
    _dmgDummy.position.set(mx, 23.8 * scaleY, mz);
    _dmgDummy.updateMatrix();
    cm.mSpireInst.setMatrixAt(idx, _dmgDummy.matrix);
    cm.mSpireInst.instanceMatrix.needsUpdate = true;

    if (cm.sketchfabLayers.length > 0) {
      const mTarget = SKETCHFAB_MODELS.mosque_building.targetSize;
      _dmgDummy.position.set(m.x, 0, m.z);
      _dmgDummy.scale.set(m.w / mTarget[0], scaleY, m.d / mTarget[2]);
      _dmgDummy.updateMatrix();
      for (const sf of cm.sketchfabLayers) {
        sf.setMatrixAt(idx, _dmgDummy.matrix);
        sf.instanceMatrix.needsUpdate = true;
      }
    }

    if (justDestroyed) {
      this.destroyedMosques.add(idx);
      this.rebuildEffectiveWorldObstacles();
      this.kills++;
      this.credits += 150;
      this.score += 220;
      this.updateBestScore();
      this.fx.spawnDebrisBurst(new THREE.Vector3(m.x, 4.0, m.z), 10, 5.0);
      this.fx.spawnBlastCraterAndRubble(new THREE.Vector3(m.x, 0.06, m.z), 1.35);
      this.audio.playExplosion(1.1);
    }
    this.addActiveFire(new THREE.Vector3(hitPos.x, 2.0, hitPos.z), 1.15, 22);
  }

  private damageCoverBarrier(idx: number, dmg: number, hitPos: THREE.Vector3): void {
    if (this.destroyedCovers.has(idx)) return;
    const cb = COVER_BARRIER_SPECS[idx];
    const cbRig = this.batteries?.extensions?.coverBarriers;
    if (!cb || !cbRig) return;
    this.coverHp[idx] = Math.max(0, (this.coverHp[idx] ?? 90) - dmg);
    const dmgRatio = 1 - this.coverHp[idx] / 90;
    cbRig.coverInst.setColorAt(idx, _dmgColor.setHex(0xffffff).lerp(_sootColor, dmgRatio * 0.88));
    if (cbRig.coverInst.instanceColor) cbRig.coverInst.instanceColor.needsUpdate = true;
    const justDestroyed = this.coverHp[idx] <= 0;
    const scaleY = justDestroyed ? 0.14 : Math.max(0.5, 1 - dmgRatio * 0.5);
    _dmgDummy.position.set(cb.x, justDestroyed ? -0.14 : 0, cb.z);
    _dmgDummy.rotation.set(justDestroyed ? 0.2 : 0, cb.rotY, justDestroyed ? -0.18 : 0);
    _dmgDummy.scale.set(cb.width, scaleY, 1);
    _dmgDummy.updateMatrix();
    cbRig.coverInst.setMatrixAt(idx, _dmgDummy.matrix);
    cbRig.coverInst.instanceMatrix.needsUpdate = true;
    if (cbRig.sketchfabLayers.length > 0) {
      const sbTarget = SKETCHFAB_MODELS.sandbag_barrier.targetSize;
      _dmgDummy.scale.set(cb.width / sbTarget[0], scaleY, 1);
      _dmgDummy.updateMatrix();
      for (const sf of cbRig.sketchfabLayers) {
        sf.setMatrixAt(idx, _dmgDummy.matrix);
        sf.instanceMatrix.needsUpdate = true;
      }
    }
    if (justDestroyed) {
      this.destroyedCovers.add(idx);
      this.fx.spawnDebrisBurst(hitPos, 6, 3.2);
      this.fx.spawnBlastCraterAndRubble(new THREE.Vector3(cb.x, 0.05, cb.z), 0.9);
      this.audio.playExplosion(0.85);
    }
  }

  private damageForeignMinistry(nationId: NationId, dmg: number, hitPos: THREE.Vector3): void {
    const nr = this.batteries?.extensions?.nations.find((r) => r.id === nationId);
    if (!nr || this.destroyedMinistries.has(nationId)) return;
    this.nationMinistryHp[nationId] = Math.max(0, (this.nationMinistryHp[nationId] ?? 380) - dmg);
    const ratio = this.nationMinistryHp[nationId] / 380;
    nr.ministryMat.color
      .setHex(nr.spec.tier === 'luxury_modern' ? 0xcbd5e1 : 0xccb89c)
      .lerp(_sootColor, (1 - ratio) * 0.88);
    nr.ministryGroup.scale.y = this.nationMinistryHp[nationId] <= 0 ? 0.16 : Math.max(0.38, 0.38 + ratio * 0.62);
    this.declareWarOnNation(nationId);
    if (this.nationMinistryHp[nationId] <= 0) {
      this.destroyedMinistries.add(nationId);
      const tState = this.nationTacticalStates[nationId];
      if (tState) {
        tState.mainHqHp = 0;
        tState.mainHqDestroyed = true;
      }
      nr.mainCommanderGroup.visible = false;
      this.rebuildEffectiveWorldObstacles();
      this.kills++;
      this.credits += 380;
      this.score += 560;
      this.updateBestScore();
      this.fx.spawnDebrisBurst(nr.ministryPos.clone().setY(4), 10, 5.5);
      this.audio.playExplosion(1.25);
    }
    this.addActiveFire(hitPos, 1.25, 24);
  }

  private damageForeignMilBase(nationId: NationId, dmg: number, hitPos: THREE.Vector3): void {
    const nr = this.batteries?.extensions?.nations.find((r) => r.id === nationId);
    if (!nr || this.destroyedBases.has(nationId)) return;
    this.nationBaseHp[nationId] = Math.max(0, (this.nationBaseHp[nationId] ?? 340) - dmg);
    const ratio = this.nationBaseHp[nationId] / 340;
    nr.milBaseMat.color.setHex(0x8d8270).lerp(_sootColor, (1 - ratio) * 0.88);
    nr.milBaseGroup.scale.y = this.nationBaseHp[nationId] <= 0 ? 0.16 : Math.max(0.38, 0.38 + ratio * 0.62);
    this.declareWarOnNation(nationId);
    if (this.nationBaseHp[nationId] <= 0) {
      this.destroyedBases.add(nationId);
      this.rebuildEffectiveWorldObstacles();
      this.kills++;
      this.credits += 360;
      this.score += 520;
      this.updateBestScore();
      this.fx.spawnDebrisBurst(nr.milBasePos.clone().setY(3.5), 10, 5.2);
      this.audio.playExplosion(1.2);
    }
    this.addActiveFire(hitPos, 1.2, 24);
  }

  private damageEnemyMlrs(m: EnemyMlrsUnit, dmg: number): void {
    if (!m.alive) return;
    m.hp -= dmg;
    this.audio.playHitMarker();
    if (m.hp <= 0) {
      m.alive = false;
      m.wreckTimer = 8.0;
      this.registerVehicleWreck('mlrs', m.id, m.rig.group, m.position, m.id % 2 === 0 ? 1 : -1);
      this.kills++;
      this.credits += 310;
      this.score += 480;
      this.updateBestScore();
      this.fx.spawnExplosion(m.position, 1.4, this.camera.position);
      this.fx.spawnBlastCraterAndRubble(m.position, 1.15);
      this.addActiveFire(m.position, 1.2, 20);
      this.delayedBlasts.push({
        pos: m.position.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3, 1, (Math.random() - 0.5) * 3)),
        delay: 0.75,
        scale: 1.25,
        damage: 0,
      });
      this.audio.playExplosion(1.1);
    }
  }

  private clearEnemies(): void {
    for (const e of this.enemies) {
      this.scene.remove(e.rig.group);
    }
    this.enemies = [];
  }

  private clearProjectiles(): void {
    for (const p of this.projectiles) {
      p.active = false;
      p.mesh.visible = false;
    }
  }

  private acquireProjectile(
    wantMissile: boolean,
    wantEnemy = false,
    wantHypersonic = false,
    isAiTracer = false,
    wantBallistic = false,
  ): ActiveProjectile | null {
    let startIdx = 0;
    let endIdx = 46;
    if (wantMissile) {
      if (wantBallistic) {
        startIdx = 104;
        endIdx = PROJECTILE_POOL_SIZE;
      } else if (wantEnemy) {
        startIdx = 78;
        endIdx = 104;
      } else if (wantHypersonic) {
        startIdx = 72;
        endIdx = 78;
      } else {
        startIdx = 46;
        endIdx = 72;
      }
    } else if (isAiTracer) {
      // Reserve slots 0..15 exclusively for Player weapons so 50 soldiers never starve player shots
      startIdx = 16;
      endIdx = 46;
    }
    for (let i = startIdx; i < endIdx; i++) {
      if (!this.projectiles[i].active) {
        const slot = this.projectiles[i];
        slot.isAirDefenseSam = false;
        slot.samClimbTimer = 0;
        slot.isBallistic = wantBallistic;
        slot.ballisticTimer = 0;
        slot.climbingClear = false;
        slot.isSubmarineMissile = false;
        slot.wasUnderwater = false;
        slot.enemyKind = undefined;
        slot.mesh.scale.setScalar(1);
        return slot;
      }
    }
    return null;
  }

  private getLaunchOriginForWeapon(weapon: WeaponType): {
    origin: THREE.Vector3;
    audioProfile: MissileAudioProfile;
  } {
    const origin = new THREE.Vector3();
    let list: THREE.Object3D[] | null = null;
    let audioProfile: MissileAudioProfile = 'hot_sam';

    if (weapon === 'patriot') list = this.batteries.patriotMuzzles;
    else if (weapon === 'thaad') list = this.batteries.thaadMuzzles;
    else if (weapon === 's400' || weapon === 'hypersonic') {
      list = this.batteries.s400Muzzles;
      audioProfile = 'cold_sam';
    } else if (weapon === 'hq9') {
      list = this.batteries.hq9Muzzles;
      audioProfile = 'cold_sam';
    }

    if (list && list.length > 0) {
      const count = this.batteryFireCycles[weapon] ?? 0;
      const idx = count % list.length;
      this.batteryFireCycles[weapon] = count + 1;
      list[idx].getWorldPosition(origin);
      return { origin, audioProfile };
    }

    this.fpRig.muzzlePoint.getWorldPosition(origin);
    return { origin, audioProfile: 'manpads' };
  }

  private updateBestScore(): void {
    if (this.score > this.bestScore) {
      this.bestScore = this.score;
      try {
        localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(this.bestScore));
      } catch {
        // ignore
      }
    }
  }

  private spawnEnemyMlrsForEmbassy(embId: EmbassyId): void {
    const existing = this.enemyMlrsUnits.filter((m) => m.embassyId === embId && m.alive).length;
    if (existing >= 1) return;
    const spec = EMBASSY_SPECS.find((s) => s.id === embId);
    if (!spec) return;
    const rawX = spec.palacePosition[0] + (spec.palacePosition[0] < 0 ? 19 : spec.palacePosition[0] > 0 ? -19 : 20);
    const rawZ = spec.palacePosition[2] + 15;
    const safe = resolveCircleObstacleCollision(rawX, rawZ, 4.0, this.effectiveWorldObstacles);
    const rig = buildEnemyMlrsUnitRig(this.sketchfabRegistry);
    const pos = new THREE.Vector3(safe.x, 0.04, safe.z);
    rig.group.position.copy(pos);
    rig.group.rotation.y = Math.PI;
    this.scene.add(rig.group);
    this.enemyMlrsUnits.push({
      id: this.nextEnemyMlrsId++,
      embassyId: embId,
      position: pos,
      hp: 290,
      maxHp: 290,
      fireCooldown: 2.2 + Math.random() * 1.5,
      alive: true,
      wreckTimer: 0,
      rig,
    });
  }

  private spawnEnemyMlrsForNation(nationId: NationId): void {
    const spec = getNationSpec(nationId);
    const garrison = computeNationGarrisonSpec(spec.militaryPower);
    const existing = this.enemyMlrsUnits.filter((m) => m.embassyId === nationId && m.alive).length;
    if (existing >= garrison.mlrsCount) return;
    const base = getNationMilitaryBasePos(spec);
    for (let idx = existing; idx < garrison.mlrsCount; idx++) {
      const offsetX = garrison.mlrsCount > 1 ? (idx === 0 ? -10 : 10) : 0;
      const safe = resolveCircleObstacleCollision(base[0] + offsetX, base[2] + 15, 4.0, this.effectiveWorldObstacles);
      const rig = buildEnemyMlrsUnitRig(this.sketchfabRegistry);
      const pos = new THREE.Vector3(safe.x, 0.04, safe.z);
      rig.group.position.copy(pos);
      rig.group.rotation.y = Math.PI;
      this.scene.add(rig.group);
      this.enemyMlrsUnits.push({
        id: this.nextEnemyMlrsId++,
        embassyId: nationId,
        position: pos,
        hp: Math.round(310 * garrison.enemyHpMult),
        maxHp: Math.round(310 * garrison.enemyHpMult),
        fireCooldown: 1.8 + idx * 0.8 + Math.random() * 1.1,
        alive: true,
        wreckTimer: 0,
        rig,
      });
    }
  }

  private spawnEmbassyDefendersBatch(
    embId: EmbassyId,
    count: number,
  ): void {
    const palaceProfile = resolveEnemyProfileForContext('palace');
    const embassyProfile = resolveEnemyProfileForContext('embassy');
    const palace = this.batteries.palaces.find((p) => p.id === embId);
    const spec = EMBASSY_SPECS.find((s) => s.id === embId);
    let spawned = 0;
    if (palace) {
      for (const post of palace.guardPosts) {
        if (spawned >= count) break;
        const u = this.spawnGroundSoldier(
          'enemy',
          post.role,
          new THREE.Vector3(...post.pos),
          false,
          null,
          false,
          false,
          'iraq_army',
          false,
          null,
          true,
          palaceProfile,
        );
        u.embassyId = embId;
        spawned++;
      }
    }
    if (spec) {
      for (let i = spawned; i < count; i++) {
        const usePalaceZone = i % 2 === 0;
        const baseX = usePalaceZone ? spec.palacePosition[0] : spec.position[0];
        const baseZ = usePalaceZone ? spec.palacePosition[2] : spec.position[2];
        const ang = ((i - spawned) / Math.max(1, count - spawned)) * Math.PI * 2;
        const rad = 14 + (i % 4) * 5;
        const safe = resolveCircleObstacleCollision(
          baseX + Math.cos(ang) * rad,
          baseZ + 12 + Math.sin(ang) * rad * 0.65,
          0.9,
          this.effectiveWorldObstacles,
        );
        const u = this.spawnGroundSoldier(
          'enemy',
          i % 4 === 0 ? 'sniper' : 'infantry',
          new THREE.Vector3(safe.x, 0.04, safe.z),
          false,
          null,
          false,
          false,
          'iraq_army',
          false,
          null,
          true,
          usePalaceZone ? palaceProfile : embassyProfile,
        );
        u.embassyId = embId;
      }
    }
  }

  private onNewWarDeclared(_embId: EmbassyId): void {
    // Embassies never declare war or spawn embassy soldiers.
    return;
  }

  private applyNationWallDamage(
    w: NationWallRuntime,
    point: THREE.Vector3,
    damage: number,
  ): void {
    if (w.destroyed) return;
    w.hp = Math.max(0, Math.round(w.hp - Math.max(1, damage)));
    this.declareWarOnNation(w.nationId);
    const rig = this.batteries.extensions.nationWalls.find((r) => r.id === w.id);
    if (w.hp <= 0) {
      w.destroyed = true;
      if (rig) {
        rig.intactGroup.visible = false;
        rig.rubbleGroup.visible = true;
      }
      this.rebuildEffectiveWorldObstacles();
      this.kills++;
      this.credits += 180;
      this.score += 240;
      this.updateBestScore();
      this.fx.spawnExplosion(new THREE.Vector3(w.cx, 3.2, w.cz), 1.65, this.camera.position);
      this.fx.spawnBlastCraterAndRubble(new THREE.Vector3(w.cx, 0.1, w.cz), 1.75);
      this.addActiveFire(new THREE.Vector3(w.cx, 1.2, w.cz), 1.45, 34);
      this.audio.playExplosion(1.3);
    } else {
      if (rig) {
        const ratio = w.hp / Math.max(1, w.maxHp);
        const spec = getNationSpec(w.nationId);
        rig.intactMat.color
          .setHex(spec.tier === 'luxury_modern' ? 0x64748b : 0xb89f78)
          .lerp(new THREE.Color(0x1f1d1b), (1 - ratio) * 0.72);
      }
      this.fx.spawnExplosion(point, 1.05, this.camera.position);
      this.fx.spawnBlastCraterAndRubble(point, 1.0);
      this.addActiveFire(point, 1.05, 18);
      this.audio.playExplosion(0.85);
    }
    this.audio.playHitMarker();
  }

  private damageWorldStructureAtPoint(
    point: THREE.Vector3,
    radius: number,
    damage: number,
  ): boolean {
    // 1. Check Foreign Embassies
    for (const rig of this.batteries.embassies) {
      const dx = Math.abs(point.x - rig.worldPos.x);
      const dz = Math.abs(point.z - rig.worldPos.z);
      if (dx <= 9.5 + radius && dz <= 7.5 + radius && point.y <= 14 + radius) {
        const res = applyEmbassyAttack(this.embassies, rig.id, damage, 'embassy');
        this.embassies = res.nextEmbassies;
        this.warDeclared = res.anyWarDeclared;
        this.updateEmbassyDamageVisual(rig.id);
        this.fx.spawnExplosion(point, 0.95, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(point, 1.1);
        this.addActiveFire(point, 1.15, 22);
        this.audio.playExplosion(0.8);
        this.audio.playHitMarker();
        if (res.newlyDeclaredWar) this.onNewWarDeclared(rig.id);
        return true;
      }
    }

    // 2. Check Fortified Presidential Palaces
    for (const palace of this.batteries.palaces) {
      const dx = Math.abs(point.x - palace.worldPos.x);
      const dz = Math.abs(point.z - palace.worldPos.z);
      if (dx <= 14.5 + radius && dz <= 14.5 + radius && point.y <= 18 + radius) {
        const res = applyEmbassyAttack(this.embassies, palace.id, damage, 'palace');
        this.embassies = res.nextEmbassies;
        this.warDeclared = res.anyWarDeclared;
        this.updateEmbassyDamageVisual(palace.id);
        this.fx.spawnExplosion(point, 1.05, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(point, 1.2);
        this.addActiveFire(point, 1.25, 24);
        this.audio.playExplosion(0.9);
        this.audio.playHitMarker();
        if (res.newlyDeclaredWar) this.onNewWarDeclared(palace.id);
        return true;
      }
    }

    // 3. Check Strategic Infrastructure (Power Plant, Comms, Fuel Depot, Coastal Bridge)
    for (const iRig of this.batteries.infraRigs) {
      const dist2d = Math.hypot(point.x - iRig.worldPos.x, point.z - iRig.worldPos.z);
      if (dist2d <= iRig.radius + radius && point.y <= 22 + radius) {
        const res = applyInfraDamage(this.infra, iRig.id, damage);
        this.infra = res.nextInfra;
        this.updateInfraDamageVisual(iRig.id);
        const blastScale = res.justDestroyed && iRig.id === 'fuel_depot' ? 1.85 : 0.95;
        this.fx.spawnExplosion(point, blastScale, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(point, blastScale);
        this.addActiveFire(point, res.justDestroyed ? 1.45 : 1.0, 26);
        this.audio.playExplosion(blastScale);
        this.audio.playHitMarker();
        if (res.justDestroyed) {
          this.credits += 350;
          this.score += 500;
          this.updateBestScore();
          if (iRig.id === 'fuel_depot') {
            this.delayedBlasts.push(
              { pos: iRig.worldPos.clone().add(new THREE.Vector3(-4, 2, 3)), delay: 0.7, scale: 1.65, damage: 120 },
              { pos: iRig.worldPos.clone().add(new THREE.Vector3(4, 3, -3)), delay: 1.45, scale: 1.75, damage: 120 },
            );
          }
        }
        return true;
      }
    }

    // 4. Check Hostile Ground MLRS Launchers
    for (const m of this.enemyMlrsUnits) {
      if (!m.alive) continue;
      if (Math.hypot(point.x - m.position.x, point.z - m.position.z) <= 5.2 + radius && point.y <= 8 + radius) {
        this.damageEnemyMlrs(m, damage);
        return true;
      }
    }

    // 4b. Check Secret Enemy Sites (المواقع السرية)
    for (const site of this.secretSites) {
      if (site.destroyed) continue;
      const dx = point.x - site.position[0];
      const dz = point.z - site.position[2];
      if (Math.hypot(dx, dz) <= 8.5 + radius && point.y <= 9 + radius) {
        site.revealed = true;
        site.hp = Math.max(0, site.hp - damage);
        const rig = this.batteries.secretSites.find((r) => r.id === site.id);
        if (rig) {
          const ratio = site.hp / Math.max(1, site.maxHp);
          rig.bodyMat.color.setHex(0x3b3834).lerp(new THREE.Color(0x181715), (1 - ratio) * 0.8);
          rig.beaconMesh.visible = !site.destroyed;
          if (site.hp <= 0) {
            site.destroyed = true;
            rig.group.scale.y = 0.42;
            rig.beaconMesh.visible = false;
            this.kills++;
            this.credits += 450;
            this.score += 700;
            this.updateBestScore();
            this.delayedBlasts.push({
              pos: new THREE.Vector3(site.position[0], 2.0, site.position[2]),
              delay: 0.65,
              scale: 1.55,
              damage: 0,
            });
          }
        }
        this.fx.spawnExplosion(point, 1.25, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(point, 1.15);
        this.addActiveFire(point, 1.25, 24);
        this.audio.playExplosion(1.0);
        this.audio.playHitMarker();
        return true;
      }
    }

    // 4c. Check Foreign Nation Palaces, Ministries, and Military Bases (13 Nations)
    for (const nr of this.batteries.extensions.nations) {
      if (
        !this.destroyedNationPalaces.has(nr.id) &&
        Math.hypot(point.x - nr.palaceWorldPos.x, point.z - nr.palaceWorldPos.z) <= 28 + radius &&
        point.y <= 28 + radius
      ) {
        const st = this.nations.find((n) => n.id === nr.id);
        if (st) {
          st.palaceHp = Math.max(0, Math.round(st.palaceHp - damage));
          const ratio = st.palaceHp / Math.max(1, st.palaceMaxHp);
          nr.palaceMat.color
            .setHex(nr.spec.tier === 'luxury_modern' ? 0xf8fafc : nr.spec.secondaryHex)
            .lerp(_sootColor, (1 - ratio) * 0.88);
          nr.palaceGroup.scale.y = st.palaceHp <= 0 ? 0.16 : ratio < 0.7 ? Math.max(0.38, 0.38 + (ratio / 0.7) * 0.62) : 1;
          if (st.palaceHp <= 0) {
            nr.presidentGroup.visible = false;
            this.destroyedNationPalaces.add(nr.id);
            this.rebuildEffectiveWorldObstacles();
            this.kills++;
            this.credits += 600;
            this.score += 900;
            this.updateBestScore();
            this.fx.spawnDebrisBurst(nr.palaceWorldPos.clone().setY(5), 12, 6.2);
          }
        }
        this.declareWarOnNation(nr.id);
        this.fx.spawnExplosion(point, 1.3, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(point, 1.3);
        this.addActiveFire(point, 1.3, 28);
        this.audio.playExplosion(1.0);
        this.audio.playHitMarker();
        return true;
      }
      if (
        !this.destroyedMinistries.has(nr.id) &&
        Math.hypot(point.x - nr.ministryPos.x, point.z - nr.ministryPos.z) <= 16 + radius &&
        point.y <= 20 + radius
      ) {
        this.damageForeignMinistry(nr.id, damage, point);
        this.fx.spawnExplosion(point, 1.15, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(point, 1.1);
        this.audio.playExplosion(0.95);
        this.audio.playHitMarker();
        return true;
      }
      if (
        !this.destroyedBases.has(nr.id) &&
        Math.hypot(point.x - nr.milBasePos.x, point.z - nr.milBasePos.z) <= 18 + radius &&
        point.y <= 16 + radius
      ) {
        this.damageForeignMilBase(nr.id, damage, point);
        this.fx.spawnExplosion(point, 1.15, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(point, 1.1);
        this.audio.playExplosion(0.95);
        this.audio.playHitMarker();
        return true;
      }
      const tState = this.nationTacticalStates[nr.id];
      if (
        tState &&
        !tState.ammoDepotDestroyed &&
        Math.hypot(point.x - nr.ammoDepotPos.x, point.z - nr.ammoDepotPos.z) <= 16 + radius &&
        point.y <= 15 + radius
      ) {
        tState.ammoDepotHp = Math.max(0, tState.ammoDepotHp - damage);
        const ratio = tState.ammoDepotHp / Math.max(1, tState.ammoDepotMaxHp);
        nr.ammoDepotMat.color.setHex(0x4a5568).lerp(_sootColor, (1 - ratio) * 0.9);
        nr.ammoDepotGroup.scale.y = tState.ammoDepotHp <= 0 ? 0.22 : Math.max(0.4, 0.4 + ratio * 0.6);
        this.declareWarOnNation(nr.id);
        if (tState.ammoDepotHp <= 0) {
          tState.ammoDepotDestroyed = true;
          tState.samAmmoLoaded = 0;
          tState.mlrsAmmoLoaded = 0;
          this.kills++;
          this.credits += 450;
          this.score += 650;
          this.updateBestScore();
          this.fx.spawnDebrisBurst(nr.ammoDepotPos.clone().setY(4), 12, 6.0);
        }
        this.fx.spawnExplosion(point, 1.3, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(point, 1.2);
        this.addActiveFire(point, 1.3, 26);
        this.audio.playExplosion(1.1);
        this.audio.playHitMarker();
        return true;
      }
      if (
        tState &&
        tState.reserveCommanderAlive &&
        Math.hypot(point.x - nr.reserveHqPos.x, point.z - nr.reserveHqPos.z) <= 16 + radius &&
        point.y <= 16 + radius
      ) {
        tState.reserveCommanderAlive = false;
        tState.reservePoolRemaining = 0;
        nr.reserveHqGroup.scale.y = 0.24;
        nr.reserveCommanderGroup.visible = false;
        this.declareWarOnNation(nr.id);
        this.kills++;
        this.credits += 500;
        this.score += 720;
        this.updateBestScore();
        this.fx.spawnExplosion(point, 1.25, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(point, 1.15);
        this.addActiveFire(point, 1.25, 24);
        this.audio.playExplosion(1.05);
        this.audio.playHitMarker();
        return true;
      }
    }

    // 4c2. Check Tall Destructible Nation Perimeter Walls (leave permanent rubble & breach path!)
    for (const w of this.nationWalls) {
      if (w.destroyed) continue;
      const hitPad = radius + 2.2;
      if (
        point.x >= w.minX - hitPad &&
        point.x <= w.maxX + hitPad &&
        point.z >= w.minZ - hitPad &&
        point.z <= w.maxZ + hitPad &&
        point.y <= 10.6 + radius
      ) {
        this.applyNationWallDamage(w, point, damage);
        return true;
      }
    }

    // 4d. Check ISIS Urban Stronghold Blocks (مربعات داعش)
    for (const ib of this.isisBlocks) {
      if (ib.destroyed) continue;
      if (Math.hypot(point.x - ib.position.x, point.z - ib.position.z) <= 8.5 + radius && point.y <= 9 + radius) {
        ib.hp = Math.max(0, ib.hp - damage);
        const rig = this.batteries.extensions.isisBlocks.find((r) => r.id === ib.id);
        if (rig) {
          const ratio = ib.hp / Math.max(1, ib.maxHp);
          rig.bodyMat.color.setHex(0x3f3a36).lerp(new THREE.Color(0x161412), (1 - ratio) * 0.8);
          if (ib.hp <= 0) {
            ib.destroyed = true;
            rig.group.scale.y = 0.35;
            rig.flagMesh.visible = false;
            this.kills++;
            this.credits += 400;
            this.score += 620;
            this.updateBestScore();
          }
        }
        this.fx.spawnExplosion(point, 1.2, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(point, 1.15);
        this.addActiveFire(point, 1.2, 24);
        this.audio.playExplosion(0.95);
        this.audio.playHitMarker();
        return true;
      }
    }

    // 4e. Check Grand Mosques
    for (let mi = 0; mi < MOSQUE_SPECS.length; mi++) {
      if (this.destroyedMosques.has(mi)) continue;
      const m = MOSQUE_SPECS[mi];
      if (
        Math.abs(point.x - m.x) <= m.w * 0.5 + radius + 0.8 &&
        Math.abs(point.z - m.z) <= m.d * 0.5 + radius + 0.8 &&
        point.y <= 24 + radius
      ) {
        this.damageMosque(mi, damage, point);
        this.fx.spawnExplosion(point, 0.95, this.camera.position);
        this.fx.spawnDebrisBurst(point, 6, 3.8);
        this.audio.playExplosion(0.8);
        this.audio.playHitMarker();
        return true;
      }
    }

    // 4f. Check Residential Houses
    for (let hi = 0; hi < RESIDENTIAL_HOUSE_SPECS.length; hi++) {
      if (this.destroyedHouses.has(hi)) continue;
      const h = RESIDENTIAL_HOUSE_SPECS[hi];
      if (
        Math.abs(point.x - h.x) <= h.w * 0.5 + radius + 0.5 &&
        Math.abs(point.z - h.z) <= h.d * 0.5 + radius + 0.5 &&
        point.y <= h.h + 3.0 + radius
      ) {
        this.damageResidentialHouse(hi, damage, point);
        this.fx.spawnExplosion(point, 0.85, this.camera.position);
        this.fx.spawnDebrisBurst(point, 5, 3.4);
        this.audio.playExplosion(0.75);
        this.audio.playHitMarker();
        return true;
      }
    }

    // 4g. Check Sandbag / Hesco Cover Barriers
    for (let ci = 0; ci < COVER_BARRIER_SPECS.length; ci++) {
      if (this.destroyedCovers.has(ci)) continue;
      const cb = COVER_BARRIER_SPECS[ci];
      if (
        Math.hypot(point.x - cb.x, point.z - cb.z) <= cb.width * 0.5 + radius + 0.5 &&
        point.y <= 2.4 + radius
      ) {
        this.damageCoverBarrier(ci, damage, point);
        this.fx.spawnExplosion(point, 0.72, this.camera.position);
        this.audio.playHitMarker();
        return true;
      }
    }

    // 4h. Check Strategic Bridges (Collapse into river on destruction & sever convoy routes!)
    const scenery = this.batteries?.extensions?.scenery;
    if (scenery) {
      for (const br of this.bridges) {
        if (br.destroyed) continue;
        const bRig = scenery.bridges.find((r) => r.spec.id === br.id);
        const yaw = bRig?.spec.yaw ?? 0;
        const bLen = bRig?.spec.length ?? 46;
        const bWid = bRig?.spec.width ?? 12;
        const dx = point.x - br.x;
        const dz = point.z - br.z;
        const cosY = Math.cos(-yaw);
        const sinY = Math.sin(-yaw);
        const localX = dx * cosY - dz * sinY;
        const localZ = dx * sinY + dz * cosY;
        if (
          Math.abs(localX) <= bLen * 0.5 + radius + 2 &&
          Math.abs(localZ) <= bWid * 0.5 + radius + 2 &&
          point.y <= 24 + radius
        ) {
          const bRes = applyBridgeDamage(this.bridges, br.id, damage);
          this.bridges = bRes.nextBridges;
          const updated = this.bridges.find((x) => x.id === br.id);
          if (bRig && updated) {
            const ratio = updated.hp / Math.max(1, updated.maxHp);
            bRig.deckMat.color.setHex(0x9b9589).lerp(_sootColor, (1 - ratio) * 0.85);
            if (bRes.justDestroyed) {
              bRig.destroyed = true;
              bRig.deckGroup.position.y = -1.6;
              bRig.deckGroup.rotation.z = 0.26;
              bRig.pylonsGroup.visible = false;
              bRig.rubbleGroup.visible = true;
              this.kills++;
              this.credits += 380;
              this.score += 560;
              this.updateBestScore();
              this.rebuildEffectiveWorldObstacles();
              this.fx.spawnExplosion(new THREE.Vector3(br.x, 2.8, br.z), 1.9, this.camera.position);
              this.fx.spawnBlastCraterAndRubble(new THREE.Vector3(br.x, 0.2, br.z), 1.6);
              this.addActiveFire(new THREE.Vector3(br.x, 1.4, br.z), 1.6, 48);
              this.audio.playExplosion(1.4);
            } else {
              this.fx.spawnExplosion(point, 1.05, this.camera.position);
              this.addActiveFire(point, 1.0, 20);
              this.audio.playExplosion(0.85);
            }
          }
          this.audio.playHitMarker();
          return true;
        }
      }

      // 4i. Check Destructible Modern Nation Towers, Residential Blocks & Factories (Zero-lag Pooled Swap)
      const uPool = scenery.urbanPool;
      let poolDirty = false;
      for (let bi = 0; bi < uPool.buildings.length; bi++) {
        const ub = uPool.buildings[bi];
        if (ub.stage === 'ruined') continue;
        if (
          Math.abs(point.x - ub.x) <= ub.w * 0.5 + radius + 1.5 &&
          Math.abs(point.z - ub.z) <= ub.d * 0.5 + radius + 1.5 &&
          point.y <= ub.h + radius + 3
        ) {
          ub.hp = Math.max(0, ub.hp - damage);
          ub.stage = computeBuildingDestructionStage(ub.hp, ub.maxHp);
          const ratio = ub.hp / Math.max(1, ub.maxHp);
          _dmgColor.setHex(ub.toneHex).lerp(_sootColor, (1 - ratio) * 0.92);
          uPool.bodyInst.setColorAt(bi, _dmgColor);

          if (ub.stage === 'cracked') {
            _dmgDummy.position.set(ub.x, ub.h * 0.44, ub.z);
            _dmgDummy.rotation.set(0.06, ub.yaw, -0.05);
            _dmgDummy.scale.set(ub.w, ub.h * 0.88, ub.d);
            _dmgDummy.updateMatrix();
            uPool.bodyInst.setMatrixAt(bi, _dmgDummy.matrix);
          } else if (ub.stage === 'ruined') {
            _dmgDummy.position.set(ub.x, -25, ub.z);
            _dmgDummy.rotation.set(0, ub.yaw, 0);
            _dmgDummy.scale.set(0.001, 0.001, 0.001);
            _dmgDummy.updateMatrix();
            uPool.bodyInst.setMatrixAt(bi, _dmgDummy.matrix);
            uPool.crownInst.setMatrixAt(bi, _dmgDummy.matrix);
            uPool.winInst.setMatrixAt(bi, _dmgDummy.matrix);

            _dmgDummy.position.set(ub.x, 1.35, ub.z);
            _dmgDummy.rotation.set(0.25, ub.yaw + 0.4, 0.18);
            _dmgDummy.scale.set(ub.w * 0.52, 2.2, ub.d * 0.52);
            _dmgDummy.updateMatrix();
            uPool.rubbleInst.setMatrixAt(bi, _dmgDummy.matrix);

            _dmgDummy.position.set(ub.x, 0.08, ub.z);
            _dmgDummy.rotation.set(0, 0, 0);
            _dmgDummy.scale.set(ub.w * 0.72, 1, ub.d * 0.72);
            _dmgDummy.updateMatrix();
            uPool.craterInst.setMatrixAt(bi, _dmgDummy.matrix);

            this.destroyedNationUrbanCount++;
            this.kills++;
            this.credits += 120;
            this.score += 180;
            this.updateBestScore();
            this.addActiveFire(new THREE.Vector3(ub.x, 1.4, ub.z), 1.35, 99999);
          }
          poolDirty = true;
          this.fx.spawnExplosion(point, 1.1, this.camera.position);
          this.fx.spawnDebrisBurst(point, 6, 4.2);
          this.audio.playExplosion(0.85);
          this.audio.playHitMarker();
          break;
        }
      }
      if (poolDirty) {
        uPool.bodyInst.instanceMatrix.needsUpdate = true;
        if (uPool.bodyInst.instanceColor) uPool.bodyInst.instanceColor.needsUpdate = true;
        uPool.crownInst.instanceMatrix.needsUpdate = true;
        uPool.winInst.instanceMatrix.needsUpdate = true;
        uPool.rubbleInst.instanceMatrix.needsUpdate = true;
        uPool.craterInst.instanceMatrix.needsUpdate = true;
        return true;
      }
    }

    // 5. Check City Skyscrapers (Real Physical Damage, Charring, Full Collapse & Persistent Fires)
    for (const b of this.cityBuildings) {
      if (b.collapsed) continue;
      const dx = Math.abs(point.x - b.x);
      const dz = Math.abs(point.z - b.z);
      if (dx <= b.w * 0.5 + radius + 0.8 && dz <= b.d * 0.5 + radius + 0.8 && point.y <= b.h + radius + 2) {
        this.damageCityBuilding(b, damage, point);
        this.fx.spawnExplosion(point, 0.95, this.camera.position);
        this.fx.spawnDebrisBurst(point, 6, 4.0);
        this.audio.playExplosion(0.8);
        this.audio.playHitMarker();
        return true;
      }
    }

    return false;
  }

  private damageHqComplex(hitPoint: THREE.Vector3, dmg: number): void {
    this.hqIntegrity = Math.max(15, this.hqIntegrity - dmg * 0.42);
    const ratio = this.hqIntegrity / OUR_HQ_COMPLEX.maxIntegrity;
    this.batteries.hqMarbleMat.color
      .setHex(0xdfd8cb)
      .lerp(new THREE.Color(0x2e2926), (1 - ratio) * 0.65);

    // Permanent structural war damage chunks & persistent HQ fires
    const dmgMeshes = this.batteries.extensions.hqDamageMeshes;
    const revealCount = Math.min(
      dmgMeshes.length,
      Math.max(2, Math.ceil((1 - ratio) * dmgMeshes.length * 1.15)),
    );
    for (let i = 0; i < revealCount; i++) {
      dmgMeshes[i].visible = true;
    }
    this.addActiveFire(
      new THREE.Vector3(
        THREE.MathUtils.clamp(hitPoint.x, -12, 12),
        1.1,
        THREE.MathUtils.clamp(hitPoint.z, 13, 36),
      ),
      1.05,
      99999,
    );

    this.hqLightFlickerTimer = 2.6;
    this.trauma = Math.min(1, this.trauma + 0.48);
    this.fx.spawnDebrisBurst(hitPoint, 8, 4.5);
    this.fx.spawnElectricSparks(
      new THREE.Vector3(
        THREE.MathUtils.clamp(hitPoint.x, -11, 11),
        2.6,
        THREE.MathUtils.clamp(hitPoint.z, 13, 36),
      ),
    );
    this.audio.playHqImpactTremor(0.95);
  }

  private launchSingleBatteryRound(weapon: WeaponType, targetId: number | null): void {
    const stats = getWeaponStats(weapon, this.upgrades);
    const { origin, audioProfile } = this.getLaunchOriginForWeapon(weapon);
    const isSam = isAirDefenseSamWeapon(weapon);

    _vecA.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    const aimPoint = _vecB.copy(this.camera.position).addScaledVector(_vecA, 220);

    const p = this.acquireProjectile(true, false, Boolean(stats.isHypersonic));
    if (!p) return;

    const dir = isSam || stats.coldLaunch
      ? new THREE.Vector3(0, 1, 0)
      : aimPoint.clone().sub(origin).normalize();

    p.active = true;
    p.fromEnemy = false;
    p.isMissile = true;
    p.isAirDefenseSam = isSam;
    p.samClimbTimer = isSam ? 0.44 : 0;
    p.position.copy(origin);
    p.velocity.copy(dir).multiplyScalar(
      isSam
        ? Math.max(54, stats.projectileSpeed * 0.38)
        : stats.coldLaunch
        ? 26
        : stats.projectileSpeed,
    );
    p.targetSpeed = stats.projectileSpeed;
    p.damage = stats.damage;
    p.blastRadius = stats.blastRadius;
    p.homing = stats.homing;
    p.coldTimer = !isSam && stats.coldLaunch ? 0.3 : 0;
    p.turnRate = stats.turnRate;
    p.targetEnemyId = targetId;
    p.targetWorldPos = null;
    p.life = isSam ? 6.2 : 5.4;
    p.smokeTimer = 0;

    p.mesh.position.copy(origin);
    p.mesh.lookAt(_vecC.copy(origin).add(p.velocity));
    p.mesh.visible = true;

    this.fx.spawnLaunchPlume(origin, true);
    if (stats.isHypersonic) {
      this.audio.playHypersonicLaunch();
    } else {
      this.audio.playMissileLaunch(audioProfile);
    }
  }

  private fireLaserWeapon(damage: number): void {
    const muzzlePos = new THREE.Vector3();
    if (this.fpRig.group.visible) {
      this.fpRig.muzzlePoint.getWorldPosition(muzzlePos);
    } else {
      muzzlePos.copy(this.camera.position);
    }
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();

    // Instant beam intersection check along ray up to 340m
    let hitDist = 340;
    let hitTargetEnemy: ActiveEnemy | null = null;
    let hitEnemyMissile: ActiveProjectile | null = null;
    let hitTank: ActiveTank | null = null;
    let hitSoldier: GroundSoldierUnit | null = null;

    const ray = new THREE.Ray(this.camera.position, fwd);
    const closestPt = new THREE.Vector3();

    for (const m of this.projectiles) {
      if (!m.active || !m.fromEnemy) continue;
      ray.closestPointToPoint(m.position, closestPt);
      const d = closestPt.distanceTo(this.camera.position);
      if (d < hitDist && closestPt.distanceTo(m.position) <= 4.2) {
        hitDist = d;
        hitEnemyMissile = m;
      }
    }

    for (const e of this.enemies) {
      if (e.crashing) continue;
      ray.closestPointToPoint(e.position, closestPt);
      const d = closestPt.distanceTo(this.camera.position);
      if (d < hitDist && closestPt.distanceTo(e.position) <= 6.2) {
        hitDist = d;
        hitTargetEnemy = e;
        hitEnemyMissile = null;
      }
    }

    for (const t of this.tanks) {
      if (t.faction !== 'enemy' || !t.alive) continue;
      ray.closestPointToPoint(t.position, closestPt);
      const d = closestPt.distanceTo(this.camera.position);
      if (d < hitDist && closestPt.distanceTo(t.position) <= 4.2) {
        hitDist = d;
        hitTank = t;
        hitTargetEnemy = null;
        hitEnemyMissile = null;
      }
    }

    for (const s of this.groundUnits) {
      if (s.faction !== 'enemy' || !s.alive || s.dying) continue;
      ray.closestPointToPoint(s.position, closestPt);
      const d = closestPt.distanceTo(this.camera.position);
      if (d < hitDist && closestPt.distanceTo(s.position) <= 2.2) {
        hitDist = d;
        hitSoldier = s;
        hitTank = null;
        hitTargetEnemy = null;
        hitEnemyMissile = null;
      }
    }

    const hitPoint = _vecB.copy(this.camera.position).addScaledVector(fwd, hitDist);
    this.fx.spawnLaserBeam(muzzlePos, hitPoint, 0x38bdf8);
    this.audio.playLaserBeam();

    if (hitEnemyMissile) {
      hitEnemyMissile.active = false;
      hitEnemyMissile.mesh.visible = false;
      this.fx.spawnExplosion(hitEnemyMissile.position, 0.7, this.camera.position);
      this.audio.playHitMarker();
    } else if (hitTargetEnemy) {
      this.damageEnemyAircraft(hitTargetEnemy, damage);
      this.fx.spawnFireGlow(hitPoint, 0x38bdf8, 1.4, 3.2, 0.14, 1.5);
    } else if (hitTank) {
      this.damageEnemyTank(hitTank, damage);
    } else if (hitSoldier) {
      hitSoldier.hp -= damage;
      if (hitSoldier.hp <= 0) {
        this.markSoldierDying(hitSoldier);
        this.kills++;
        this.credits += 75;
        this.score += 110;
        this.updateBestScore();
      }
      this.audio.playHitMarker();
    } else {
      // Ray check against embassies/palaces/infrastructure along beam
      for (const distStep of [40, 75, 110, 145, 185, 225]) {
        const probe = _vecC.copy(this.camera.position).addScaledVector(fwd, distStep);
        if (probe.y > 0 && this.damageWorldStructureAtPoint(probe, 3.0, damage)) {
          this.fx.spawnLaserBeam(muzzlePos, probe, 0x38bdf8);
          break;
        }
      }
    }
  }

  private fireActiveWeapon(): void {
    if (this.weaponHolstered) {
      this.weaponHolstered = false;
      this.syncFirstPersonWeaponModel();
    }
    if (this.nukeTargetingActive) {
      this.fireHeld = false;
      this.launchNuclearStrike();
      return;
    }
    this.lastCordonHostileShotTime = this.elapsedTime;

    const w = this.activeWeapon;
    if (w === 'rifle') {
      if (this.firearmCooldown > 0 || this.firearmReloadTimer > 0) return;
      const fStats = getFirearmStats(this.activeFirearm, this.upgrades);
      if (this.firearmMag[this.activeFirearm] <= 0) {
        this.firearmReloadTimer = fStats.reloadTime;
        return;
      }
      this.firearmCooldown = fStats.cooldown;
      this.firearmMag[this.activeFirearm]--;
      this.weaponMag.rifle = this.firearmMag[this.activeFirearm];
      this.weaponRecoil = fStats.recoil;
      if (this.firearmMag[this.activeFirearm] <= 0) {
        this.firearmReloadTimer = fStats.reloadTime;
      }

      const p = this.acquireProjectile(false, false);
      if (!p) return;
      const muzzlePos = new THREE.Vector3();
      if (this.fpRig.group.visible) {
        this.fpRig.muzzlePoint.getWorldPosition(muzzlePos);
      } else {
        muzzlePos.copy(this.camera.position).addScaledVector(
          _vecA.set(0, -0.15, -0.6).applyQuaternion(this.camera.quaternion),
          1,
        );
      }
      const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
      const targetPoint = _vecB.copy(this.camera.position).addScaledVector(forward, 220);
      const spread = this.isZoomed ? fStats.spread * 0.28 : fStats.spread;
      const dir = targetPoint
        .sub(muzzlePos)
        .normalize()
        .add(
          new THREE.Vector3(
            (Math.random() - 0.5) * spread,
            (Math.random() - 0.5) * spread,
            (Math.random() - 0.5) * spread,
          ),
        )
        .normalize();

      p.active = true;
      p.fromEnemy = false;
      p.isMissile = false;
      p.position.copy(muzzlePos);
      p.velocity.copy(dir).multiplyScalar(fStats.projectileSpeed);
      p.targetSpeed = fStats.projectileSpeed;
      p.damage = fStats.damage;
      p.blastRadius = 0.6;
      p.homing = false;
      p.coldTimer = 0;
      p.turnRate = 0;
      p.targetEnemyId = null;
      p.targetWorldPos = null;
      p.life = 2.4;
      p.smokeTimer = 0;
      p.mesh.position.copy(muzzlePos);
      p.mesh.lookAt(_vecC.copy(muzzlePos).add(p.velocity));
      p.mesh.visible = true;

      this.fx.spawnFireGlow(muzzlePos, 0xffd166, 0.35, 0.85, 0.08, 0.4);
      this.audio.playFirearmShot(this.activeFirearm);
      this.trauma = Math.min(1, this.trauma + (fStats.category === 'sniper' ? 0.055 : 0.025));
      return;
    }

    if (this.weaponCooldowns[w] > 0 || this.reloadTimers[w] > 0) return;

    const stats = getWeaponStats(w, this.upgrades);
    if (this.weaponMag[w] <= 0) {
      this.reloadTimers[w] = stats.reloadTime;
      return;
    }

    if (stats.requiresLock) {
      const target = this.enemies.find((e) => e.id === this.seekerCandidateId && !e.crashing);
      const minLock = target && target.type === 'stealth' ? 0.72 : 0.82;
      if (!target || this.seekerLockProgress < minLock || !target.canLockHoming) {
        return;
      }
    }

    this.weaponCooldowns[w] = stats.cooldown;
    this.weaponMag[w]--;
    this.weaponRecoil = stats.homing ? 0.12 : 0.045;

    if (this.weaponMag[w] <= 0) {
      this.reloadTimers[w] = stats.reloadTime;
    }

    if (stats.isLaser) {
      this.fireLaserWeapon(stats.damage);
      return;
    }

    if (stats.homing) {
      this.launchSingleBatteryRound(w, this.seekerCandidateId);
      this.trauma = Math.min(1, this.trauma + 0.14);
      return;
    }

    // Heavy 23mm AA Cannon
    const p = this.acquireProjectile(false, false);
    if (!p) return;

    const muzzlePos = new THREE.Vector3();
    if (this.fpRig.group.visible) {
      this.fpRig.muzzlePoint.getWorldPosition(muzzlePos);
    } else {
      muzzlePos.copy(this.camera.position).addScaledVector(
        _vecA.set(0, -0.15, -0.6).applyQuaternion(this.camera.quaternion),
        1,
      );
    }

    const forward = new THREE.Vector3(0, 0, -1)
      .applyQuaternion(this.camera.quaternion)
      .normalize();
    const targetPoint = _vecB.copy(this.camera.position).addScaledVector(forward, 180);
    const spread = 0.02;
    const dir = targetPoint
      .sub(muzzlePos)
      .normalize()
      .add(
        new THREE.Vector3(
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread,
        ),
      )
      .normalize();

    p.active = true;
    p.fromEnemy = false;
    p.isMissile = false;
    p.position.copy(muzzlePos);
    p.velocity.copy(dir).multiplyScalar(stats.projectileSpeed);
    p.targetSpeed = stats.projectileSpeed;
    p.damage = stats.damage;
    p.blastRadius = stats.blastRadius;
    p.homing = false;
    p.coldTimer = 0;
    p.turnRate = 0;
    p.targetEnemyId = null;
    p.targetWorldPos = null;
    p.life = 2.1;
    p.smokeTimer = 0;

    p.mesh.position.copy(muzzlePos);
    p.mesh.lookAt(_vecC.copy(muzzlePos).add(p.velocity));
    p.mesh.visible = true;

    this.fx.spawnFireGlow(muzzlePos, 0xffd166, 0.35, 0.85, 0.08, 0.4);
    this.audio.playAutocannon();
    this.trauma = Math.min(1, this.trauma + 0.025);
  }

  private firePlayerJetWeapons(): void {
    if (!this.playerJetRig) return;
    const jetCfg = PLAYER_JET_CONFIGS[this.selectedJet];

    if (this.airCannonCooldown <= 0) {
      this.airCannonCooldown = jetCfg.cannonCooldown;
      for (const muz of this.playerJetRig.muzzles) {
        const p = this.acquireProjectile(false, false);
        if (!p) continue;
        muz.getWorldPosition(p.position);
        const fwd = new THREE.Vector3(0, 0, -1)
          .applyQuaternion(this.playerJetRig.group.quaternion)
          .normalize();
        p.active = true;
        p.fromEnemy = false;
        p.isMissile = false;
        p.velocity.copy(fwd).multiplyScalar(320 + this.jetSpeed);
        p.targetSpeed = 320 + this.jetSpeed;
        p.damage = jetCfg.cannonDamage;
        p.blastRadius = 3.2;
        p.homing = false;
        p.coldTimer = 0;
        p.turnRate = 0;
        p.targetEnemyId = null;
        p.targetWorldPos = null;
        p.life = 1.9;
        p.mesh.position.copy(p.position);
        p.mesh.lookAt(_vecC.copy(p.position).add(p.velocity));
        p.mesh.visible = true;
      }
      this.audio.playJetCannon();
    }

    if (this.airMissileCooldown <= 0) {
      const target =
        this.enemies.find((e) => e.id === this.seekerCandidateId && !e.crashing) ||
        this.enemies.find((e) => !e.crashing) ||
        null;
      this.airMissileCooldown = 1.15;
      const p = this.acquireProjectile(true, false);
      if (p) {
        p.position.copy(this.jetPos).add(new THREE.Vector3(0, -0.5, 0));
        const fwd = new THREE.Vector3(0, 0, -1)
          .applyQuaternion(this.playerJetRig.group.quaternion)
          .normalize();
        p.active = true;
        p.fromEnemy = false;
        p.isMissile = true;
        p.velocity.copy(fwd).multiplyScalar(jetCfg.missileSpeed);
        p.targetSpeed = jetCfg.missileSpeed;
        p.damage = jetCfg.missileDamage;
        p.blastRadius = 11;
        p.homing = target !== null;
        p.coldTimer = 0;
        p.turnRate = 8.5;
        p.targetEnemyId = target ? target.id : null;
        p.targetWorldPos = null;
        p.life = 4.6;
        p.smokeTimer = 0;
        p.mesh.position.copy(p.position);
        p.mesh.lookAt(_vecC.copy(p.position).add(p.velocity));
        p.mesh.visible = true;
        this.fx.spawnLaunchPlume(p.position, false);
        this.audio.playMissileLaunch('manpads');
      }
    }
  }

  private spawnRetaliationForce(): void {
    const warEmbassies = this.embassies.filter((e) => e.atWar);
    const warNations = this.nations.filter((n) => n.atWar);
    if (warEmbassies.length === 0 && warNations.length === 0) return;

    const totalHostiles = warEmbassies.length + warNations.length;
    const avgPower =
      warNations.length > 0
        ? warNations.reduce((s, n) => s + n.militaryPower, 0) / warNations.length
        : 1.25;
    const wave = computeWarWaveConfig(Math.min(4, totalHostiles), this.warElapsedSec);
    const activeAircraft = this.enemies.filter((e) => !e.crashing).length;
    const activeSoldiers = this.groundUnits.filter((s) => s.faction === 'enemy' && s.alive).length;
    const activeEnemyTanks = this.tanks.filter((t) => t.faction === 'enemy' && t.alive).length;

    // 1. Spawn aircraft smoothly from distant mountain horizon (escalates with waveLevel & foreign militaryPower)
    if (activeAircraft < wave.maxAircraft) {
      const types: EnemyType[] =
        wave.waveLevel >= 3
          ? ['drone', 'helicopter', 'fighter', 'stealth', 'bomber']
          : wave.waveLevel === 2
          ? ['drone', 'helicopter', 'fighter', 'bomber']
          : ['drone', 'helicopter'];
      const type = types[Math.floor(Math.random() * types.length)];
      const cfg = ENEMY_CONFIGS[type];

      const spawnX = (Math.random() - 0.5) * 260;
      const spawnZ = -265 - Math.random() * 115;
      const alt = THREE.MathUtils.lerp(cfg.minAltitude, cfg.maxAltitude, Math.random());

      const rig = buildEnemyModel(
        type,
        this.sketchfabRegistry,
        this.makeThermalSyncCallback(0xffedd5, 1.35),
      );
      rig.group.position.set(spawnX, alt, spawnZ);
      if (this.thermalActive) {
        for (const m of rig.bodyMeshes) {
          const mat = m.material as THREE.MeshStandardMaterial;
          mat.emissive.setHex(0xffedd5);
          mat.emissiveIntensity = 1.35;
        }
      }
      this.scene.add(rig.group);

      this.enemies.push({
        id: this.nextEnemyId++,
        type,
        hp: Math.round(cfg.maxHp * Math.min(1.45, avgPower * 0.85)),
        maxHp: Math.round(cfg.maxHp * Math.min(1.45, avgPower * 0.85)),
        position: new THREE.Vector3(spawnX, alt, spawnZ),
        velocity: new THREE.Vector3(0, 0, cfg.speed),
        phase: Math.random() * Math.PI * 2,
        orbitSign: Math.random() > 0.5 ? 1 : -1,
        attackTimer: cfg.attackCooldown * wave.aircraftAttackMult * (0.6 + Math.random() * 0.45),
        windupTimer: 0,
        radarStrength: type === 'stealth' ? 0 : 0.75,
        canLockHoming: type !== 'stealth',
        hitFlashTimer: 0,
        crashing: false,
        crashTimer: 0,
        crashSpin: (Math.random() > 0.5 ? 1 : -1) * 2.8,
        flybyPlayed: false,
        rig,
      });
    }

    // Embassies remain non-combatant diplomatic zones (zero embassy soldiers/tanks/MLRS).
  }

  private spawnEnemyReinforcementAircraft(
    nationId: NationId,
    mode: 'airlift_paradrop' | 'helicopter_assault',
    soldierCount: number,
  ): void {
    const spec = getNationSpec(nationId);
    const airport = getNationAirportSpec(spec);
    const tState = this.nationTacticalStates[nationId];
    if (tState) {
      tState.reinforcementsEnRoute++;
    }
    const startX = airport.runwayCenter[0];
    const startZ = airport.runwayCenter[2];
    const alt = mode === 'helicopter_assault' ? 28 : 66;
    const destSafe = resolveCircleObstacleCollision(
      spec.borderPos[0] + (Math.random() - 0.5) * 32,
      spec.borderPos[2] + 24 + Math.random() * 14,
      3.0,
      this.effectiveWorldObstacles,
    );
    let mesh: THREE.Group;
    if (mode === 'helicopter_assault') {
      const rig = buildEnemyModel('helicopter', this.sketchfabRegistry);
      mesh = rig.group;
    } else {
      mesh = buildCargoTransportRig(this.sketchfabRegistry);
    }
    const pos = new THREE.Vector3(startX, alt, startZ);
    const dest = new THREE.Vector3(destSafe.x, alt, destSafe.z);
    const yaw = Math.atan2(-(dest.x - pos.x), -(dest.z - pos.z));
    mesh.position.copy(pos);
    mesh.rotation.y = yaw;
    this.scene.add(mesh);

    this.enemyAirliftAircraft.push({
      id: this.nextSpecialEntityId++,
      nationId,
      mode,
      pos,
      dest,
      yaw,
      soldierCount: Math.max(1, soldierCount),
      dropped: false,
      exitTimer: 6.5,
      mesh,
    });
  }

  private stepNationTacticalWarfare(dt: number): void {
    const bridgeDown = this.infra.some((inf) => inf.id === 'coastal_bridge' && inf.destroyed);
    const enemyCap = Math.max(
      0,
      MAX_ENEMY_SOLDIERS - this.groundUnits.filter((u) => u.faction === 'enemy' && u.alive).length,
    );
    let remainingCap = enemyCap;

    // 1. Drain organized staged echelon deployment queue
    for (let i = this.nationPendingEchelons.length - 1; i >= 0; i--) {
      const item = this.nationPendingEchelons[i];
      const nationSt = this.nations.find((n) => n.id === item.nationId);
      if (!nationSt?.atWar) {
        this.nationPendingEchelons.splice(i, 1);
        continue;
      }
      item.remainingDelay -= dt;
      if (item.remainingDelay > 0) continue;

      const wave = item.wave;
      this.nationPendingEchelons.splice(i, 1);
      const spec = getNationSpec(item.nationId);
      const basePos = getNationMilitaryBasePos(spec);
      const nr = this.batteries.extensions.nations.find((r) => r.id === item.nationId);
      const garrison = computeNationGarrisonSpec(spec.militaryPower);
      const tState = this.nationTacticalStates[item.nationId];
      if (tState) {
        tState.stagedWaveIndex = Math.max(tState.stagedWaveIndex, wave.stageIndex + 1);
      }

      if (wave.deliveryMode === 'helicopter_assault' || wave.deliveryMode === 'airlift_paradrop') {
        const dropCount = Math.min(remainingCap, wave.soldierCount);
        if (dropCount > 0) {
          this.spawnEnemyReinforcementAircraft(item.nationId, wave.deliveryMode, dropCount);
          remainingCap -= dropCount;
        }
        continue;
      }

      // Ground echelon (recon, frontline cover, artillery/HQ guard, or reserve ground convoy)
      const bridgeRouteCut =
        bridgeDown ||
        isRouteSeveredByDestroyedBridge(spec.borderPos[0], spec.borderPos[2], this.bridges);
      if (wave.deliveryMode === 'ground_convoy' && bridgeRouteCut) {
        // Severed land corridor / collapsed river bridge forces airlift detour instead of land convoy
        const dropCount = Math.min(remainingCap, wave.soldierCount);
        if (dropCount > 0) {
          this.spawnEnemyReinforcementAircraft(item.nationId, 'airlift_paradrop', dropCount);
          remainingCap -= dropCount;
        }
        continue;
      }

      if (wave.spawnMlrs) {
        this.spawnEnemyMlrsForNation(item.nationId);
      }
      for (let ti = 0; ti < wave.tankCount; ti++) {
        const col = (ti % 3) - 1;
        const row = Math.floor(ti / 3);
        const safeT = resolveCircleObstacleCollision(
          basePos[0] + col * 11,
          basePos[2] + 15 + row * 10,
          3.5,
          this.effectiveWorldObstacles,
        );
        this.spawnTankUnit(
          'enemy',
          new THREE.Vector3(safeT.x, 0.04, safeT.z),
          garrison.enemyHpMult,
          false,
          item.nationId,
        );
      }

      const spawnCount = Math.min(remainingCap, wave.soldierCount);
      remainingCap -= spawnCount;
      for (let gi = 0; gi < spawnCount; gi++) {
        let rawX = basePos[0] + ((gi % 6) - 2.5) * 4.2;
        let rawZ = basePos[2] + 16 + Math.floor(gi / 6) * 3.8;
        if (wave.role === 'recon') {
          const ang = (gi / Math.max(1, spawnCount)) * Math.PI * 2;
          rawX = spec.borderPos[0] + Math.cos(ang) * (14 + (gi % 3) * 4);
          rawZ = spec.borderPos[2] + 18 + Math.sin(ang) * 8;
        } else if (wave.role === 'frontline_defense') {
          rawX = spec.borderPos[0] + ((gi % 7) - 3) * 6.5;
          rawZ = spec.borderPos[2] + 10 + Math.floor(gi / 7) * 5.2;
        } else if (wave.role === 'artillery_hq_guard' && nr) {
          const anchor = gi % 2 === 0 ? nr.ministryPos : nr.ammoDepotPos;
          const ang = (gi / Math.max(1, spawnCount)) * Math.PI * 2;
          rawX = anchor.x + Math.cos(ang) * 14;
          rawZ = anchor.z + Math.sin(ang) * 14;
        }
        const clampedX = THREE.MathUtils.clamp(
          rawX,
          WORLD_PLAYABLE_BOUNDS.minX + 12,
          WORLD_PLAYABLE_BOUNDS.maxX - 12,
        );
        const clampedZ = THREE.MathUtils.clamp(
          rawZ,
          WORLD_PLAYABLE_BOUNDS.minZ + 12,
          WORLD_PLAYABLE_BOUNDS.maxZ - 12,
        );
        const safeS = resolveCircleObstacleCollision(
          clampedX,
          clampedZ,
          0.9,
          this.effectiveWorldObstacles,
        );
        const u = this.spawnGroundSoldier(
          'enemy',
          wave.role === 'recon' || gi % 4 === 0 ? 'sniper' : 'infantry',
          new THREE.Vector3(safeS.x, 0.04, safeS.z),
          false,
          null,
          gi === 0 && wave.role === 'frontline_defense',
          false,
          'iraq_army',
          false,
          item.nationId,
          true,
          resolveEnemyProfileForContext('nation'),
        );
        if (wave.role === 'recon' || wave.role === 'frontline_defense') {
          u.crouchProgress = 0.85;
          u.coverState = 'taking_cover';
        }
      }
      if (tState) {
        tState.reservePoolRemaining = Math.max(0, tState.reservePoolRemaining - spawnCount);
      }
    }

    // 2. Update enemy reinforcement helicopters & cargo transport planes
    for (let i = this.enemyAirliftAircraft.length - 1; i >= 0; i--) {
      const ea = this.enemyAirliftAircraft[i];
      const speed = ea.mode === 'helicopter_assault' ? 36 : 46;
      if (!ea.dropped) {
        const dx = ea.dest.x - ea.pos.x;
        const dz = ea.dest.z - ea.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist <= 12) {
          ea.dropped = true;
          const tState = this.nationTacticalStates[ea.nationId];
          if (tState) {
            tState.reinforcementsEnRoute = Math.max(0, tState.reinforcementsEnRoute - 1);
          }
          const cap = Math.max(
            0,
            MAX_ENEMY_SOLDIERS - this.groundUnits.filter((u) => u.faction === 'enemy' && u.alive).length,
          );
          const count = Math.min(cap, ea.soldierCount);
          for (let s = 0; s < count; s++) {
            const ang = (s / Math.max(1, count)) * Math.PI * 2;
            const safe = resolveCircleObstacleCollision(
              THREE.MathUtils.clamp(
                ea.dest.x + Math.cos(ang) * (5 + (s % 3) * 3),
                WORLD_PLAYABLE_BOUNDS.minX + 12,
                WORLD_PLAYABLE_BOUNDS.maxX - 12,
              ),
              THREE.MathUtils.clamp(
                ea.dest.z + Math.sin(ang) * (5 + (s % 3) * 3),
                WORLD_PLAYABLE_BOUNDS.minZ + 12,
                WORLD_PLAYABLE_BOUNDS.maxZ - 12,
              ),
              0.9,
              this.effectiveWorldObstacles,
            );
            const dropU = this.spawnGroundSoldier(
              'enemy',
              s % 4 === 0 ? 'sniper' : 'infantry',
              new THREE.Vector3(safe.x, 0.04, safe.z),
              false,
              null,
              false,
              false,
              'iraq_army',
              false,
              ea.nationId,
              true,
              resolveEnemyProfileForContext('nation'),
            );
            dropU.crouchProgress = 0.7;
          }
          if (tState) {
            tState.reservePoolRemaining = Math.max(0, tState.reservePoolRemaining - count);
          }
        } else {
          ea.pos.x += (dx / dist) * speed * dt;
          ea.pos.z += (dz / dist) * speed * dt;
          ea.yaw = Math.atan2(-dx, -dz);
          ea.mesh.position.copy(ea.pos);
          ea.mesh.rotation.y = ea.yaw;
        }
      } else {
        ea.exitTimer -= dt;
        const fwdX = -Math.sin(ea.yaw);
        const fwdZ = -Math.cos(ea.yaw);
        ea.pos.x += fwdX * speed * dt;
        ea.pos.z += fwdZ * speed * dt;
        ea.pos.y += 4.5 * dt;
        ea.mesh.position.copy(ea.pos);
        if (ea.exitTimer <= 0) {
          this.scene.remove(ea.mesh);
          this.enemyAirliftAircraft.splice(i, 1);
        }
      }
    }

    // 3. Advance war-active nation battle doctrine, finite ammo resupply & gradual attrition waves
    for (const n of this.nations) {
      const tState = this.nationTacticalStates[n.id];
      if (!tState) continue;
      tState.supplyRouteIntact = !bridgeDown;
      if (!n.atWar) {
        tState.battlePhase = 'peace';
        tState.phaseElapsedSec = 0;
        continue;
      }

      const spec = getNationSpec(n.id);
      const garrison = computeNationGarrisonSpec(spec.militaryPower);
      const aliveNationSoldiers = this.groundUnits.filter(
        (u) => u.faction === 'enemy' && u.alive && !u.dying && u.borderNationId === n.id,
      ).length;
      tState.phaseElapsedSec += dt;
      const nextPhase = advanceNationBattleDoctrine({
        atWar: true,
        currentPhase: tState.battlePhase,
        phaseElapsedSec: tState.phaseElapsedSec,
        aliveSoldiersRatio: aliveNationSoldiers / Math.max(1, garrison.soldierCount),
        mainHqDestroyed: tState.mainHqDestroyed,
        ammoDepotDestroyed: tState.ammoDepotDestroyed,
        samAmmoLoaded: tState.samAmmoLoaded,
        mlrsAmmoLoaded: tState.mlrsAmmoLoaded,
      });
      if (nextPhase !== tState.battlePhase) {
        tState.battlePhase = nextPhase;
        tState.phaseElapsedSec = 0;
      }

      // Resupply finite missiles ONLY when Depot + Corridor + Reserve Commander are intact
      if (tState.samAmmoLoaded < tState.samAmmoMax || tState.mlrsAmmoLoaded < tState.mlrsAmmoMax) {
        if (canNationResupplyBatteries(tState)) {
          tState.resupplyCooldownSec += dt;
          if (tState.resupplyCooldownSec >= 12.0) {
            tState.resupplyCooldownSec = 0;
            tState.samAmmoLoaded = tState.samAmmoMax;
            tState.mlrsAmmoLoaded = tState.mlrsAmmoMax;
          }
        }
      }

      // Gradual reinforcement check when initial echelons have launched & front is attrited
      const hasPending = this.nationPendingEchelons.some((p) => p.nationId === n.id);
      if (!hasPending && remainingCap > 0) {
        const plan = planGradualNationReinforcement({
          state: tState,
          aliveNationSoldiers,
          targetGarrisonCap: garrison.soldierCount,
          totalEnemyCapRemaining: remainingCap,
        });
        if (plan.shouldDispatch) {
          tState.stagedWaveIndex++;
          if (plan.deliveryMode === 'airlift_paradrop' || plan.deliveryMode === 'helicopter_assault') {
            this.spawnEnemyReinforcementAircraft(n.id, plan.deliveryMode, plan.soldierCount);
            remainingCap -= plan.soldierCount;
          } else {
            const basePos = getNationMilitaryBasePos(spec);
            for (let s = 0; s < plan.soldierCount; s++) {
              const safe = resolveCircleObstacleCollision(
                THREE.MathUtils.clamp(basePos[0] + ((s % 5) - 2) * 4.5, WORLD_PLAYABLE_BOUNDS.minX + 12, WORLD_PLAYABLE_BOUNDS.maxX - 12),
                THREE.MathUtils.clamp(basePos[2] + 18 + Math.floor(s / 5) * 4, WORLD_PLAYABLE_BOUNDS.minZ + 12, WORLD_PLAYABLE_BOUNDS.maxZ - 12),
                0.9,
                this.effectiveWorldObstacles,
              );
              this.spawnGroundSoldier(
                'enemy',
                s % 4 === 0 ? 'sniper' : 'infantry',
                new THREE.Vector3(safe.x, 0.04, safe.z),
                false,
                null,
                false,
                false,
                'iraq_army',
                false,
                n.id,
                true,
                resolveEnemyProfileForContext('nation'),
              );
            }
            if (plan.tankCount > 0) {
              const safeT = resolveCircleObstacleCollision(
                basePos[0],
                basePos[2] + 15,
                3.5,
                this.effectiveWorldObstacles,
              );
              this.spawnTankUnit('enemy', new THREE.Vector3(safeT.x, 0.04, safeT.z), garrison.enemyHpMult, false, n.id);
            }
            tState.reservePoolRemaining = Math.max(0, tState.reservePoolRemaining - plan.soldierCount);
            remainingCap -= plan.soldierCount;
          }
        }
      }
    }
  }

  private spawnEnemyMissile(enemy: ActiveEnemy): void {
    const p = this.acquireProjectile(true, true);
    if (!p) return;

    const mods = getEnvironmentTacticalModifiers({
      timeOfDay: this.timeOfDay,
      weather: this.weather,
      infra: this.infra,
      ewJamActive: this.ewJamTimer > 0,
    });
    const scatter = 12 / Math.max(0.2, mods.enemyAccuracyFactor);

    const alliedTanks = this.tanks.filter((t) => t.faction === 'ally' && t.alive);
    const pickTank = alliedTanks.length > 0 && Math.random() < 0.3
      ? alliedTanks[Math.floor(Math.random() * alliedTanks.length)].position
      : null;
    const strikeHq = !pickTank && Math.random() < 0.34;

    const target = pickTank
      ? new THREE.Vector3(
          pickTank.x + (Math.random() - 0.5) * scatter * 0.5,
          1.4,
          pickTank.z + (Math.random() - 0.5) * scatter * 0.5,
        )
      : strikeHq
      ? new THREE.Vector3(
          (Math.random() - 0.5) * 14,
          1.8,
          20 + Math.random() * 16,
        )
      : new THREE.Vector3(
          (Math.random() - 0.5) * scatter,
          1.4,
          -12 + (Math.random() - 0.5) * scatter,
        );
    const dir = target.sub(enemy.position).normalize();

    p.active = true;
    p.fromEnemy = true;
    p.isMissile = true;
    p.position.copy(enemy.position);
    p.velocity.copy(dir).multiplyScalar(84);
    p.targetSpeed = 84;
    p.damage = ENEMY_CONFIGS[enemy.type].baseDamage * mods.enemyAccuracyFactor;
    p.blastRadius = 5;
    p.homing = false;
    p.coldTimer = 0;
    p.turnRate = 0;
    p.targetEnemyId = null;
    p.targetWorldPos = null;
    p.life = 6.5;
    p.smokeTimer = 0;

    p.mesh.position.copy(p.position);
    p.mesh.lookAt(_vecC.copy(p.position).add(p.velocity));
    p.mesh.visible = true;
    this.fx.spawnLaunchPlume(p.position, false);
  }

  private damageEnemyAircraft(enemy: ActiveEnemy, dmg: number): void {
    if (enemy.crashing) return;
    enemy.hp -= dmg;
    enemy.hitFlashTimer = 0.08;
    for (const m of enemy.rig.bodyMeshes) {
      (m.material as THREE.MeshStandardMaterial).emissive.setHex(0xffffff);
      (m.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.85;
    }
    this.audio.playHitMarker();

    if (enemy.hp <= 0) {
      const cfg = ENEMY_CONFIGS[enemy.type];
      enemy.crashing = true;
      enemy.crashTimer = 0;
      enemy.rig.telegraphRing.visible = false;
      this.kills++;
      this.score += cfg.rewardScore;
      this.credits += cfg.rewardCredits;
      this.updateBestScore();
      this.fx.spawnExplosion(enemy.position, 0.9, this.camera.position);
      this.audio.playExplosion(0.85);
    }
  }

  private damageEnemyTank(tank: ActiveTank, dmg: number): void {
    if (!tank.alive) return;
    tank.hp -= dmg;
    this.audio.playHitMarker();
    if (tank.hp <= 0) {
      tank.alive = false;
      tank.wreckTimer = 8.0;
      this.registerVehicleWreck('tank', tank.id, tank.rig.group, tank.position, tank.id % 2 === 0 ? 1 : -1);
      this.kills++;
      this.credits += 220;
      this.score += 340;
      this.updateBestScore();
      this.fx.spawnExplosion(tank.position, 1.35, this.camera.position);
      this.fx.spawnBlastCraterAndRubble(tank.position, 1.0);
      this.addActiveFire(tank.position, 1.0, 14);
      this.delayedBlasts.push({
        pos: tank.position.clone().add(new THREE.Vector3(0.5, 1.2, 0.5)),
        delay: 0.65,
        scale: 1.15,
        damage: 0,
      });
      this.audio.playExplosion(1.0);
    }
  }

  private updateEnemyMlrs(dt: number, wave: ReturnType<typeof computeWarWaveConfig>): void {
    for (let i = this.enemyMlrsUnits.length - 1; i >= 0; i--) {
      const m = this.enemyMlrsUnits[i];
      if (!m.alive) {
        if (m.wreckTimer > 0) {
          m.wreckTimer -= dt;
          if (Math.random() < 0.25) {
            this.fx.spawnSmokePuff(m.position, 0x22252a, 1.6, 5.2, 1.6, 0.55, 1.4, 2.5);
          }
        }
        continue;
      }

      if (!this.warDeclared || this.ewJamTimer > 0 || this.truceTimer > 0) continue;

      m.fireCooldown -= dt;
      if (m.fireCooldown <= 0) {
        m.fireCooldown = wave.enemyMlrsCooldown + Math.random() * 1.4;
        const tState = this.nationTacticalStates[m.embassyId as NationId];
        let salvoLimit = wave.missileSalvoCount;
        if (tState) {
          const res = consumeLauncherAmmo(tState.mlrsAmmoLoaded, salvoLimit);
          tState.mlrsAmmoLoaded = res.remaining;
          salvoLimit = res.firedCount;
          if (salvoLimit <= 0) continue;
        }
        const allyTanks = this.tanks.filter((t) => t.faction === 'ally' && t.alive);
        const roll = Math.random();
        const tgtBase =
          roll < 0.3 && allyTanks.length > 0
            ? allyTanks[Math.floor(Math.random() * allyTanks.length)].position
            : roll < 0.62
            ? new THREE.Vector3((Math.random() - 0.5) * 10, 0.5, 24 + Math.random() * 10)
            : new THREE.Vector3(0, 0.5, -14);

        const dx = tgtBase.x - m.position.x;
        const dz = tgtBase.z - m.position.z;
        m.rig.yawGroup.rotation.y = Math.atan2(-dx, -dz) - m.rig.group.rotation.y;

        const origin = new THREE.Vector3();
        let fired = 0;
        for (let s = 0; s < salvoLimit; s++) {
          const p = this.acquireProjectile(true, true);
          if (!p) break;
          const muz = m.rig.muzzles[s % m.rig.muzzles.length];
          muz.getWorldPosition(origin);

          const impactX = tgtBase.x + (Math.random() - 0.5) * 28;
          const impactZ = tgtBase.z + (Math.random() - 0.5) * 26;
          const flightTime = 2.6 + Math.random() * 0.8;
          const g = 14.5;
          p.active = true;
          p.fromEnemy = true;
          p.isMissile = true;
          p.position.copy(origin);
          p.velocity.set(
            (impactX - origin.x) / flightTime,
            0.5 * g * flightTime - origin.y / flightTime,
            (impactZ - origin.z) / flightTime,
          );
          p.targetSpeed = p.velocity.length();
          p.damage = 6.5 + wave.waveLevel * 1.4;
          p.blastRadius = 8.5; // triggers ballistic arc gravity in updateProjectiles
          p.homing = false;
          p.coldTimer = 0;
          p.turnRate = 0;
          p.targetEnemyId = null;
          p.targetWorldPos = null;
          p.life = flightTime + 2.2;
          p.smokeTimer = 0;
          p.mesh.position.copy(origin);
          p.mesh.lookAt(_vecC.copy(origin).add(p.velocity));
          p.mesh.visible = true;
          this.fx.spawnLaunchPlume(origin, false);
          fired++;
        }
        if (fired > 0) {
          this.audio.playMlrsSalvoLaunch(fired);
        }
      }
    }
  }

  // ---- MAIN FRAME LOOP ----

  private startLoop(): void {
    this.lastTimestamp = performance.now();
    const afterDraw = (fn: (now: number) => void) => {
      if (!this.isSoftwareGl) {
        this.frameId = requestAnimationFrame(fn);
        return;
      }
      const gl = this.renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        this.frameId = requestAnimationFrame(fn);
        return;
      }
      gl.flush();
      const poll = () => {
        if (this.destroyed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.clientWaitSync(sync, 0, 0);
        if (status === gl.TIMEOUT_EXPIRED) {
          this.afterDrawTimerId = window.setTimeout(poll, 16);
        } else {
          gl.deleteSync(sync);
          this.afterDrawTimerId = window.setTimeout(() => {
            if (!this.destroyed) {
              this.frameId = requestAnimationFrame(fn);
            }
          }, 55);
        }
      };
      this.afterDrawTimerId = window.setTimeout(poll, 16);
    };

    const tick = (now: number) => {
      if (this.destroyed) return;

      const targetFrameMs = this.graphicsSettings.targetFps === 30 ? 31.5 : 14.5;
      if (this.lastRenderNow > 0 && now - this.lastRenderNow < targetFrameMs) {
        this.frameId = requestAnimationFrame(tick);
        return;
      }
      this.lastRenderNow = now;

      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTimestamp) / 1000));
      this.lastTimestamp = now;

      this.updateWorldAnimations(dt);
      if (this.screenState === 'title') {
        this.updateTitleCamera(dt);
      } else if (this.screenState === 'playing') {
        this.updateGameplay(dt);
      }

      this.fx.update(dt, this.camera.position, this.camera.quaternion);

      if (this.screenState === 'playing') {
        this.renderDroneReconFeed(dt);
      }

      this.renderer.render(this.scene, this.camera);

      this.hudEmitTimer += dt;
      if (this.hudEmitTimer >= (this.isMobilePerf ? 0.26 : 0.18)) {
        this.hudEmitTimer = 0;
        this.emitHud();
      }

      afterDraw(tick);
    };
    this.frameId = requestAnimationFrame(tick);
  }

  private updateWorldAnimations(dt: number): void {
    if (this.skyRig) {
      this.skyRig.group.position.set(this.camera.position.x, 0, this.camera.position.z);
      if (this.skyRig.cloudMesh) {
        this.skyRig.cloudMesh.rotation.y += dt * 0.008;
      }
    }
    if (this.textures?.oceanWaveNormal) {
      this.textures.oceanWaveNormal.offset.x = (this.textures.oceanWaveNormal.offset.x + dt * 0.015) % 1;
      this.textures.oceanWaveNormal.offset.y = (this.textures.oceanWaveNormal.offset.y + dt * 0.01) % 1;
    }
    this.batteries.radarRotator.rotation.y += dt * 1.15;
    this.batteries.s400RadarRotator.rotation.y += dt * 1.45;
    for (const nr of this.batteries.navalRadarRotators) {
      nr.rotation.y += dt * 1.35;
    }
    for (const dr of this.batteries.extensions.desertReserveSamTurrets) {
      if (dr.radarRotator) dr.radarRotator.rotation.y += dt * 1.6;
    }
    for (const ad of this.batteries.extensions.airDefenseBatteries) {
      if (ad.radarRotator) ad.radarRotator.rotation.y += dt * 1.85;
    }
    this.radarAngle =
      (this.radarAngle + dt * (1.55 + this.upgrades.radarLevel * 0.35)) % (Math.PI * 2);

    const t = performance.now() * 0.0024;
    if (this.batteries.electricFenceMat) {
      this.batteries.electricFenceMat.opacity = 0.4 + Math.sin(t * 7.2) * 0.25;
    }
    for (const tc of this.batteries.trainingCenters) {
      tc.flagMesh.rotation.y = Math.sin(t * 2.1 + tc.worldPos.x) * 0.24;
    }
    this.batteries.extensions.desertBaseFlag.rotation.y = Math.sin(t * 2.2) * 0.26;
    if (this.presidentTalkTimer > 0) {
      this.presidentTalkTimer = Math.max(0, this.presidentTalkTimer - dt);
    }
    const insideHallNow = isInsideForeignPalace(this.playerPos.x, this.playerPos.z);
    this.camera.updateMatrixWorld();
    _projScreenMatrix.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
    _frustum.setFromProjectionMatrix(_projScreenMatrix);
    const camX = this.camera.position.x;
    const camZ = this.camera.position.z;
    const binoBoost = this.binocularStage > 0;
    const nationNearSq = 260 * 260;
    const nationsList = this.batteries.extensions.nations;
    for (let ni = 0; ni < nationsList.length; ni++) {
      const nr = nationsList[ni];
      const px = nr.palaceWorldPos.x;
      const pz = nr.palaceWorldPos.z;
      const dx = px - camX;
      const dz = pz - camZ;
      const distSq = dx * dx + dz * dz;
      const pinnedNation =
        nr.id === this.watchingForeignParadeNation ||
        nr.id === this.activePresidentNation ||
        nr.id === this.foreignSeatedNation;
      const inView =
        pinnedNation ||
        (_frustum.intersectsSphere(_cullSphere.set(nr.palaceWorldPos, 330)) &&
          (binoBoost || distSq <= 2400 * 2400));
      nr.nationRoot.visible = inView;
      if (!inView) continue;

      const isFar = !pinnedNation && distSq > nationNearSq;
      if (isFar && (ni + this.frameTick) % 8 !== 0) continue;
      const stepDt = isFar ? dt * 8 : dt;

      nr.flagMesh.rotation.y = Math.sin(t * 2.0 + px * 0.05) * 0.22;
      const st = this.nations.find((n) => n.id === nr.id);
      const targetGateAngle = st?.atWar ? 0 : 1.05;
      nr.borderGateArm.rotation.z = THREE.MathUtils.lerp(
        nr.borderGateArm.rotation.z,
        targetGateAngle,
        Math.min(1, stepDt * 4.0),
      );

      // Swinging Double Doors on Foreign Palace & Foreign Ministry of Defense
      const nearPalDoor =
        this.combatMode === 'ground' && Math.hypot(this.playerPos.x - px, this.playerPos.z - (pz - 0.3)) < 6.8;
      const presNearPalDoor = Math.hypot(nr.presidentRig.x, nr.presidentRig.z + 0.3) < 4.5;
      const targetPalDoor = nearPalDoor || presNearPalDoor ? 1.38 : 0;
      if (nr.palaceDoorAngle < 0.08 && targetPalDoor > 0.5) {
        this.audio.playDoorSwing();
      }
      nr.palaceDoorAngle = THREE.MathUtils.lerp(nr.palaceDoorAngle, targetPalDoor, Math.min(1, stepDt * 6.5));
      nr.palaceDoorL.rotation.y = -nr.palaceDoorAngle;
      nr.palaceDoorR.rotation.y = nr.palaceDoorAngle;

      const minPos = getNationMinistryOfDefensePos(nr.spec);
      const nearMinDoor =
        this.combatMode === 'ground' &&
        Math.hypot(this.playerPos.x - minPos[0], this.playerPos.z - (minPos[2] + 10.45)) < 6.4;
      const targetMinDoor = nearMinDoor ? 1.38 : 0;
      if (nr.ministryDoorAngle < 0.08 && nearMinDoor) {
        this.audio.playDoorSwing();
      }
      nr.ministryDoorAngle = THREE.MathUtils.lerp(nr.ministryDoorAngle, targetMinDoor, Math.min(1, stepDt * 6.5));
      nr.ministryDoorL.rotation.y = -nr.ministryDoorAngle;
      nr.ministryDoorR.rotation.y = nr.ministryDoorAngle;

      // Dynamic Articulated State President Reception Loop OR VIP Grandstand Parade Viewing
      const rig = nr.presidentRig;
      if (this.watchingForeignParadeNation === nr.id && !st?.atWar && st && st.palaceHp > 0) {
        const plazaSpec = getForeignParadePlazaSpec(nr.spec);
        rig.x = plazaSpec.presidentSeatPos[0] - px;
        rig.z = plazaSpec.presidentSeatPos[2] - pz;
        rig.yaw = -0.22;
        rig.seatedPose = true;
        rig.gesturing = Math.sin(t * 0.7) > 0.55;
        nr.presidentGroup.position.set(rig.x, plazaSpec.standHeight + 0.08, rig.z);
        nr.presidentGroup.rotation.y = THREE.MathUtils.lerp(nr.presidentGroup.rotation.y, -0.22, Math.min(1, stepDt * 8));
        rig.hipRoot.position.y = THREE.MathUtils.lerp(rig.hipRoot.position.y, 0.58, Math.min(1, stepDt * 8));
        rig.leftLegPivot.rotation.x = THREE.MathUtils.lerp(rig.leftLegPivot.rotation.x, -1.22, Math.min(1, stepDt * 8));
        rig.rightLegPivot.rotation.x = THREE.MathUtils.lerp(rig.rightLegPivot.rotation.x, -1.22, Math.min(1, stepDt * 8));
        rig.leftArmPivot.rotation.x = THREE.MathUtils.lerp(rig.leftArmPivot.rotation.x, -0.58, Math.min(1, stepDt * 8));
        const waveParade = rig.gesturing ? -1.08 + Math.sin(t * 4.2) * 0.22 : -0.58;
        rig.rightArmPivot.rotation.x = THREE.MathUtils.lerp(rig.rightArmPivot.rotation.x, waveParade, Math.min(1, stepDt * 8));
        rig.head.rotation.y = Math.sin(t * 1.1) * 0.16;
      } else {
        const playerNearReception =
          !st?.atWar &&
          (this.activePresidentNation === nr.id ||
            (this.combatMode === 'ground' && Math.hypot(this.playerPos.x - px, this.playerPos.z - (pz + 18)) <= 42) ||
            (this.combatMode === 'convoy' &&
              Math.hypot(this.convoyPos.x - nr.spec.welcomeGatePos[0], this.convoyPos.z - nr.spec.welcomeGatePos[2]) <= 36));
        const nextPres = stepPresidentReceptionState({
          atWar: Boolean(st?.atWar),
          palaceDestroyed: Boolean(st && st.palaceHp <= 0),
          playerNearReception,
          playerInsideHall: this.combatMode === 'ground' && insideHallNow === nr.id,
          playerSeated: this.foreignSeatedNation === nr.id,
          talkingNow: this.presidentTalkTimer > 0 && this.presidentTalkNation === nr.id,
          currentPhase: rig.phase,
          currentX: rig.x,
          currentZ: rig.z,
          dt: stepDt,
        });
        rig.phase = nextPres.phase;
        rig.x = nextPres.x;
        rig.z = nextPres.z;
        rig.yaw = nextPres.yaw;
        rig.seatedPose = nextPres.seatedPose;
        rig.gesturing = nextPres.gesturing;
        nr.presidentGroup.position.set(rig.x, 0.24, rig.z);
        nr.presidentGroup.rotation.y = THREE.MathUtils.lerp(nr.presidentGroup.rotation.y, rig.yaw, Math.min(1, stepDt * 8));

        if (nextPres.moving) {
          rig.walkPhase += stepDt * 7.2;
          const swing = Math.sin(rig.walkPhase) * 0.45;
          rig.hipRoot.position.y = THREE.MathUtils.lerp(rig.hipRoot.position.y, 0.88 + Math.abs(Math.cos(rig.walkPhase)) * 0.04, Math.min(1, stepDt * 12));
          rig.leftLegPivot.rotation.x = THREE.MathUtils.lerp(rig.leftLegPivot.rotation.x, swing, Math.min(1, stepDt * 12));
          rig.rightLegPivot.rotation.x = THREE.MathUtils.lerp(rig.rightLegPivot.rotation.x, -swing, Math.min(1, stepDt * 12));
          rig.leftArmPivot.rotation.x = THREE.MathUtils.lerp(rig.leftArmPivot.rotation.x, -swing * 0.55, Math.min(1, stepDt * 12));
          rig.rightArmPivot.rotation.x = THREE.MathUtils.lerp(rig.rightArmPivot.rotation.x, swing * 0.55, Math.min(1, stepDt * 12));
        } else if (nextPres.seatedPose) {
          rig.hipRoot.position.y = THREE.MathUtils.lerp(rig.hipRoot.position.y, 0.58, Math.min(1, stepDt * 8));
          rig.leftLegPivot.rotation.x = THREE.MathUtils.lerp(rig.leftLegPivot.rotation.x, -1.22, Math.min(1, stepDt * 8));
          rig.rightLegPivot.rotation.x = THREE.MathUtils.lerp(rig.rightLegPivot.rotation.x, -1.22, Math.min(1, stepDt * 8));
          rig.leftArmPivot.rotation.x = THREE.MathUtils.lerp(rig.leftArmPivot.rotation.x, -0.58, Math.min(1, stepDt * 8));
          const talkGesture = nextPres.gesturing ? -0.95 + Math.sin(t * 4.8) * 0.28 : -0.58;
          rig.rightArmPivot.rotation.x = THREE.MathUtils.lerp(rig.rightArmPivot.rotation.x, talkGesture, Math.min(1, stepDt * 8));
          rig.head.rotation.y = Math.sin(t * 1.9) * 0.14;
        } else {
          rig.hipRoot.position.y = THREE.MathUtils.lerp(rig.hipRoot.position.y, 0.88, Math.min(1, stepDt * 8));
          rig.leftLegPivot.rotation.x = THREE.MathUtils.lerp(rig.leftLegPivot.rotation.x, 0, Math.min(1, stepDt * 8));
          rig.rightLegPivot.rotation.x = THREE.MathUtils.lerp(rig.rightLegPivot.rotation.x, 0, Math.min(1, stepDt * 8));
          rig.leftArmPivot.rotation.x = THREE.MathUtils.lerp(rig.leftArmPivot.rotation.x, nextPres.gesturing ? -0.32 : 0, Math.min(1, stepDt * 8));
          const waveArm = nextPres.gesturing ? -1.35 + Math.sin(t * 5.2) * 0.34 : 0;
          rig.rightArmPivot.rotation.x = THREE.MathUtils.lerp(rig.rightArmPivot.rotation.x, waveArm, Math.min(1, stepDt * 8));
          rig.head.rotation.y = nextPres.gesturing ? Math.sin(t * 2.1) * 0.18 : 0;
        }
      }

      // Honor Guards salute when reception or VIP parade viewing is active in peace
      for (const hg of nr.honorGuards) {
        const saluteAngle = !st?.atWar && (this.watchingForeignParadeNation === nr.id || this.activePresidentNation === nr.id) ? -1.45 : 0;
        hg.rightArmPivot.rotation.x = THREE.MathUtils.lerp(hg.rightArmPivot.rotation.x, saluteAngle, Math.min(1, stepDt * 6));
      }
    }
    this.updateForeignParadesInstanced();
    for (const ib of this.batteries.extensions.isisBlocks) {
      ib.flagMesh.rotation.y = Math.sin(t * 2.8 + ib.worldPos.x) * 0.3;
    }
    this.updateIntelDrones(dt);
    this.fx.setStrikeTargetMarker(
      this.screenState === 'playing' && Boolean(this.designatedStrikeTarget),
      this.designatedStrikeTarget?.x ?? 0,
      this.designatedStrikeTarget?.z ?? 0,
      this.elapsedTime,
    );

    const tunnelCycleActive = shouldAutoFireBallisticTunnel(
      this.warDeclared,
      this.ballisticSalvoRemaining,
    );
    const tunnels = this.batteries.extensions.desertTunnels;
    for (let i = 0; i < tunnels.length; i++) {
      const silo = tunnels[i];
      const siloActive =
        tunnelCycleActive &&
        shouldSiloEngageForSalvo({
          siloIndex: i,
          totalSilos: tunnels.length,
          ballisticSalvoRemaining: this.ballisticSalvoRemaining,
        });
      const next = stepUndergroundTunnelLaunch({
        phase: silo.phase,
        phaseTimer: silo.phaseTimer,
        doorProgress: silo.doorProgress,
        emergeProgress: silo.emergeProgress,
        elevateProgress: silo.elevateProgress,
        activeCommandOrWar: siloActive,
        dt,
      });
      silo.phase = next.phase;
      silo.phaseTimer = next.phaseTimer;
      silo.doorProgress = next.doorProgress;
      silo.emergeProgress = next.emergeProgress;
      silo.elevateProgress = next.elevateProgress;

      // Apply articulated subterranean tunnel geometry motion
      silo.blastLid.rotation.x = -silo.doorProgress * 1.68;
      silo.erectorCarriage.position.set(
        0,
        -5.8 + silo.emergeProgress * 5.9,
        14.5 * (1 - silo.emergeProgress),
      );
      silo.launcherPivot.rotation.x = (1 - silo.elevateProgress) * (Math.PI / 2);

      // Hide fired missile during launching & underground retract/reload; show reloaded missile once retracted/prepping
      if (silo.phase === 'retracted' || silo.phase === 'doors_opening' || silo.phase === 'emerging' || silo.phase === 'elevating') {
        silo.missileMesh.visible = true;
      }

      // Continuous steam & exhaust haze as platform drives up subterranean tunnel shaft & elevates
      if (
        silo.phase === 'emerging' ||
        silo.phase === 'elevating' ||
        silo.phase === 'launching'
      ) {
        silo.smokeCooldown -= dt;
        if (silo.smokeCooldown <= 0) {
          silo.smokeCooldown = silo.phase === 'launching' ? 0.14 : 0.34;
          this.fx.spawnSmokePuff(
            _vecB.set(silo.worldPos.x, 1.4, silo.worldPos.z + (1 - silo.emergeProgress) * 11),
            0xe5e7eb,
            1.7,
            3.8,
            1.2,
            0.55,
            1.5,
            0.85,
          );
        }
      }

      if (next.shouldFireMissile && this.ballisticSalvoRemaining > 0) {
        const tgt = this.resolveDesertTunnelTarget();
        if (this.fireBallisticMissileFromTunnel(silo, i, tgt)) {
          this.audio.playBallisticLaunch();
          this.trauma = Math.min(1, this.trauma + 0.25);
          this.ballisticSalvoRemaining = consumeBallisticQuota(this.ballisticSalvoRemaining).nextRemaining;
          this.emitHud();
        }
      }
    }

    // Ceremonial Air-Ground Joint Parade Flyby Jets
    this.paradeTime += dt;
    const showParadeJets =
      !this.warDeclared &&
      this.paradeActive &&
      (this.paradeMode === 'joint_air_ground' || this.paradeCustomConfig.includeFlyby);
    const flybyProgress = ((this.paradeTime * 46) % 240) - 120;
    this.batteries.extensions.paradeFlybyJets.forEach((jet, ji) => {
      jet.visible = showParadeJets;
      if (showParadeJets) {
        const colOff = ji === 0 ? 0 : ji === 1 ? -10 : 10;
        const xOff = ji === 0 ? 0 : -12;
        jet.position.set(
          PARADE_PLAZA.centerX + flybyProgress + xOff,
          21.0 + Math.sin(this.paradeTime * 1.8 + ji) * 0.6,
          PARADE_PLAZA.avenueCenterZ + 26 + colOff,
        );
        jet.rotation.set(0, Math.PI * 0.5, 0);
      }
    });
    // Flash red/blue convoy strobes
    const strobeFlash = Math.sin(t * 9.0) > 0;
    for (const tv of this.convoyTahoes) {
      tv.rig.strobeL.visible = strobeFlash;
      tv.rig.strobeR.visible = !strobeFlash;
    }
    for (const s of this.groundUnits) {
      if (s.alive && s.rig?.flagBanner) {
        s.rig.flagBanner.rotation.y = Math.PI * 0.16 + Math.sin(t * 2.5 + s.id) * 0.28;
      }
    }
    for (const op of this.batteries.intelOperators) {
      op.leftArm.rotation.x = Math.sin(t * 2.1 + op.phase) * 0.14;
      op.rightArm.rotation.x = Math.cos(t * 2.3 + op.phase) * 0.14;
      op.head.rotation.y = Math.sin(t * 0.55 + op.phase) * 0.24;
    }
    for (const ad of this.batteries.hqAdvisors) {
      ad.leftArm.rotation.x = Math.sin(t * 2.0 + ad.phase) * 0.14;
      ad.rightArm.rotation.x = Math.cos(t * 2.2 + ad.phase) * 0.14;
      ad.head.rotation.y = Math.sin(t * 0.5 + ad.phase) * 0.2;
    }
    this.batteries.nightLightBeams.forEach((beam, idx) => {
      if (beam.visible) {
        beam.rotation.z = Math.sin(t * 0.35 + idx * 2.1) * 0.32;
      }
    });

    if (this.activeNuclearIcbm) {
      const icbm = this.activeNuclearIcbm;
      icbm.life -= dt;
      const toTarget = _vecA.copy(icbm.target).sub(icbm.position);
      const horizDist = Math.hypot(toTarget.x, toTarget.z);
      const desired = _vecB.copy(toTarget);
      if (horizDist > 52 && icbm.position.y < 105) {
        desired.y += horizDist * 0.62;
      }
      desired.normalize().multiplyScalar(116);
      icbm.velocity.lerp(desired, Math.min(1, dt * 3.4));
      icbm.position.addScaledVector(icbm.velocity, dt);
      icbm.mesh.position.copy(icbm.position);
      icbm.mesh.lookAt(_vecC.copy(icbm.position).add(icbm.velocity));

      icbm.smokeTimer -= dt;
      if (icbm.smokeTimer <= 0) {
        icbm.smokeTimer = 0.028;
        this.fx.spawnSmokePuff(icbm.position, 0xf1f5f9, 1.25, 4.4, 1.2, 0.72, 1.7, 0.9);
      }

      if (icbm.position.distanceTo(icbm.target) <= 6.5 || icbm.position.y <= 1.6 || icbm.life <= 0) {
        const impact = icbm.target.clone();
        this.scene.remove(icbm.mesh);
        this.activeNuclearIcbm = null;
        this.detonateNuclearAt(impact);
      }
    }

    if (this.nukeFlashTimer > 0) {
      this.nukeFlashTimer = Math.max(0, this.nukeFlashTimer - dt);
      const flash = Math.pow(this.nukeFlashTimer / 0.85, 2);
      this.sunLight.intensity = 2.45 + flash * 4.8;
    }

    if (this.weather === 'storm' && this.screenState === 'playing') {
      this.thunderTimer -= dt;
      if (this.thunderTimer <= 0) {
        this.thunderTimer = 6.5 + Math.random() * 6.0;
        this.audio.playThunder();
      }
    }

    if (this.warDeclared) {
      this.embassySmokeTimer -= dt;
      if (this.embassySmokeTimer <= 0) {
        this.embassySmokeTimer = 0.44;
        for (const emb of this.embassies) {
          if (emb.hp < emb.maxHp) {
            const rig = this.batteries.embassies.find((r) => r.id === emb.id);
            if (rig) {
              _vecA.set(
                rig.worldPos.x + (Math.random() - 0.5) * 6,
                7.5,
                rig.worldPos.z + (Math.random() - 0.5) * 4,
              );
              this.fx.spawnSmokePuff(_vecA, 0x3b3f45, 2.5, 8.2, 2.2, 0.58, 2.2, 4.2);
            }
          }
          if (emb.palaceHp < emb.palaceMaxHp) {
            const pRig = this.batteries.palaces.find((r) => r.id === emb.id);
            if (pRig) {
              _vecA.set(
                pRig.worldPos.x + (Math.random() - 0.5) * 8,
                9.0,
                pRig.worldPos.z + (Math.random() - 0.5) * 6,
              );
              this.fx.spawnSmokePuff(_vecA, 0x3b3f45, 2.8, 9.0, 2.4, 0.62, 2.5, 4.5);
            }
          }
        }
      }
    }
  }

  private updateTitleCamera(dt: number): void {
    this.elapsedTime += dt;
    const t = this.elapsedTime * 0.14;
    // Live scenic sweep showing paved Mega-Base plaza, soldiers, convoy/armor, and city skyline
    this.camera.position.set(
      -26 + Math.sin(t) * 26,
      20 + Math.sin(t * 0.7) * 3,
      78 + Math.cos(t * 0.8) * 22,
    );
    this.camera.lookAt(Math.sin(t * 0.4) * 12, 5.5, -65);
    this.fpRig.group.visible = false;
    this.syncSoldierBatchVisuals();
  }

  private updateGameplay(dt: number): void {
    this.elapsedTime += dt;
    this.frameTick = (this.frameTick + 1) % 1000000;
    this.refreshActiveReserveAxisCache();
    this.nukeCooldown = Math.max(0, this.nukeCooldown - dt);
    this.sleeperCooldown = Math.max(0, this.sleeperCooldown - dt);
    this.ewJamTimer = Math.max(0, this.ewJamTimer - dt);
    this.truceTimer = Math.max(0, this.truceTimer - dt);
    this.truceCooldown = Math.max(0, this.truceCooldown - dt);
    this.moraleBoostTimer = Math.max(0, this.moraleBoostTimer - dt);

    for (const op of [
      'joint_strike',
      'reinforce_50',
      'swarm_drones',
      'paratroopers',
      'ew_jam',
      'naval_barrage',
      'artillery_barrage',
      'desert_tunnels',
    ] as SupportOpId[]) {
      if (this.supportCooldowns[op] > 0) {
        this.supportCooldowns[op] = Math.max(0, this.supportCooldowns[op] - dt);
      }
    }

    this.playerTankCannonCd = Math.max(0, this.playerTankCannonCd - dt);
    this.playerTankCoaxCd = Math.max(0, this.playerTankCoaxCd - dt);
    this.smokeScreenCd = Math.max(0, this.smokeScreenCd - dt);

    if (this.firearmCooldown > 0) {
      this.firearmCooldown = Math.max(0, this.firearmCooldown - dt);
    }
    if (this.firearmReloadTimer > 0) {
      this.firearmReloadTimer -= dt;
      if (this.firearmReloadTimer <= 0) {
        this.firearmReloadTimer = 0;
        this.firearmMag[this.activeFirearm] = getFirearmStats(this.activeFirearm, this.upgrades).magSize;
        this.weaponMag.rifle = this.firearmMag[this.activeFirearm];
      }
    }

    for (const w of WEAPON_ORDER) {
      if (this.weaponCooldowns[w] > 0) {
        this.weaponCooldowns[w] = Math.max(0, this.weaponCooldowns[w] - dt);
      }
      if (this.reloadTimers[w] > 0) {
        this.reloadTimers[w] -= dt;
        if (this.reloadTimers[w] <= 0) {
          this.reloadTimers[w] = 0;
          this.weaponMag[w] = getWeaponStats(w, this.upgrades).magSize;
        }
      }
    }

    this.subMissileCd = Math.max(0, this.subMissileCd - dt);

    if (this.combatMode === 'ground') {
      this.updateGroundPlayer(dt);
    } else if (this.combatMode === 'tank') {
      this.updateTankPlayer(dt);
    } else if (this.combatMode === 'convoy') {
      this.updateConvoyPlayer(dt);
    } else if (this.combatMode === 'submarine') {
      this.updateSubmarinePlayer(dt);
    } else if (this.combatMode === 'airliner_flight') {
      this.updateAirlinerFlight(dt);
    } else {
      this.updateAirPlayer(dt);
    }

    this.updateBridgeTraffic(dt);
    if (this.combatMode !== 'submarine') {
      this.updateSubmarinePassive(dt);
    }
    const baseHelis = this.batteries?.extensions?.baseHelicopters;
    if (baseHelis) {
      for (let hi = 0; hi < baseHelis.length; hi++) {
        baseHelis[hi].mainRotor.rotation.y += dt * (11.5 + hi * 1.4);
        baseHelis[hi].tailRotor.rotation.x += dt * 19.0;
      }
    }

    this.updateHqAndIntelSystems(dt);

    if (this.nukeTargetingActive) {
      this.updateNukeGroundAim();
      this.fx.setNukeTargetMarker(true, this.nukeTargetPoint.x, this.nukeTargetPoint.z, this.elapsedTime);
    } else {
      this.fx.setNukeTargetMarker(false, 0, 0);
    }

    const mods = getEnvironmentTacticalModifiers({
      timeOfDay: this.timeOfDay,
      weather: this.weather,
      infra: this.infra,
      ewJamActive: this.ewJamTimer > 0,
    });

    if (this.bombardmentCoverTimer > 0) {
      this.bombardmentCoverTimer = Math.max(0, this.bombardmentCoverTimer - dt);
    }

    // Update persistent fires & delayed secondary blasts (with distance LOD culling)
    for (let i = this.activeFires.length - 1; i >= 0; i--) {
      const f = this.activeFires[i];
      if (f.life < 90000) {
        f.life -= dt;
      }
      f.timer -= dt;
      if (f.timer <= 0) {
        f.timer = 0.24 + Math.random() * 0.14;
        if (f.pos.distanceToSquared(this.camera.position) <= 420 * 420) {
          this.fx.spawnActiveFirePuff(f.pos, f.scale, Math.random() < 0.72);
        }
      }
      if (f.life <= 0) {
        this.activeFires.splice(i, 1);
      }
    }

    for (let i = this.delayedBlasts.length - 1; i >= 0; i--) {
      const db = this.delayedBlasts[i];
      db.delay -= dt;
      if (db.delay <= 0) {
        this.fx.spawnExplosion(db.pos, db.scale, this.camera.position);
        this.fx.spawnBlastCraterAndRubble(db.pos, db.scale);
        this.addActiveFire(db.pos, db.scale, 20);
        this.audio.playExplosion(db.scale);
        this.delayedBlasts.splice(i, 1);
      }
    }

    this.empDisruptionTimer = Math.max(0, this.empDisruptionTimer - dt);
    const warEmbCount = this.embassies.filter((e) => e.atWar).length;
    const warNationCount = this.nations.filter((n) => n.atWar).length;
    if (this.warDeclared && this.truceTimer <= 0) {
      this.warElapsedSec += dt;
      this.retaliationSpawnTimer -= dt;
      if (this.retaliationSpawnTimer <= 0) {
        this.retaliationSpawnTimer = 2.2 * mods.enemyRespawnDelayMult;
        this.spawnRetaliationForce();
      }
      this.legionReplenishTimer -= dt;
      if (this.legionReplenishTimer <= 0) {
        this.legionReplenishTimer = 4.5;
        this.stepStrategicLegionReplenishment();
      }
      this.stepNationTacticalWarfare(dt);
      this.updateForeignNationsAndInsurgency(dt);
    }
    const waveCfg = computeWarWaveConfig(Math.min(4, warEmbCount + warNationCount), this.warElapsedSec);

    if (this.missileAuthorizeTimer > 0) {
      this.missileAuthorizeTimer = Math.max(0, this.missileAuthorizeTimer - dt);
      if (this.missileAuthorizeTimer <= 0) {
        this.playerMissileAuthorized = false;
      }
    }

    this.updateTrainingCenters(dt);
    this.updateEmbassyTurrets(dt);
    this.updateEnemyMlrs(dt, waveCfg);
    this.updateEnemies(dt, mods.radarRangeFactor);
    this.updateGroundSoldiers(dt);
    this.updateSpecialIntelSuvs(dt);
    this.updatePocketDrones(dt);
    this.updateLuxuryPrisonAndIntel(dt);
    this.updateSecurityCordons(dt);
    this.updateCaptureSectors(dt);
    this.updateTanks(dt);
    this.updateAlliedHumveesAndMlrs(dt);
    this.updateNationAirWings(dt);
    this.updateConstructionCrews(dt);
    this.updateSupportEntities(dt);
    this.updateSortieJets(dt);
    this.updateCiws(dt);
    this.updateHqAirDefense(dt);
    this.updateDesertReserveDefenses(dt);
    this.updateAirDefenseBatteries(dt);
    this.updateBallisticTels(dt);
    this.updateProjectiles(dt);
    this.updateSeekerLock(dt);

    if (this.baseHp < MAX_BASE_HP) {
      this.baseHp = Math.min(MAX_BASE_HP, this.baseHp + dt * 0.45);
    }

    if (this.trauma > 0) {
      this.trauma = Math.max(0, this.trauma - dt * 1.45);
    }
  }

  private updateHqAndIntelSystems(dt: number): void {
    // 1. Animate Swinging Doors (Front Double Armored Doors + Inner Security Door)
    const frontOpen =
      this.combatMode === 'ground' &&
      Math.hypot(this.playerPos.x, this.playerPos.z - 11.5) < 5.6;
    const innerOpen =
      this.combatMode === 'ground' &&
      Math.hypot(this.playerPos.x, this.playerPos.z - 26.0) < 4.6;

    const targetFront = frontOpen ? 1.38 : 0;
    const targetInner = innerOpen ? 1.4 : 0;
    if ((this.hqDoorAngleFront < 0.08 && frontOpen) || (this.hqDoorAngleInner < 0.08 && innerOpen)) {
      this.audio.playDoorSwing();
    }
    this.hqDoorAngleFront = THREE.MathUtils.lerp(this.hqDoorAngleFront, targetFront, Math.min(1, dt * 6.5));
    this.hqDoorAngleInner = THREE.MathUtils.lerp(this.hqDoorAngleInner, targetInner, Math.min(1, dt * 6.5));
    this.batteries.hqDoors.frontL.rotation.y = -this.hqDoorAngleFront;
    this.batteries.hqDoors.frontR.rotation.y = this.hqDoorAngleFront;
    this.batteries.hqDoors.innerHq.rotation.y = -this.hqDoorAngleInner;

    // 1b. Animate Iraq Ministry of Defense Double Armored Doors & City Diplomatic Embassy/Palace Doors
    const modDoorOpen =
      this.combatMode === 'ground' &&
      Math.hypot(this.playerPos.x - OUR_MINISTRY_OF_DEFENSE.cx, this.playerPos.z - OUR_MINISTRY_OF_DEFENSE.doorZ) < 6.4;
    if (this.iraqMinistryDoorAngle < 0.08 && modDoorOpen) {
      this.audio.playDoorSwing();
    }
    this.iraqMinistryDoorAngle = THREE.MathUtils.lerp(this.iraqMinistryDoorAngle, modDoorOpen ? 1.38 : 0, Math.min(1, dt * 6.5));
    this.batteries.iraqMinistryDoors.left.rotation.y = -this.iraqMinistryDoorAngle;
    this.batteries.iraqMinistryDoors.right.rotation.y = this.iraqMinistryDoorAngle;

    for (const cd of this.batteries.cityDoors) {
      const cdOpen =
        this.combatMode === 'ground' &&
        Math.hypot(this.playerPos.x - cd.cx, this.playerPos.z - cd.doorZ) < 5.8;
      if (cd.openAngle < 0.08 && cdOpen) {
        this.audio.playDoorSwing();
      }
      cd.openAngle = THREE.MathUtils.lerp(cd.openAngle, cdOpen ? 1.35 : 0, Math.min(1, dt * 6.5));
      cd.left.rotation.y = -cd.openAngle;
      cd.right.rotation.y = cd.openAngle;
    }

    // 1c. Animate Parade Plaza Perimeter Double Gates (auto-open on approach by player, vehicles, or moving troops)
    const activePlayerX =
      this.combatMode === 'tank'
        ? this.playerTankPos.x
        : this.combatMode === 'convoy'
        ? this.convoyPos.x
        : this.playerPos.x;
    const activePlayerZ =
      this.combatMode === 'tank'
        ? this.playerTankPos.z
        : this.combatMode === 'convoy'
        ? this.convoyPos.z
        : this.playerPos.z;
    for (const gate of this.batteries.extensions.paradeGates) {
      let shouldOpen =
        this.combatMode !== 'air' &&
        this.combatMode !== 'landing' &&
        isPointNearParadeGate(activePlayerX, activePlayerZ, gate, 15);
      if (!shouldOpen) {
        for (const t of this.tanks) {
          if (t.alive && t.faction === 'ally' && isPointNearParadeGate(t.position.x, t.position.z, gate, 15)) {
            shouldOpen = true;
            break;
          }
        }
      }
      if (!shouldOpen) {
        for (const h of this.humvees) {
          if (h.alive && isPointNearParadeGate(h.position.x, h.position.z, gate, 15)) {
            shouldOpen = true;
            break;
          }
        }
      }
      if (!shouldOpen) {
        for (const s of this.groundUnits) {
          if (
            s.alive &&
            !s.dying &&
            s.faction === 'ally' &&
            (!s.isReserve || s.reserveDeployed) &&
            isPointNearParadeGate(s.position.x, s.position.z, gate, 13)
          ) {
            shouldOpen = true;
            break;
          }
        }
      }
      if (gate.openProgress < 0.06 && shouldOpen) {
        this.audio.playDoorSwing();
      }
      gate.openProgress = THREE.MathUtils.lerp(gate.openProgress, shouldOpen ? 1 : 0, Math.min(1, dt * 5.5));
      gate.leftPivot.rotation.y = gate.openProgress * 1.48;
      gate.rightPivot.rotation.y = -gate.openProgress * 1.48;
    }

    // 1d. Animate Mega-Base North Double Armored Gate (auto-opens for commander, tanks, Humvees & marching troops)
    const mg = this.batteries.extensions.megaBaseGate;
    let openMegaGate =
      this.combatMode !== 'air' &&
      this.combatMode !== 'landing' &&
      isPointNearMegaBaseGate(activePlayerX, activePlayerZ, MEGA_BASE_GATE_SPEC.openRadius);
    if (!openMegaGate) {
      for (const t of this.tanks) {
        if (t.alive && t.faction === 'ally' && isPointNearMegaBaseGate(t.position.x, t.position.z)) {
          openMegaGate = true;
          break;
        }
      }
    }
    if (!openMegaGate) {
      for (const h of this.humvees) {
        if (h.alive && isPointNearMegaBaseGate(h.position.x, h.position.z)) {
          openMegaGate = true;
          break;
        }
      }
    }
    if (!openMegaGate) {
      for (const s of this.groundUnits) {
        if (
          s.alive &&
          !s.dying &&
          s.faction === 'ally' &&
          (!s.isReserve || s.reserveDeployed) &&
          isPointNearMegaBaseGate(s.position.x, s.position.z)
        ) {
          openMegaGate = true;
          break;
        }
      }
    }
    if (mg.openProgress < 0.06 && openMegaGate) {
      this.audio.playDoorSwing();
    }
    mg.openProgress = THREE.MathUtils.lerp(mg.openProgress, openMegaGate ? 1 : 0, Math.min(1, dt * 5.5));
    mg.leftPivot.rotation.y = mg.openProgress * 1.48;
    mg.rightPivot.rotation.y = -mg.openProgress * 1.48;

    // 1e. Animate Secret Underground Bunker Tunnel Hydraulic Blast Doors + Retractable Armored Roof Leaves
    const tc = this.batteries.extensions.tunnelComplex;
    const tun = SECRET_UNDERGROUND_TUNNEL;
    let openSouthTunnel =
      this.combatMode === 'ground' &&
      isNearTunnelBlastDoor(activePlayerX, activePlayerZ) === 'south_base';
    let openNorthTunnel =
      this.combatMode === 'ground' &&
      isNearTunnelBlastDoor(activePlayerX, activePlayerZ) === 'north_exit';
    for (const s of this.groundUnits) {
      if (!s.alive || s.dying || !s.isTunnelReserve || !s.reserveDeployed) continue;
      if (Math.hypot(s.position.x - tun.centerX, s.position.z - tun.southDoorZ) <= 18) openSouthTunnel = true;
      if (Math.hypot(s.position.x - tun.centerX, s.position.z - tun.northDoorZ) <= 22) openNorthTunnel = true;
    }
    if ((tc.openProgressSouth < 0.06 && openSouthTunnel) || (tc.openProgressNorth < 0.06 && openNorthTunnel)) {
      this.audio.playTunnelDoorHydraulic();
    }
    tc.openProgressSouth = THREE.MathUtils.lerp(tc.openProgressSouth, openSouthTunnel ? 1 : 0, Math.min(1, dt * 4.5));
    tc.openProgressNorth = THREE.MathUtils.lerp(tc.openProgressNorth, openNorthTunnel ? 1 : 0, Math.min(1, dt * 4.5));
    tc.southDoorL.rotation.y = tc.openProgressSouth * 1.45;
    tc.southDoorR.rotation.y = -tc.openProgressSouth * 1.45;
    tc.northDoorL.rotation.y = tc.openProgressNorth * 1.45;
    tc.northDoorR.rotation.y = -tc.openProgressNorth * 1.45;

    tc.roofOpenProgress = THREE.MathUtils.lerp(
      tc.roofOpenProgress,
      this.tunnelRoofOpen ? 1 : 0,
      Math.min(1, dt * 3.2),
    );
    const hallW = tun.maxX - tun.minX;
    const leafHalf = hallW * 0.25 + 0.2;
    tc.roofLeft.position.x = tun.centerX - leafHalf - tc.roofOpenProgress * 19.6;
    tc.roofRight.position.x = tun.centerX + leafHalf + tc.roofOpenProgress * 19.6;
    tc.roofLeft.position.y = -0.06 + tc.roofOpenProgress * 0.52;
    tc.roofRight.position.y = -0.06 + tc.roofOpenProgress * 0.52;
    for (let si = 0; si < tc.siloReloadTimers.length; si++) {
      if (tc.siloReloadTimers[si] > 0) {
        tc.siloReloadTimers[si] = Math.max(0, tc.siloReloadTimers[si] - dt);
        if (tc.siloReloadTimers[si] <= 0 && tc.siloMissiles[si]) {
          tc.siloMissiles[si].visible = true;
        }
      }
    }

    // 2. Interior Light Flicker after real bombardment shock
    if (this.hqLightFlickerTimer > 0) {
      this.hqLightFlickerTimer = Math.max(0, this.hqLightFlickerTimer - dt);
      const flick = Math.sin(this.elapsedTime * 42) > 0.2 ? 1.15 : 0.25;
      this.batteries.hqLight.intensity = 3.8 * flick;
      this.batteries.intelLight.intensity = 4.4 * flick;
    } else {
      this.batteries.hqLight.intensity = 3.8;
      this.batteries.intelLight.intensity = 4.4;
    }

    // 3. Spin Secret Site Dishes & Auto-reveal on close flyby/ground recon or Intel Room inspection
    for (const sr of this.batteries.secretSites) {
      sr.dishRotator.rotation.y += dt * 0.9;
      const st = this.secretSites.find((s) => s.id === sr.id);
      if (st && !st.revealed && !st.destroyed) {
        const scoutPos = this.combatMode === 'air' ? this.jetPos : this.playerPos;
        if (Math.hypot(scoutPos.x - st.position[0], scoutPos.z - st.position[2]) < 95) {
          st.revealed = true;
          sr.beaconMesh.visible = true;
          this.audio.playIntelIntercept();
        }
      }
    }

    // 4. Live Eavesdropping Intercepts (الاستماع)
    if (this.listeningActive) {
      this.listenPingTimer -= dt;
      if (this.listenPingTimer <= 0) {
        this.listenPingTimer = 3.2;
        this.audio.playIntelIntercept();
        const hiddenSite = this.secretSites.find((s) => !s.revealed && !s.destroyed);
        if (hiddenSite) {
          hiddenSite.revealed = true;
          const rig = this.batteries.secretSites.find((r) => r.id === hiddenSite.id);
          if (rig) rig.beaconMesh.visible = true;
        }
      }
    }

    // 5. Refresh Live 3D Situation Map Texture inside Intelligence Room & HQ Desk (~3x/s)
    this.intelMapTimer -= dt;
    if (this.intelMapTimer <= 0) {
      this.intelMapTimer = 0.34;
      const ctx = this.batteries.intelLiveMapCtx;
      ctx.fillStyle = '#06131f';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.lineWidth = 1;
      for (let g = 0; g <= 512; g += 32) {
        ctx.beginPath();
        ctx.moveTo(g, 0);
        ctx.lineTo(g, 512);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, g);
        ctx.lineTo(512, g);
        ctx.stroke();
      }
      const toMapX = (wx: number) => THREE.MathUtils.clamp(((wx + 420) / 620) * 512, 6, 506);
      const toMapY = (wz: number) => THREE.MathUtils.clamp(((wz + 420) / 520) * 512, 6, 506);

      // Training Base outline
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.6)';
      ctx.strokeRect(
        toMapX(FORTIFIED_TRAINING_BASE.minX),
        toMapY(FORTIFIED_TRAINING_BASE.minZ),
        toMapX(FORTIFIED_TRAINING_BASE.maxX) - toMapX(FORTIFIED_TRAINING_BASE.minX),
        toMapY(FORTIFIED_TRAINING_BASE.maxZ) - toMapY(FORTIFIED_TRAINING_BASE.minZ),
      );
      // Our HQ & Intel Complex
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(toMapX(0) - 5, toMapY(24) - 5, 10, 10);

      // Foreign Embassies
      for (const spec of EMBASSY_SPECS) {
        const st = this.embassies.find((e) => e.id === spec.id);
        ctx.fillStyle = st?.atWar ? '#ef4444' : '#60a5fa';
        ctx.fillRect(toMapX(spec.position[0]) - 4, toMapY(spec.position[2]) - 4, 8, 8);
      }

      // Secret Enemy Sites
      for (const s of this.secretSites) {
        if (s.destroyed) continue;
        const sx = toMapX(s.position[0]);
        const sy = toMapY(s.position[2]);
        if (s.revealed) {
          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          ctx.moveTo(sx, sy - 7);
          ctx.lineTo(sx + 7, sy);
          ctx.lineTo(sx, sy + 7);
          ctx.lineTo(sx - 7, sy);
          ctx.closePath();
          ctx.fill();
        } else if (this.listeningActive) {
          ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
          ctx.beginPath();
          ctx.arc(sx, sy, 8, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Hostile Aircraft & Tanks
      ctx.fillStyle = '#fb923c';
      for (const e of this.enemies) {
        if (e.crashing) continue;
        ctx.beginPath();
        ctx.arc(toMapX(e.position.x), toMapY(e.position.z), 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#f87171';
      for (const t of this.tanks) {
        if (t.faction === 'enemy' && t.alive) {
          ctx.fillRect(toMapX(t.position.x) - 2.5, toMapY(t.position.z) - 2.5, 5, 5);
        }
      }
      this.batteries.intelLiveMapTex.needsUpdate = true;
    }
  }

  private updateHqAirDefense(dt: number): void {
    const fireAuthorized = shouldPlayerAuthorizedMissileFire({
      playerMissileCommanded:
        this.playerMissileAuthorized &&
        (this.missileAuthMode === 'all' || this.missileAuthMode === 'air_defense'),
      truceActive: this.truceTimer > 0,
      reserveTroopsOnlySummoned: !this.playerMissileAuthorized,
    });
    if (!fireAuthorized || this.ewJamTimer > 0) return;

    this.hqSamTimer -= dt;
    if (this.hqSamTimer > 0) return;

    const threateningAir = this.enemies.find(
      (e) => !e.crashing && (e.position.z > -85 || Math.hypot(e.position.x, e.position.z - 24) < 200),
    );
    const threateningMissile = !threateningAir
      ? this.projectiles.find(
          (p) => p.active && p.fromEnemy && p.isMissile && p.position.y >= 10 && p.position.z > -110,
        )
      : null;

    if (!threateningAir && !threateningMissile) return;
    const muzzles = this.batteries.hqSamMuzzles;
    if (muzzles.length === 0) return;

    this.hqSamTimer = this.moraleBoostTimer > 0 ? 1.45 : 2.35;
    const muzzle = muzzles[this.hqSamCycle % muzzles.length];
    this.hqSamCycle++;

    const p = this.acquireProjectile(true, false, false);
    if (!p) return;

    muzzle.getWorldPosition(this._tmpOrigin);
    this._tmpBackDir.set(0, -0.75, 0.45);
    p.active = true;
    p.fromEnemy = false;
    p.isMissile = true;
    p.isAirDefenseSam = true;
    p.samClimbTimer = 0.44;
    p.position.copy(this._tmpOrigin);
    p.velocity.set(0, 62, 0);
    p.targetSpeed = 165;
    p.damage = 140;
    p.blastRadius = 11;
    p.homing = true;
    p.coldTimer = 0;
    p.turnRate = 8.5;
    p.targetEnemyId = threateningAir ? threateningAir.id : null;
    p.targetWorldPos = null;
    p.life = 5.5;
    p.smokeTimer = 0;
    p.mesh.position.copy(this._tmpOrigin);
    p.mesh.lookAt(_vecC.copy(this._tmpOrigin).add(p.velocity));
    p.mesh.visible = true;
    this.fx.spawnOrganizedLaunchPlume(this._tmpOrigin, this._tmpBackDir, true, false);
    this.audio.playMissileLaunch('cold_sam');
  }

  private updateDesertReserveDefenses(dt: number): void {
    const turrets = this.batteries.extensions.desertReserveSamTurrets;
    if (turrets.length === 0) return;

    // Smooth launcher recoil recovery & rail missile reload every frame
    for (const turret of turrets) {
      if ((turret.recoilAmount ?? 0) > 0) {
        turret.recoilAmount = Math.max(0, (turret.recoilAmount ?? 0) - dt * 2.4);
        if (turret.recoilGroup) turret.recoilGroup.position.z = turret.recoilAmount * 0.42;
        if (turret.chassisGroup) turret.chassisGroup.rotation.x = -turret.recoilAmount * 0.04;
      }
      if (turret.reloadTimers && turret.railMissiles) {
        for (let rIdx = 0; rIdx < turret.reloadTimers.length; rIdx++) {
          if (turret.reloadTimers[rIdx] > 0) {
            turret.reloadTimers[rIdx] = Math.max(0, turret.reloadTimers[rIdx] - dt);
            if (turret.reloadTimers[rIdx] <= 0 && turret.railMissiles[rIdx]) {
              turret.railMissiles[rIdx].visible = true;
            }
          }
        }
      }
    }

    const fireAuthorized = shouldPlayerAuthorizedMissileFire({
      playerMissileCommanded:
        this.playerMissileAuthorized &&
        (this.missileAuthMode === 'all' || this.missileAuthMode === 'air_defense'),
      truceActive: this.truceTimer > 0,
      reserveTroopsOnlySummoned: !this.playerMissileAuthorized,
    });
    if (this.ewJamTimer > 0) return;

    const adCmdTarget = this.queryCommanderTarget(DESERT_RESERVE_SAM_POSITIONS[0]?.[0] ?? -205, DESERT_RESERVE_SAM_POSITIONS[0]?.[2] ?? 590, 'air_defense');
    const groundCmdTarget = !adCmdTarget
      ? this.queryCommanderTarget(DESERT_RESERVE_SAM_POSITIONS[0]?.[0] ?? -205, DESERT_RESERVE_SAM_POSITIONS[0]?.[2] ?? 590, 'ground_strike')
      : null;
    const fallbackBattle = fireAuthorized && !adCmdTarget && !groundCmdTarget
      ? this.resolveActiveReserveAxis()
      : null;
    const activeCmd = adCmdTarget ?? groundCmdTarget;
    if (!activeCmd && !fallbackBattle) return;

    const aimTarget = activeCmd
      ? _vecC.set(activeCmd.x, activeCmd.y, activeCmd.z)
      : _vecC.set(fallbackBattle!.x, 12, fallbackBattle!.z);
    const isAirAim = activeCmd ? (activeCmd.kind === 'air' || activeCmd.kind === 'incoming_missile') : false;

    // Track active axis cleanly with rotating radar/launcher azimuth
    for (const turret of turrets) {
      const dx = aimTarget.x - turret.position.x;
      const dz = aimTarget.z - turret.position.z;
      turret.yawGroup.rotation.y = Math.atan2(-dx, -dz);
    }

    // Strict fire discipline: summoning soldiers NEVER triggers missile launch without player fire order
    if (!fireAuthorized) return;

    this.reserveSamTimer -= dt;
    if (this.reserveSamTimer > 0) return;
    this.reserveSamTimer = 1.65;

    const turret = turrets[this.reserveSamCycle % turrets.length];
    const muzIdx = this.reserveSamCycle % turret.muzzles.length;
    const muz = turret.muzzles[muzIdx];
    this.reserveSamCycle++;
    const p = this.acquireProjectile(true, false, false);
    if (!p || !muz) return;

    muz.getWorldPosition(this._tmpOrigin);
    this._tmpBackDir.set(
      this._tmpOrigin.x - aimTarget.x,
      -8,
      this._tmpOrigin.z - aimTarget.z,
    );
    p.active = true;
    p.fromEnemy = false;
    p.isMissile = true;
    p.position.copy(this._tmpOrigin);

    if (isAirAim) {
      const airId = activeCmd?.kind === 'air' ? (activeCmd.entityId ?? null) : null;
      if (countInFlightInterceptorsForThreat(this.projectiles, airId) >= 2) {
        return;
      }
      p.isAirDefenseSam = true;
      p.samClimbTimer = 0.42;
      p.velocity.set(0, 68, 0);
      p.targetSpeed = 175;
      p.damage = 165;
      p.blastRadius = 12;
      p.homing = true;
      p.coldTimer = 0;
      p.turnRate = 8.8;
      p.targetEnemyId = airId;
      p.targetWorldPos = null;
      p.life = 6.5;
    } else {
      p.isAirDefenseSam = false;
      p.samClimbTimer = 0;
      p.velocity.set(
        (aimTarget.x - this._tmpOrigin.x) * 0.25,
        66,
        (aimTarget.z - this._tmpOrigin.z) * 0.25,
      );
      p.targetSpeed = 178;
      p.damage = 220;
      p.blastRadius = 14;
      p.homing = true;
      p.coldTimer = 0;
      p.turnRate = 6.2;
      p.targetEnemyId = null;
      p.targetWorldPos = aimTarget.clone();
      p.life = 8.5;
    }

    p.smokeTimer = 0;
    p.mesh.position.copy(this._tmpOrigin);
    p.mesh.scale.setScalar(1.65);
    p.mesh.lookAt(_vecC.copy(this._tmpOrigin).add(p.velocity));
    p.mesh.visible = true;
    if (turret.railMissiles?.[muzIdx] && turret.reloadTimers) {
      turret.railMissiles[muzIdx].visible = false;
      turret.reloadTimers[muzIdx] = 9.0;
    }
    turret.recoilAmount = 1.0;
    this.fx.spawnOrganizedLaunchPlume(this._tmpOrigin, this._tmpBackDir, true, true);
    this.audio.playMissileLaunch('cold_sam');
  }

  private updateAirDefenseBatteries(dt: number): void {
    const batteries = this.batteries.extensions.airDefenseBatteries;
    if (batteries.length === 0) return;

    const depotIntact = !this.infra.some((inf) => inf.id === 'fuel_depot' && inf.destroyed);
    const supplyRouteIntact = !this.infra.some((inf) => inf.id === 'coastal_bridge' && inf.destroyed);

    // 1. Update gradual cardinal movement, stabilizers, and 3-expert crane resupply per battery
    const assignmentInputs: Array<{
      id: string;
      isMlrs: boolean;
      deployed: boolean;
      stabilizerProgress: number;
      ammoLoaded: number;
      reloadActive: boolean;
      x: number;
      z: number;
    }> = [];

    for (let i = 0; i < batteries.length; i++) {
      const ad = batteries[i];
      if (!this.airDefenseStates[ad.id]) {
        const maxAmmo = Math.max(2, ad.muzzles.length);
        this.airDefenseStates[ad.id] = {
          startDelay: 0,
          waypoints: [],
          waypointIdx: 0,
          destPos: ad.worldPos.clone(),
          targetYaw: ad.group.rotation.y,
          moving: false,
          deployed: true,
          stabilizerProgress: 1,
          ammoLoaded: maxAmmo,
          maxAmmo,
          reloadActive: false,
          reloadProgress: 0,
        };
      }
      const st = this.airDefenseStates[ad.id];

      if (ad.recoilOffset > 0 || ad.chassisPitchRecoil > 0) {
        ad.recoilOffset = Math.max(0, ad.recoilOffset - dt * 2.8);
        ad.chassisPitchRecoil = Math.max(0, ad.chassisPitchRecoil - dt * 2.5);
        ad.recoilGroup.position.z = ad.recoilOffset;
        ad.chassisGroup.rotation.x = -ad.chassisPitchRecoil;
      }
      if (ad.cooldown > 0) ad.cooldown = Math.max(0, ad.cooldown - dt);

      if (!st.deployed) {
        if (st.startDelay > 0) {
          st.startDelay = Math.max(0, st.startDelay - dt);
        } else {
          // Retract hydraulic stabilizer outriggers completely before rolling out
          if (st.stabilizerProgress > 0.12 && !st.moving) {
            st.stabilizerProgress = Math.max(0, st.stabilizerProgress - dt * 1.45);
          } else {
            st.moving = true;
            st.stabilizerProgress = Math.max(0, st.stabilizerProgress - dt * 2.0);
            const activeTarget =
              st.waypointIdx < st.waypoints.length
                ? st.waypoints[st.waypointIdx]
                : { x: st.destPos.x, z: st.destPos.z };
            const distToTarget = Math.hypot(activeTarget.x - ad.worldPos.x, activeTarget.z - ad.worldPos.z);
            if (distToTarget <= 4.6) {
              if (st.waypointIdx < st.waypoints.length) {
                st.waypointIdx++;
              } else {
                ad.worldPos.set(st.destPos.x, 0.04, st.destPos.z);
                ad.group.position.copy(ad.worldPos);
                st.moving = false;
                st.deployed = true;
              }
            } else {
              const step = computeObstacleAwareStep({
                x: ad.worldPos.x,
                z: ad.worldPos.z,
                destX: activeTarget.x,
                destZ: activeTarget.z,
                speed: 16.5,
                dt,
                radius: 4.0,
                obstacles: this.effectiveWorldObstacles,
              });
              ad.worldPos.set(step.x, 0.04, step.z);
              ad.group.position.copy(ad.worldPos);
              if (step.moved && (Math.abs(step.dirX) > 0.01 || Math.abs(step.dirZ) > 0.01)) {
                const moveYaw = Math.atan2(-step.dirX, -step.dirZ);
                let yawDiff = moveYaw - ad.group.rotation.y;
                while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
                while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
                ad.group.rotation.y += THREE.MathUtils.clamp(yawDiff, -dt * 3.0, dt * 3.0);
              }
            }
          }
        }
      } else {
        // Halted in sector: align vehicle yaw and extend/lock stabilizer outriggers onto ground
        let yawDiff = st.targetYaw - ad.group.rotation.y;
        while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
        while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
        ad.group.rotation.y += THREE.MathUtils.clamp(yawDiff, -dt * 2.4, dt * 2.4);
        st.stabilizerProgress = Math.min(1, st.stabilizerProgress + dt * 1.35);
      }

      // Finite magazine logistics reload via dedicated ammo truck + crane + 3 technical experts
      const prevReloading = st.reloadActive;
      const nextLog = stepBatteryLogisticsReload(
        {
          ammoLoaded: st.ammoLoaded,
          maxAmmo: st.maxAmmo,
          reloadActive: st.reloadActive,
          reloadProgress: st.reloadProgress,
        },
        st.moving ? 0 : dt,
        depotIntact,
        supplyRouteIntact,
        6.5,
      );
      st.ammoLoaded = nextLog.ammoLoaded;
      st.reloadActive = nextLog.reloadActive;
      st.reloadProgress = nextLog.reloadProgress;
      if (prevReloading && !st.reloadActive) {
        for (let rIdx = 0; rIdx < ad.railMissiles.length; rIdx++) {
          if (ad.railMissiles[rIdx]) ad.railMissiles[rIdx].visible = true;
        }
      }

      // Animate crane boom & 3 technical engineers during on-site munitions reload
      if (ad.reloadCrane) {
        ad.reloadCrane.rotation.y =
          st.reloadActive && !st.moving && depotIntact && supplyRouteIntact
            ? Math.sin(this.elapsedTime * 1.8 + i) * 0.48
            : 0;
      }
      for (let ei = 0; ei < ad.technicalExperts.length; ei++) {
        const exp = ad.technicalExperts[ei];
        const working = st.reloadActive && !st.moving && depotIntact && supplyRouteIntact;
        const swing = working ? Math.sin(this.elapsedTime * 5.2 + ei * 1.3) * 0.55 : 0;
        exp.rightArm.rotation.x = working ? -0.65 + swing : 0;
        exp.leftArm.rotation.x = working ? -0.55 - swing : 0;
      }

      this.applyAirDefenseRigPose(ad, st);
      assignmentInputs.push({
        id: ad.id,
        isMlrs: ad.kind === 'tracked_mlrs_heavy',
        deployed: st.deployed,
        stabilizerProgress: st.stabilizerProgress,
        ammoLoaded: st.ammoLoaded,
        reloadActive: st.reloadActive,
        x: ad.worldPos.x,
        z: ad.worldPos.z,
      });
    }

    // 2. Build distinct threat list & assign at most 1 battery per target (anti-waste coordination)
    const threats: Array<{
      id: string;
      kind: 'air' | 'ground';
      x: number;
      y: number;
      z: number;
      priority: number;
      entityId?: number;
    }> = [];
    for (const e of this.enemies) {
      if (e.crashing) continue;
      threats.push({
        id: `air_${e.id}`,
        kind: 'air',
        x: e.position.x,
        y: e.position.y,
        z: e.position.z,
        priority: e.type === 'bomber' || e.type === 'fighter' ? 9 : 7,
        entityId: e.id,
      });
    }
    for (let pi = 0; pi < this.projectiles.length; pi++) {
      const pr = this.projectiles[pi];
      if (!pr.active || !pr.fromEnemy || !pr.isMissile || pr.position.y < 12) continue;
      threats.push({
        id: `msl_${pi}`,
        kind: 'air',
        x: pr.position.x,
        y: pr.position.y,
        z: pr.position.z,
        priority: 10,
      });
    }
    for (const tk of this.tanks) {
      if (tk.faction === 'enemy' && tk.alive) {
        threats.push({
          id: `tank_${tk.id}`,
          kind: 'ground',
          x: tk.position.x,
          y: tk.position.y + 1.2,
          z: tk.position.z,
          priority: 6,
        });
      }
    }
    for (const ml of this.enemyMlrsUnits) {
      if (ml.alive) {
        threats.push({
          id: `em_${ml.id}`,
          kind: 'ground',
          x: ml.position.x,
          y: ml.position.y + 1.2,
          z: ml.position.z,
          priority: 7,
        });
      }
    }
    if (this.designatedStrikeTarget) {
      threats.push({
        id: 'designated_strike',
        kind: 'ground',
        x: this.designatedStrikeTarget.x,
        y: 2.0,
        z: this.designatedStrikeTarget.z,
        priority: 8,
      });
    }

    const roleAssignments = assignAirDefenseBatteryRoles({
      batteries: assignmentInputs,
      threats,
    });

    // 3. Orient turrets & fire ONLY when stabilized, deployed, authorized, and assigned a threat
    for (let i = 0; i < batteries.length; i++) {
      const ad = batteries[i];
      const st = this.airDefenseStates[ad.id];
      const isMlrs = ad.kind === 'tracked_mlrs_heavy';
      const fireAuthorized = shouldPlayerAuthorizedMissileFire({
        playerMissileCommanded:
          this.playerMissileAuthorized &&
          (this.missileAuthMode === 'all' ||
            (isMlrs ? this.missileAuthMode === 'ballistic' : this.missileAuthMode === 'air_defense')),
        truceActive: this.truceTimer > 0,
        reserveTroopsOnlySummoned: !this.playerMissileAuthorized,
      });

      const assignedId = roleAssignments[ad.id];
      const assignedThreat = assignedId ? threats.find((t) => t.id === assignedId) ?? null : null;
      const cmdTarget =
        assignedThreat ??
        (fireAuthorized
          ? this.queryCommanderTarget(
              ad.worldPos.x,
              ad.worldPos.z,
              isMlrs ? 'ground_strike' : 'air_defense',
            )
          : null);

      if (cmdTarget) {
        this._tmpAim.set(cmdTarget.x, cmdTarget.y, cmdTarget.z);
        const dx = this._tmpAim.x - ad.worldPos.x;
        const dz = this._tmpAim.z - ad.worldPos.z;
        const targetYaw = Math.atan2(-dx, -dz) - ad.group.rotation.y;
        let diff = targetYaw - ad.yawGroup.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        ad.yawGroup.rotation.y += THREE.MathUtils.clamp(diff, -dt * 1.9, dt * 1.9);

        const horizDist = Math.max(10, Math.hypot(dx, dz));
        const desiredElev = isMlrs
          ? ad.baseElevation + 0.14
          : THREE.MathUtils.clamp(
              Math.atan2(Math.max(12, this._tmpAim.y - ad.worldPos.y), horizDist) + 0.25,
              ad.baseElevation,
              1.12,
            );
        ad.pitchGroup.rotation.x = THREE.MathUtils.lerp(ad.pitchGroup.rotation.x, desiredElev, dt * 3.5);
      } else {
        ad.yawGroup.rotation.y = THREE.MathUtils.lerp(ad.yawGroup.rotation.y, 0, dt * 1.4);
        ad.pitchGroup.rotation.x = THREE.MathUtils.lerp(ad.pitchGroup.rotation.x, ad.baseElevation, dt * 2.0);
      }

      const inFlight =
        assignedThreat && assignedThreat.kind === 'air'
          ? countInFlightInterceptorsForThreat(this.projectiles, assignedThreat.entityId ?? null)
          : 0;
      if (
        !fireAuthorized ||
        this.ewJamTimer > 0 ||
        ad.cooldown > 0 ||
        !assignedThreat ||
        !shouldBatteryLaunchInterceptor({
          deployed: st.deployed,
          moving: st.moving,
          stabilizerProgress: st.stabilizerProgress,
          ammoLoaded: st.ammoLoaded,
          reloadActive: st.reloadActive,
          inFlightOnThreat: inFlight,
          maxPerThreat: 2,
        })
      ) {
        continue;
      }
      if (ad.muzzles.length === 0) continue;

      const ammoRes = consumeLauncherAmmo(st.ammoLoaded, isMlrs ? 2 : 1);
      st.ammoLoaded = ammoRes.remaining;
      if (ammoRes.needsResupply) {
        st.reloadActive = true;
        st.reloadProgress = 0;
      }
      if (ammoRes.firedCount <= 0) continue;

      ad.cooldown = isMlrs ? 2.8 : 2.1;
      let fired = 0;

      for (let r = 0; r < ammoRes.firedCount; r++) {
        const p = this.acquireProjectile(true, false, false);
        if (!p) break;
        const muzIdx = (st.maxAmmo - st.ammoLoaded - 1 + r + ad.muzzles.length) % ad.muzzles.length;
        const muz = ad.muzzles[muzIdx];
        muz.getWorldPosition(this._tmpOrigin);
        this._tmpBackDir.set(
          this._tmpOrigin.x - this._tmpAim.x,
          -6.5,
          this._tmpOrigin.z - this._tmpAim.z,
        );

        p.active = true;
        p.fromEnemy = false;
        p.isMissile = true;
        p.position.copy(this._tmpOrigin);

        if (!isMlrs && assignedThreat.kind === 'air') {
          p.isAirDefenseSam = true;
          p.samClimbTimer = 0.42;
          p.velocity.set(0, 68, 0);
          p.targetSpeed = 182;
          p.damage = 175;
          p.blastRadius = 12;
          p.homing = true;
          p.coldTimer = 0;
          p.turnRate = 9.0;
          p.targetEnemyId = assignedThreat.entityId ?? null;
          p.targetWorldPos = null;
          p.life = 6.5;
        } else {
          p.isAirDefenseSam = false;
          p.samClimbTimer = 0;
          const scatterX = (Math.random() - 0.5) * 14;
          const scatterZ = (Math.random() - 0.5) * 14;
          p.velocity.set(
            (this._tmpAim.x + scatterX - this._tmpOrigin.x) * 0.28,
            64 + r * 5,
            (this._tmpAim.z + scatterZ - this._tmpOrigin.z) * 0.28,
          );
          p.targetSpeed = 178;
          p.damage = 215;
          p.blastRadius = 14;
          p.homing = true;
          p.coldTimer = 0;
          p.turnRate = 5.8;
          p.targetEnemyId = null;
          p.targetWorldPos = new THREE.Vector3(this._tmpAim.x + scatterX, 1.5, this._tmpAim.z + scatterZ);
          p.life = 8.5;
        }

        p.smokeTimer = 0;
        p.mesh.position.copy(this._tmpOrigin);
        p.mesh.scale.setScalar(isMlrs ? 1.55 : 1.75);
        p.mesh.lookAt(_vecC.copy(this._tmpOrigin).add(p.velocity));
        p.mesh.visible = true;
        if (ad.railMissiles[muzIdx]) {
          ad.railMissiles[muzIdx].visible = false;
        }
        this.fx.spawnOrganizedLaunchPlume(this._tmpOrigin, this._tmpBackDir, true, true);
        fired++;
      }

      if (fired > 0) {
        ad.recoilOffset = isMlrs ? 0.45 : 0.34;
        ad.chassisPitchRecoil = isMlrs ? 0.05 : 0.032;
        if (isMlrs) {
          this.audio.playMlrsSalvoLaunch(fired);
        } else {
          this.audio.playMissileLaunch('cold_sam');
        }
      }
    }
  }

  private updateBallisticTels(dt: number): void {
    const tels = this.batteries.extensions.ballisticTels;
    if (tels.length === 0) return;

    const candidateTargets = this.collectCommanderCandidateTargets();
    const assignments = assignCommanderArsenalTasks({
      unitCount: tels.length,
      standoffRange: 0,
      originX: -205,
      originZ: 600,
      candidateTargets,
    });

    const canBallistic =
      shouldPlayerAuthorizedMissileFire({
        playerMissileCommanded:
          this.playerMissileAuthorized &&
          (this.missileAuthMode === 'all' || this.missileAuthMode === 'ballistic'),
        truceActive: this.truceTimer > 0,
        reserveTroopsOnlySummoned: !this.playerMissileAuthorized,
      }) && this.ewJamTimer <= 0;

    for (let i = 0; i < tels.length; i++) {
      const tel = tels[i];
      if (tel.recoilOffset > 0) {
        tel.recoilOffset = Math.max(0, tel.recoilOffset - dt * 2.2);
        tel.chassisGroup.position.z = tel.recoilOffset * 0.55;
        tel.chassisGroup.rotation.x = -tel.recoilOffset * 0.04;
      }

      if (!tel.hasMissileLoaded) {
        tel.reloadTimer -= dt;
        if (tel.reloadTimer <= 0) {
          tel.hasMissileLoaded = true;
          tel.missileMesh.visible = true;
        }
      }

      if (canBallistic && tel.hasMissileLoaded) {
        tel.elevProgress = Math.min(1, tel.elevProgress + dt * 1.35);
      } else {
        tel.elevProgress = Math.max(0, tel.elevProgress - dt * 0.45);
      }
      tel.erectorPivot.rotation.x = THREE.MathUtils.lerp(-Math.PI * 0.47, -0.14, tel.elevProgress);

      const fallbackAxis = canBallistic && assignments.length === 0 ? this.resolveDesertTunnelTarget() : null;
      const assignedTarget = assignments[i]?.target ?? (fallbackAxis ? { x: fallbackAxis.x, y: 2.5, z: fallbackAxis.z } : null);
      if (canBallistic && tel.hasMissileLoaded && tel.elevProgress >= 0.96 && assignedTarget) {
        this._tmpAim.set(assignedTarget.x, assignedTarget.y, assignedTarget.z);
        const p = this.acquireProjectile(true, false, true, false, true);
        if (p) {
          tel.muzzle.getWorldPosition(this._tmpOrigin);
          p.active = true;
          p.fromEnemy = false;
          p.isMissile = true;
          p.isHypersonic = true;
          p.isBallistic = true;
          p.ballisticTimer = 0;
          p.climbingClear = true;
          p.isAirDefenseSam = false;
          p.position.copy(this._tmpOrigin);
          p.velocity.set(
            (this._tmpAim.x - this._tmpOrigin.x) * 0.12,
            96 + i * 5,
            (this._tmpAim.z - this._tmpOrigin.z) * 0.12,
          );
          p.targetSpeed = 205;
          p.damage = 540;
          p.blastRadius = 26;
          p.homing = true;
          p.coldTimer = 0;
          p.turnRate = 5.0;
          p.targetEnemyId = null;
          p.targetWorldPos = this._tmpAim.clone();
          p.life = 20.0;
          p.smokeTimer = 0;
          p.mesh.position.copy(this._tmpOrigin);
          p.mesh.scale.set(2.35, 2.35, 3.15);
          p.mesh.lookAt(_vecC.copy(this._tmpOrigin).add(p.velocity));
          p.mesh.visible = true;

          tel.exhaustOrigin.getWorldPosition(this._tmpOrigin);
          this._tmpBackDir.set(0, -1, 0.42);
          this.fx.spawnOrganizedLaunchPlume(this._tmpOrigin, this._tmpBackDir, true, true);
          this.audio.playBallisticLaunch();
          this.trauma = Math.min(1, this.trauma + 0.18);

          tel.missileMesh.visible = false;
          tel.hasMissileLoaded = false;
          tel.reloadTimer = 16.0;
          tel.recoilOffset = 0.85;
          if (this.ballisticSalvoRemaining > 0) {
            this.ballisticSalvoRemaining = consumeBallisticQuota(this.ballisticSalvoRemaining).nextRemaining;
          }
        }
      }
    }
  }

  private updateLuxuryPrisonAndIntel(dt: number): void {
    const prison = this.batteries.extensions.luxuryPrison;
    const pr = LUXURY_PRISON_SPEC;

    // 1. Auto-assign surrendering prisoners near Intl Intel officers or vans
    for (const u of this.groundUnits) {
      if (u.faction !== 'enemy' || !u.alive || u.dying) continue;
      if (u.captureStatus === 'surrendering' && (!u.detaineeStage || u.detaineeStage === 'none')) {
        for (const van of this.intelTransports) {
          if (u.position.distanceTo(van.position) < 16) {
            u.detaineeStage = 'field_arrested';
            break;
          }
        }
      }
    }

    // 2. Drive Intl Intel Prisoner Transport Vehicles cleanly between detainees and Luxury Prison Gate
    let anyVehicleAtGate = false;
    for (const van of this.intelTransports) {
      const flash = Math.sin(this.elapsedTime * 14 + van.id) > 0;
      van.rig.strobeL.visible = van.state !== 'parked' ? flash : true;
      van.rig.strobeR.visible = van.state !== 'parked' ? !flash : true;

      if (van.position.distanceTo(_vecB.set(pr.gateCenterX, 0.04, pr.gateZ)) < 24) {
        anyVehicleAtGate = true;
      }

      if (van.doorPause > 0) {
        van.doorPause = Math.max(0, van.doorPause - dt);
        continue;
      }

      if (van.state === 'parked') {
        const waiting = this.groundUnits.find(
          (u) =>
            u.faction === 'enemy' &&
            u.alive &&
            !u.dying &&
            (u.detaineeStage === 'field_arrested' || u.captureStatus === 'surrendering'),
        );
        if (waiting) {
          waiting.captureStatus = 'surrendering';
          waiting.detaineeStage = 'field_arrested';
          van.state = 'outbound_pickup';
          van.targetPos.copy(waiting.position);
        } else if (van.position.distanceTo(van.homePos) > 4.5) {
          const step = computeObstacleAwareStep({
            x: van.position.x,
            z: van.position.z,
            destX: van.homePos.x,
            destZ: van.homePos.z,
            speed: 14,
            dt,
            radius: 2.5,
            obstacles: this.effectiveWorldObstacles,
          });
          van.position.set(step.x, 0.04, step.z);
          van.rig.group.position.copy(van.position);
          if (step.moved && (Math.abs(step.dirX) > 0.01 || Math.abs(step.dirZ) > 0.01)) {
            van.yaw = Math.atan2(-step.dirX, -step.dirZ);
            van.rig.group.rotation.y = van.yaw;
          }
          for (const w of van.rig.wheels) w.rotation.x -= 14 * dt * 1.6;
        }
        continue;
      }

      if (van.state === 'outbound_pickup') {
        const waiting = this.groundUnits.find(
          (u) =>
            u.faction === 'enemy' &&
            u.alive &&
            !u.dying &&
            (u.detaineeStage === 'field_arrested' || u.captureStatus === 'surrendering'),
        );
        if (waiting) {
          waiting.captureStatus = 'surrendering';
          waiting.detaineeStage = 'field_arrested';
          van.targetPos.copy(waiting.position);
        } else if (van.carriedPrisonerIds.length === 0) {
          van.state = 'parked';
          continue;
        }

        const dist = van.position.distanceTo(van.targetPos);
        if (dist <= 9.5) {
          // Load up to 4 waiting prisoners inside armored prisoner transport van
          for (const u of this.groundUnits) {
            if (van.carriedPrisonerIds.length >= 4) break;
            if (
              u.faction === 'enemy' &&
              u.alive &&
              !u.dying &&
              (u.detaineeStage === 'field_arrested' || u.captureStatus === 'surrendering') &&
              u.position.distanceTo(van.position) <= 15
            ) {
              u.captureStatus = 'arrested';
              u.detaineeStage = 'in_vehicle_transit';
              u.assignedVehicleIdx = van.id;
              if (u.rig) u.rig.group.visible = false;
              van.carriedPrisonerIds.push(u.id);
              this.arrestedCount++;
            }
          }
          van.doorPause = 0.7;
          van.state = 'returning_prison';
          van.targetPos.set(...PRISON_DROP_OFF_POS);
          this.emitHud();
        } else {
          const step = computeObstacleAwareStep({
            x: van.position.x,
            z: van.position.z,
            destX: van.targetPos.x,
            destZ: van.targetPos.z,
            speed: 20,
            dt,
            radius: 2.5,
            obstacles: this.effectiveWorldObstacles,
          });
          van.position.set(step.x, 0.04, step.z);
          van.rig.group.position.copy(van.position);
          if (step.moved && (Math.abs(step.dirX) > 0.01 || Math.abs(step.dirZ) > 0.01)) {
            van.yaw = Math.atan2(-step.dirX, -step.dirZ);
            van.rig.group.rotation.y = van.yaw;
          }
          for (const w of van.rig.wheels) w.rotation.x -= 20 * dt * 1.6;
        }
        continue;
      }

      if (van.state === 'returning_prison') {
        const dist = Math.hypot(
          PRISON_DROP_OFF_POS[0] - van.position.x,
          PRISON_DROP_OFF_POS[2] - van.position.z,
        );
        if (dist <= 5.5) {
          if (van.carriedPrisonerIds.length > 0) {
            for (const pid of van.carriedPrisonerIds) {
              const prisoner = this.groundUnits.find((u) => u.id === pid);
              if (prisoner && prisoner.alive && !prisoner.dying) {
                const slot = assignPrisonCellSlot(this.nextPrisonCellCursor++);
                prisoner.assignedCellIndex = slot.cellIndex;
                prisoner.detaineeStage = 'escorted_to_cell';
                prisoner.captureStatus = 'arrested';
                prisoner.crouchProgress = 0.15;
                prisoner.position.set(
                  PRISON_ESCORT_ENTRY_POS[0] + ((pid % 3) - 1) * 1.1,
                  0.24,
                  PRISON_ESCORT_ENTRY_POS[2],
                );
                if (prisoner.rig) {
                  prisoner.rig.group.visible = true;
                  prisoner.rig.group.position.copy(prisoner.position);
                }
              }
            }
            van.carriedPrisonerIds = [];
            this.audio.playNegotiationSignal('truce');
            this.emitHud();
          }
          van.doorPause = 0.9;
          van.state = 'parked';
        } else {
          const step = computeObstacleAwareStep({
            x: van.position.x,
            z: van.position.z,
            destX: PRISON_DROP_OFF_POS[0],
            destZ: PRISON_DROP_OFF_POS[2],
            speed: 19,
            dt,
            radius: 2.5,
            obstacles: this.effectiveWorldObstacles,
          });
          van.position.set(step.x, 0.04, step.z);
          van.rig.group.position.copy(van.position);
          if (step.moved && (Math.abs(step.dirX) > 0.01 || Math.abs(step.dirZ) > 0.01)) {
            van.yaw = Math.atan2(-step.dirX, -step.dirZ);
            van.rig.group.rotation.y = van.yaw;
          }
          for (const w of van.rig.wheels) w.rotation.x -= 19 * dt * 1.6;
        }
      }
    }

    // 3. Animate Luxury Prison Sliding Gate & Beacon Pulses
    const prisonerNearGate = this.groundUnits.some(
      (u) =>
        u.detaineeStage === 'escorted_to_cell' &&
        Math.hypot(u.position.x - pr.gateCenterX, u.position.z - pr.gateZ) < 16,
    );
    const playerNearGate =
      this.combatMode !== 'air' && isNearPrisonGate(this.playerPos.x, this.playerPos.z);
    const gateShouldOpen = anyVehicleAtGate || prisonerNearGate || playerNearGate;
    const prevGate = prison.gateOpenProgress;
    prison.gateOpenProgress = THREE.MathUtils.lerp(
      prison.gateOpenProgress,
      gateShouldOpen ? 1 : 0,
      Math.min(1, dt * 4.5),
    );
    if (prevGate < 0.08 && gateShouldOpen) {
      this.audio.playDoorSwing();
    }
    const slideOffset = prison.gateOpenProgress * 3.5;
    prison.gateDoorL.position.x = pr.gateCenterX - pr.gateHalfW * 0.5 - slideOffset;
    prison.gateDoorR.position.x = pr.gateCenterX + pr.gateHalfW * 0.5 + slideOffset;

    const beaconPulse = 0.88 + 0.25 * Math.sin(this.elapsedTime * 4.5);
    for (const child of prison.beaconGroup.children) {
      child.scale.setScalar(beaconPulse);
    }
  }

  private updateSecurityCordons(dt: number): void {
    const posts = this.batteries.extensions.securityCordonPosts;
    if (posts.length === 0) return;
    this.securityCordonTimer += dt;
    if (this.securityCordonTimer < 0.14) return;
    const stepDt = this.securityCordonTimer;
    this.securityCordonTimer = 0;

    const activeEnemies = this._aliveEnemiesScratch;
    activeEnemies.length = 0;
    for (let j = 0; j < this.groundUnits.length; j++) {
      const u = this.groundUnits[j];
      if (u.faction === 'enemy' && u.alive && !u.dying && u.captureStatus === 'active') {
        activeEnemies.push(u);
      }
    }

    for (let i = 0; i < posts.length; i++) {
      const cordon = posts[i];
      const radSq = cordon.cordonRadius * cordon.cordonRadius;
      let intruderCount = 0;
      for (let j = 0; j < activeEnemies.length; j++) {
        if (activeEnemies[j].position.distanceToSquared(cordon.center) <= radSq) {
          intruderCount++;
        }
      }
      const embWar =
        cordon.siteKind === 'embassy'
          ? Boolean(this.embassies.find((e) => e.id === cordon.refId)?.atWar)
          : false;
      const cordonUnderAttack =
        cordon.siteKind === 'prison'
          ? intruderCount > 0
          : embWar || (intruderCount > 0 && this.elapsedTime - this.lastCordonHostileShotTime < 5.0);

      cordon.alertLevel = computeProgressiveCordonAlert({
        intruderCount,
        hostileShotsNear: cordonUnderAttack ? 1 : 0,
        cordonUnderAttack,
      });

      cordon.alertLampMat.color.setHex(
        cordon.alertLevel === 'engage'
          ? 0xef4444
          : cordon.alertLevel === 'warn'
          ? 0xf59e0b
          : 0x38bdf8,
      );

      let alliedVehiclePassing =
        this.combatMode === 'convoy' && this.convoyPos.distanceToSquared(cordon.checkpointPos) < 18 * 18;
      if (!alliedVehiclePassing) {
        for (let vIdx = 0; vIdx < this.intelTransports.length; vIdx++) {
          if (this.intelTransports[vIdx].position.distanceToSquared(cordon.checkpointPos) < 16 * 16) {
            alliedVehiclePassing = true;
            break;
          }
        }
      }

      const targetBarrierAngle =
        cordon.alertLevel === 'engage'
          ? 0
          : alliedVehiclePassing
          ? 1.25
          : cordon.alertLevel === 'warn'
          ? 0.45
          : 1.05;
      cordon.barrierArm.rotation.z = THREE.MathUtils.lerp(
        cordon.barrierArm.rotation.z,
        targetBarrierAngle,
        Math.min(1, stepDt * 4.5),
      );

      // Cordon patrol SUV strobe & gentle perimeter shuttle
      const flash = Math.sin(this.elapsedTime * 11 + i * 1.7) > 0;
      cordon.patrolSuv.strobeL.visible = cordon.alertLevel !== 'patrol' ? flash : (this.frameTick + i) % 12 < 6;
      cordon.patrolSuv.strobeR.visible = !cordon.patrolSuv.strobeL.visible;
      const shuttleOffset = Math.sin(this.elapsedTime * 0.45 + i * 1.3) * 4.5;
      cordon.patrolSuv.group.position.set(
        cordon.patrolCenter.x + shuttleOffset,
        0.04,
        cordon.patrolCenter.z,
      );
      cordon.patrolSuv.group.rotation.y =
        Math.cos(this.elapsedTime * 0.45 + i * 1.3) >= 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      for (const w of cordon.patrolSuv.wheels) {
        w.rotation.x -= stepDt * 2.2;
      }
    }
  }

  private updateTrainingCenters(dt: number): void {
    this.trainingSpawnTimer -= dt;
    if (this.trainingSpawnTimer > 0) return;
    this.trainingSpawnTimer = TRAINING_GRADUATION_INTERVAL;

    const aliveAllies = this.groundUnits.filter((u) => u.faction === 'ally' && u.alive).length;
    if (aliveAllies >= MAX_ALLIED_SOLDIERS) return;

    const tc =
      this.batteries.trainingCenters[this.frameTick % Math.max(1, this.batteries.trainingCenters.length)];
    if (!tc) return;
    const branches: AlliedForceBranch[] = ['iraq_army', 'pmf', 'ctu'];
    const spawnPos = tc.musterPos.clone().add(
      new THREE.Vector3((Math.random() - 0.5) * 8, 0, (Math.random() - 0.5) * 6),
    );
    this.spawnGroundSoldier(
      'ally',
      Math.random() > 0.72 ? 'sniper' : 'infantry',
      spawnPos,
      false,
      null,
      true,
      true,
      branches[this.frameTick % branches.length],
    );
  }

  private updateEmbassyTurrets(_dt: number): void {
    // Embassies remain diplomatic compounds and never open fire or spawn guards.
    return;
  }

  private updateGroundPlayer(dt: number): void {
    const turnSpeed = this.isZoomed ? 1.15 : 2.35;
    let dYaw = -this.virtualSlew.x * turnSpeed * dt;
    let dPitch = this.virtualSlew.y * turnSpeed * dt;

    if (this.keysHeld.has('ArrowLeft')) dYaw += turnSpeed * dt;
    if (this.keysHeld.has('ArrowRight')) dYaw -= turnSpeed * dt;
    if (this.keysHeld.has('ArrowUp')) dPitch += turnSpeed * dt * 0.8;
    if (this.keysHeld.has('ArrowDown')) dPitch -= turnSpeed * dt * 0.8;

    this.targetYaw += dYaw;
    this.targetPitch = THREE.MathUtils.clamp(this.targetPitch + dPitch, -0.68, 1.46);

    const smooth = 1 - Math.exp(-16 * dt);
    this.aimYaw = THREE.MathUtils.lerp(this.aimYaw, this.targetYaw, smooth);
    this.aimPitch = THREE.MathUtils.lerp(this.aimPitch, this.targetPitch, smooth);

    let moveFwd = this.walkInput.y;
    let moveStrafe = this.walkInput.x;
    if (this.keysHeld.has('KeyW')) moveFwd += 1;
    if (this.keysHeld.has('KeyS')) moveFwd -= 1;
    if (this.keysHeld.has('KeyD')) moveStrafe += 1;
    if (this.keysHeld.has('KeyA')) moveStrafe -= 1;

    const mag = Math.hypot(moveFwd, moveStrafe);
    if (this.hqSeated && mag > 0.28) {
      this.hqSeated = false;
      this.playerFootY = 0;
      this.playerPos.set(this.playerPos.x, 1.72, 32.85);
    }
    if (this.paradeSeated && mag > 0.28) {
      this.paradeSeated = false;
      this.playerFootY = PARADE_PLAZA.standHeight;
      this.playerPos.set(
        PARADE_PLAZA.standWalkPos[0],
        PARADE_PLAZA.standHeight + 1.72,
        PARADE_PLAZA.standWalkPos[2],
      );
      this.syncFirstPersonWeaponModel();
    }
    if (this.foreignSeatedNation && mag > 0.28) {
      const sp = getNationSpec(this.foreignSeatedNation);
      this.foreignSeatedNation = null;
      this.playerFootY = 0.24;
      this.playerPos.set(sp.palacePos[0], 1.96, sp.palacePos[2] - 12.4);
    }
    if (this.watchingForeignParadeNation && mag > 0.28) {
      this.exitForeignParade();
    }

    if (!this.hqSeated && !this.foreignSeatedNation && !this.paradeSeated && !this.watchingForeignParadeNation && mag > 0.05) {
      if (mag > 1) {
        moveFwd /= mag;
        moveStrafe /= mag;
      }
      const walkSpeed = 12.0;
      const sinY = Math.sin(this.aimYaw);
      const cosY = Math.cos(this.aimYaw);
      const vx = (-sinY * moveFwd + cosY * moveStrafe) * walkSpeed * dt;
      const vz = (-cosY * moveFwd - sinY * moveStrafe) * walkSpeed * dt;

      const nextX = THREE.MathUtils.clamp(
        this.playerPos.x + vx,
        WORLD_PLAYABLE_BOUNDS.minX + 5,
        WORLD_PLAYABLE_BOUNDS.maxX - 2,
      );
      const nextZ = THREE.MathUtils.clamp(
        this.playerPos.z + vz,
        WORLD_PLAYABLE_BOUNDS.minZ + 5,
        WORLD_PLAYABLE_BOUNDS.maxZ - 5,
      );

      const onHighDeck = this.playerFootY >= 5.2;
      const fenceHit = checkElectricFenceCollision(nextX, nextZ);
      if (fenceHit.blocked) {
        this.playerPos.x = fenceHit.safeX;
        this.playerPos.z = fenceHit.safeZ;
        this.fx.spawnElectricSparks(new THREE.Vector3(fenceHit.safeX, 1.4, fenceHit.safeZ));
        this.audio.playElectricZap();
        this.baseHp = applyBaseDamage(this.baseHp, 1.5).nextHp;
        this.trauma = Math.min(1, this.trauma + 0.12);
      } else {
        let tryX = nextX;
        let tryZ = nextZ;
        if (!onHighDeck) {
          if (!isInsideUndergroundTunnel(this.playerPos.x, this.playerPos.z, this.playerFootY) && this.playerFootY > -1.0) {
            const swept = resolveSweptCircleObstacleStep(
              this.playerPos.x,
              this.playerPos.z,
              tryX,
              tryZ,
              0.72,
              this.effectiveWorldObstacles,
            );
            tryX = swept.x;
            tryZ = swept.z;
          }
          const safe = resolveGroundPlayerObstacles(
            tryX,
            tryZ,
            this.playerFootY,
            0.72,
            this.effectiveWorldObstacles,
            this.tunnelRoofOpen,
          );
          tryX = safe.x;
          tryZ = safe.z;
          // Solid indoor furniture colliders (Map Table, Executive Desk & HQ Advisors Oval Table) with generous aisles
          if (this.playerFootY >= -1.0 && this.playerFootY < 3.4) {
            const safeFurniture = resolveCircleObstacleCollision(tryX, tryZ, 0.55, [
              { minX: -1.65, maxX: 1.65, minZ: 18.4, maxZ: 20.8, kind: 'our_wall' },
              { minX: -2.35, maxX: 2.35, minZ: 30.7, maxZ: 32.5, kind: 'our_wall' },
              { minX: -3.2, maxX: 3.2, minZ: 42.8, maxZ: 46.2, kind: 'our_wall' },
            ]);
            tryX = safeFurniture.x;
            tryZ = safeFurniture.z;
          }
        } else if (isOnAircraftCarrierDeck(nextX, nextZ, this.playerFootY)) {
          const safeIsland = resolveCircleObstacleCollision(tryX, tryZ, 0.72, [
            AIRCRAFT_CARRIER_ISLAND_OBSTACLE,
          ]);
          tryX = safeIsland.x;
          tryZ = safeIsland.z;
          const nearWestGangway =
            tryX <= AIRCRAFT_CARRIER_DECK_BOUNDS.minX + 3.0 &&
            tryZ >= AIRCRAFT_CARRIER_DECK_BOUNDS.gangwayMinZ &&
            tryZ <= AIRCRAFT_CARRIER_DECK_BOUNDS.gangwayMaxZ;
          if (!nearWestGangway) {
            tryX = THREE.MathUtils.clamp(
              tryX,
              AIRCRAFT_CARRIER_DECK_BOUNDS.minX + 0.8,
              AIRCRAFT_CARRIER_DECK_BOUNDS.maxX - 0.8,
            );
            tryZ = THREE.MathUtils.clamp(
              tryZ,
              AIRCRAFT_CARRIER_DECK_BOUNDS.minZ + 0.8,
              AIRCRAFT_CARRIER_DECK_BOUNDS.maxZ - 0.8,
            );
          }
        }
        const nextSurf = getWalkableElevationAt(tryX, tryZ, this.playerFootY, this.tunnelRoofOpen);
        const stepHeight = nextSurf - this.playerFootY;
        if (stepHeight <= 1.05) {
          this.playerPos.x = tryX;
          this.playerPos.z = tryZ;
          if (this.isGrounded && (stepHeight > 0 || nextSurf < this.playerFootY)) {
            this.playerFootY = nextSurf;
          }
        }
      }
      if (this.isGrounded) {
        this.walkBobPhase += dt * 9.5;
      }
    }

    if (this.hqSeated) {
      this.playerFootY = 0.04;
      this.playerVelY = 0;
      this.isGrounded = true;
      this.playerPos.set(0, 1.54, 33.42);
    } else if (this.paradeSeated) {
      this.playerFootY = PARADE_PLAZA.standHeight;
      this.playerVelY = 0;
      this.isGrounded = true;
      this.playerPos.set(
        PARADE_PLAZA.seatPos[0],
        PARADE_PLAZA.standHeight + 1.52,
        PARADE_PLAZA.seatPos[2],
      );
    } else if (this.foreignSeatedNation) {
      const sp = getNationSpec(this.foreignSeatedNation);
      this.playerFootY = 0.24;
      this.playerVelY = 0;
      this.isGrounded = true;
      this.playerPos.set(sp.palacePos[0], 1.56, sp.palacePos[2] - 14.8);
    } else if (this.watchingForeignParadeNation) {
      const sp = getNationSpec(this.watchingForeignParadeNation);
      const stand = getForeignParadeStandPose(sp);
      this.playerFootY = stand.playerSeatPos[1];
      this.playerVelY = 0;
      this.isGrounded = true;
      this.playerPos.set(
        stand.playerSeatPos[0],
        stand.playerSeatPos[1] + 1.56,
        stand.playerSeatPos[2],
      );
    } else {
      // Vertical Jump + Gravity + Ramp/Rooftop/Tunnel Landing Physics
      const floorHere = getWalkableElevationAt(
        this.playerPos.x,
        this.playerPos.z,
        this.playerFootY,
        this.tunnelRoofOpen,
      );
      if (!this.isGrounded || this.playerFootY > floorHere + 0.04) {
        this.isGrounded = false;
        this.playerVelY -= 24 * dt;
        this.playerFootY += this.playerVelY * dt;
        if (this.playerFootY <= floorHere) {
          this.playerFootY = floorHere;
          this.playerVelY = 0;
          this.isGrounded = true;
        }
      } else {
        this.playerFootY = floorHere;
      }
      if (
        isInsideUndergroundTunnel(this.playerPos.x, this.playerPos.z, this.playerFootY) &&
        this.playerFootY < SECRET_UNDERGROUND_TUNNEL.floorY
      ) {
        this.playerFootY = SECRET_UNDERGROUND_TUNNEL.floorY;
        this.playerVelY = 0;
        this.isGrounded = true;
      }
      this.playerPos.y = this.playerFootY + 1.72;
    }

    const bobY =
      !this.hqSeated && !this.foreignSeatedNation && !this.paradeSeated && !this.watchingForeignParadeNation && mag > 0.05 && this.isGrounded
        ? Math.sin(this.walkBobPhase) * 0.055
        : 0;
    const shake = this.trauma * this.trauma * 0.28;
    this.camPos.set(
      this.playerPos.x + (Math.random() - 0.5) * shake,
      this.playerPos.y + bobY + (Math.random() - 0.5) * shake,
      this.playerPos.z + (Math.random() - 0.5) * shake,
    );
    this.camera.position.copy(this.camPos);

    _vecA.set(
      -Math.sin(this.aimYaw) * Math.cos(this.aimPitch),
      Math.sin(this.aimPitch),
      -Math.cos(this.aimYaw) * Math.cos(this.aimPitch),
    );
    this.camLook.copy(this.camPos).addScaledVector(_vecA, 60);
    this.camera.lookAt(this.camLook);

    const inFormalGround = isInsideOurEmbassy(this.playerPos.x, this.playerPos.z);
    const insideForeignId = isInsideForeignPalace(this.playerPos.x, this.playerPos.z);
    const inPeaceForeignPalace =
      insideForeignId !== null && !this.nations.find((n) => n.id === insideForeignId)?.atWar;
    const insideMinistryId = isInsideAnyMinistryOfDefense(this.playerPos.x, this.playerPos.z);
    const inPeaceMinistry =
      insideMinistryId === 'iraq' ||
      (insideMinistryId !== null && !this.nations.find((n) => n.id === insideMinistryId)?.atWar);
    const inCityDiplomatic =
      isInsideCityEmbassyHall(this.playerPos.x, this.playerPos.z) !== null ||
      isInsideCityPalace(this.playerPos.x, this.playerPos.z) !== null;
    const shouldLowerWeapon =
      this.weaponHolstered ||
      inFormalGround ||
      inPeaceForeignPalace ||
      inPeaceMinistry ||
      inCityDiplomatic ||
      this.foreignSeatedNation !== null ||
      this.watchingForeignParadeNation !== null;

    // Trigger President reception state when commander arrives on foot at a peaceful nation's plaza or palace
    this.activePresidentNation = findClosestPeacefulPresidentInRange({
      playerX: this.playerPos.x,
      playerZ: this.playerPos.z,
      nations: this.nations,
      maxDist: 58,
    });

    this.holsterLerp = THREE.MathUtils.lerp(
      this.holsterLerp,
      shouldLowerWeapon ? 1 : 0,
      Math.min(1, dt * 10),
    );
    this.syncFirstPersonWeaponModel();
    this.weaponRecoil = Math.max(0, this.weaponRecoil - dt * 0.45);
    this.fpRig.group.position.set(
      0.26,
      -0.2 + bobY * 0.35 - this.holsterLerp * 0.42,
      -0.56 + this.weaponRecoil + this.holsterLerp * 0.08,
    );
    this.fpRig.group.rotation.set(
      -this.holsterLerp * 0.85,
      0,
      this.holsterLerp * 0.35,
    );

    if (this.fireHeld) {
      this.fireActiveWeapon();
    }
  }

  private updateForeignParadesInstanced(): void {
    const rig = this.batteries?.extensions?.foreignParadeRig;
    if (!rig) return;
    const camX = this.camera.position.x;
    const camZ = this.camera.position.z;
    const lookDir = _vecA.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    const binoBoost = this.binocularStage > 0;
    const maxDistSq = 560 * 560;
    let sCount = 0;
    let vCount = 0;
    let visibleMask = 0;

    const nationsList = this.batteries.extensions.nations;
    for (let ni = 0; ni < nationsList.length; ni++) {
      const nr = nationsList[ni];
      const st = this.nations.find((n) => n.id === nr.id);
      if (nr.paradeCommanderGroup) {
        nr.paradeCommanderGroup.visible = !st?.atWar;
      }
      if (nr.paradeCommanderArm) {
        nr.paradeCommanderArm.rotation.x = st?.atWar
          ? 0
          : -1.48 + Math.sin(this.elapsedTime * 2.1 + ni) * 0.04;
      }
      if (st?.atWar) continue;
      const plaza = getForeignParadePlazaSpec(nr.spec);
      const dx = plaza.centerX - camX;
      const dz = plaza.avenueCenterZ - camZ;
      const distSq = dx * dx + dz * dz;
      const isWatching = nr.id === this.watchingForeignParadeNation;
      const dot = distSq > 1 ? (dx * lookDir.x + dz * lookDir.z) / Math.sqrt(distSq) : 1;
      if (dot < -0.15 && distSq > 45 * 45 && !isWatching) {
        continue;
      }
      const inSightCone = binoBoost && dot > 0.91 && distSq <= 2600 * 2600;
      if (distSq > maxDistSq && !isWatching && !inSightCone) {
        continue;
      }

      visibleMask |= 1 << ni;
      const pace = nr.spec.tier === 'superpower' ? 6.8 : 5.4;
      const bodyCol = this._paradeColor.setHex(nr.spec.accentHex);
      const helmCol = _dmgColor.setHex(nr.spec.secondaryHex);

      for (let si = 0; si < rig.soldiersPerNation; si++) {
        const lane = si % 2 === 0 ? -1.4 : 1.4;
        const pose = computeClosedLoopOvalPose({
          distanceAlongLoop: this.paradeTime * pace + si * 4.6,
          centerX: plaza.centerX,
          halfStraight: plaza.halfStraight,
          frontZ: plaza.frontZ + lane,
          backZ: plaza.backZ - lane,
        });
        const marchBob = Math.abs(Math.sin(this.paradeTime * 6.4 + si)) * 0.08;
        this._paradeDummy.position.set(pose.x, 0.72 + marchBob, pose.z);
        this._paradeDummy.rotation.set(0, pose.yaw, 0);
        this._paradeDummy.scale.set(1, 1, 1);
        this._paradeDummy.updateMatrix();
        rig.soldierBodyInst.setMatrixAt(sCount, this._paradeDummy.matrix);
        rig.soldierBodyInst.setColorAt(sCount, bodyCol);

        this._paradeDummy.position.set(pose.x, 1.54 + marchBob, pose.z);
        this._paradeDummy.updateMatrix();
        rig.soldierHelmInst.setMatrixAt(sCount, this._paradeDummy.matrix);
        rig.soldierHelmInst.setColorAt(sCount, helmCol);

        this._paradeDummy.position.set(pose.x + Math.cos(pose.yaw) * 0.24, 1.05 + marchBob, pose.z - Math.sin(pose.yaw) * 0.24);
        this._paradeDummy.rotation.set(0.28, pose.yaw, 0);
        this._paradeDummy.updateMatrix();
        rig.soldierGunInst.setMatrixAt(sCount, this._paradeDummy.matrix);
        sCount++;
      }

      for (let vi = 0; vi < rig.vehiclesPerNation; vi++) {
        const pose = computeClosedLoopOvalPose({
          distanceAlongLoop: this.paradeTime * (pace * 1.15) + vi * 26 + 48,
          centerX: plaza.centerX,
          halfStraight: plaza.halfStraight,
          frontZ: plaza.frontZ + 4.8,
          backZ: plaza.backZ - 4.8,
        });
        this._paradeDummy.position.set(pose.x, 0.72, pose.z);
        this._paradeDummy.rotation.set(0, pose.yaw, 0);
        this._paradeDummy.scale.set(1, 1, 1);
        this._paradeDummy.updateMatrix();
        rig.vehHullInst.setMatrixAt(vCount, this._paradeDummy.matrix);
        rig.vehHullInst.setColorAt(vCount, bodyCol);

        this._paradeDummy.position.set(pose.x, 1.65, pose.z);
        this._paradeDummy.updateMatrix();
        rig.vehTurretInst.setMatrixAt(vCount, this._paradeDummy.matrix);
        rig.vehTurretInst.setColorAt(vCount, helmCol);

        this._paradeDummy.position.set(pose.x - Math.sin(pose.yaw) * 2.8, 1.72, pose.z - Math.cos(pose.yaw) * 2.8);
        this._paradeDummy.updateMatrix();
        rig.vehBarrelInst.setMatrixAt(vCount, this._paradeDummy.matrix);
        vCount++;
      }
    }

    rig.soldierBodyInst.count = sCount;
    rig.soldierHelmInst.count = sCount;
    rig.soldierGunInst.count = sCount;
    rig.vehHullInst.count = vCount;
    rig.vehTurretInst.count = vCount;
    rig.vehBarrelInst.count = vCount;
    const colorsDirty = visibleMask !== this._lastParadeMask;
    this._lastParadeMask = visibleMask;
    if (sCount > 0) {
      rig.soldierBodyInst.instanceMatrix.needsUpdate = true;
      rig.soldierHelmInst.instanceMatrix.needsUpdate = true;
      rig.soldierGunInst.instanceMatrix.needsUpdate = true;
      if (colorsDirty) {
        if (rig.soldierBodyInst.instanceColor) rig.soldierBodyInst.instanceColor.needsUpdate = true;
        if (rig.soldierHelmInst.instanceColor) rig.soldierHelmInst.instanceColor.needsUpdate = true;
      }
    }
    if (vCount > 0) {
      rig.vehHullInst.instanceMatrix.needsUpdate = true;
      rig.vehTurretInst.instanceMatrix.needsUpdate = true;
      rig.vehBarrelInst.instanceMatrix.needsUpdate = true;
      if (colorsDirty) {
        if (rig.vehHullInst.instanceColor) rig.vehHullInst.instanceColor.needsUpdate = true;
        if (rig.vehTurretInst.instanceColor) rig.vehTurretInst.instanceColor.needsUpdate = true;
      }
    }
  }

  private stepStrategicLegionReplenishment(): void {
    // Allied strategic pool replenishment (draws from 1,000,000 strategic manpower into instanced cap)
    if (this.reservesMobilized && this.strategicAlliedManpower > 0) {
      const aliveAllies = this.groundUnits.filter((u) => u.faction === 'ally' && u.alive).length;
      const plan = computeLegionReplenishPlan({
        manpowerRemaining: this.strategicAlliedManpower,
        activeAlive: aliveAllies,
        maxActivePool: MAX_ALLIED_SOLDIERS,
        batchSize: 16,
      });
      if (plan.spawnCount > 0) {
        this.strategicAlliedManpower = plan.nextManpowerRemaining;
        const branches: AlliedForceBranch[] = ['iraq_army', 'pmf', 'ctu'];
        for (let i = 0; i < plan.spawnCount; i++) {
          const pos = new THREE.Vector3(
            FORTIFIED_TRAINING_BASE.centerX + ((i % 4) - 1.5) * 4.5,
            0.04,
            FORTIFIED_TRAINING_BASE.gateZ - 8 - Math.floor(i / 4) * 3,
          );
          const u = this.spawnGroundSoldier(
            'ally',
            i % 5 === 0 ? 'sniper' : 'infantry',
            pos,
            false,
            null,
            i === 0,
            true,
            branches[i % branches.length],
            false,
            null,
            true,
          );
          u.escortOrderIndex = i;
        }
      }
    }

  }

  private updateSpecialIntelSuvs(dt: number): void {
    for (const suv of this.specialIntelSuvs) {
      if (suv.dismounted) continue;
      const dx = suv.targetPos.x - suv.position.x;
      const dz = suv.targetPos.z - suv.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= 22) {
        suv.dismounted = true;
        // Dismount 6 masked Special Intel operatives with pocket stealth drones
        for (let i = 0; i < SPECIAL_INTEL_SQUAD_SIZE; i++) {
          const offX = ((i % 3) - 1) * 2.4;
          const offZ = Math.floor(i / 3) * 2.4 + 2.5;
          const opPos = new THREE.Vector3(suv.position.x + offX, 0.04, suv.position.z + offZ);
          const op = this.spawnGroundSoldier(
            'ally',
            i % 2 === 0 ? 'sniper' : 'infantry',
            opPos,
            false,
            null,
            false,
            true,
            'intl_intel',
            false,
            null,
            true,
          );
          op.battalion = 'special_intel';
          op.escortOrderIndex = i;
        }
        this.deployPocketStealthDrones(suv.targetPos.x, suv.targetPos.z);
        this.audio.playReserveMobilize();
        this.emitHud();
      } else {
        const step = computeObstacleAwareStep({
          x: suv.position.x,
          z: suv.position.z,
          destX: suv.targetPos.x,
          destZ: suv.targetPos.z,
          speed: 32,
          dt,
          radius: 2.5,
          obstacles: this.effectiveVehicleObstacles,
        });
        suv.position.set(step.x, 0.04, step.z);
        suv.group.position.copy(suv.position);
        if (step.moved && (Math.abs(step.dirX) > 0.01 || Math.abs(step.dirZ) > 0.01)) {
          suv.yaw = Math.atan2(-step.dirX, -step.dirZ);
          suv.group.rotation.y = suv.yaw;
        }
      }
    }
  }

  private updatePocketDrones(dt: number): void {
    const rcs = computePocketDroneRadarRcs();
    if (this.pocketDrones.length === 0) return;
    let changed = false;
    for (const suv of this.specialIntelSuvs) {
      const bc = suv.group.getObjectByName('droneBriefcase');
      if (bc) {
        bc.rotation.y = Math.sin(this.elapsedTime * 2.2) * 0.14;
      }
    }
    for (let i = this.pocketDrones.length - 1; i >= 0; i--) {
      const pd = this.pocketDrones[i];
      pd.life -= dt;
      if (pd.life <= 0) {
        this.scene.remove(pd.mesh);
        this.pocketDrones.splice(i, 1);
        changed = true;
        continue;
      }
      const pose = computePocketDroneOrbitPose({
        droneIndex: i,
        totalDrones: Math.max(1, this.pocketDrones.length),
        centerX: pd.targetPos.x,
        centerZ: pd.targetPos.z,
        elapsedTime: this.elapsedTime,
      });
      pd.position.set(pose.x, pose.y + rcs * 2, pose.z);
      pd.yaw = pose.yaw;
      pd.mesh.position.copy(pd.position);
      pd.mesh.rotation.y = pd.yaw;

      // Stealth pocket recon reveals hidden enemy bunkers quietly within 220m
      for (const site of this.secretSites) {
        if (!site.revealed && !site.destroyed) {
          if (Math.hypot(pd.position.x - site.position[0], pd.position.z - site.position[2]) <= 220) {
            site.revealed = true;
            const rig = this.batteries.secretSites.find((r) => r.id === site.id);
            if (rig) rig.beaconMesh.visible = true;
          }
        }
      }
    }
    if (changed) {
      this.emitHud();
    }
  }

  private updateForeignNationsAndInsurgency(dt: number): void {
    // 1. Foreign nations at war fire doctrine-guided missile volleys bound strictly by finite SAM magazines
    this.foreignSamTimer -= dt;
    if (this.foreignSamTimer <= 0) {
      this.foreignSamTimer = 3.2;
      const warNations = this.nations.filter((n) => n.atWar);
      if (warNations.length > 0 && this.ewJamTimer <= 0) {
        const wn = warNations[this.frameTick % warNations.length];
        const tState = this.nationTacticalStates[wn.id];
        const rig = this.batteries.extensions.nations.find((r) => r.id === wn.id);
        const allSamMuzzles = rig ? [...rig.samMuzzles, ...rig.secondarySamMuzzles] : [];
        if (allSamMuzzles.length > 0 && (!tState || tState.samAmmoLoaded > 0)) {
          const salvoPlan = selectDoctrineMissileTarget({
            battlePhase: tState?.battlePhase ?? 'sead_strike',
            tier: wn.tier,
            militaryPower: wn.militaryPower,
            samBatteries: this.batteries.extensions.airDefenseBatteries.map((b) => ({
              x: b.worldPos.x,
              z: b.worldPos.z,
            })),
            playerArmor: this.tanks
              .filter((t) => t.faction === 'ally' && t.alive)
              .map((t) => ({ x: t.position.x, z: t.position.z })),
            carrierDeckPos: {
              x: this.batteries.carrierDeckOrigin.x,
              z: this.batteries.carrierDeckOrigin.z,
            },
            hqPos: { x: 0, z: 24 },
            basePos: { x: FORTIFIED_TRAINING_BASE.centerX, z: FORTIFIED_TRAINING_BASE.centerZ },
            waveIndex: this.foreignSalvoWaveIdx++,
          });

          const origin = new THREE.Vector3();
          const requestedCap = Math.min(salvoPlan.length, wn.tier === 'superpower' ? 6 : 3);
          const ammoRes = tState
            ? consumeLauncherAmmo(tState.samAmmoLoaded, requestedCap)
            : { firedCount: requestedCap, remaining: 0, needsResupply: false };
          if (tState) tState.samAmmoLoaded = ammoRes.remaining;

          for (let s = 0; s < ammoRes.firedCount; s++) {
            const item = salvoPlan[s];
            const muz = allSamMuzzles[s % allSamMuzzles.length];
            const p = this.acquireProjectile(true, true);
            if (!p || !muz) break;
            muz.getWorldPosition(origin);
            const flightTime = (2.85 + s * 0.22) / Math.max(0.7, item.speedMult);
            const g = 14.5;
            p.active = true;
            p.fromEnemy = true;
            p.isMissile = true;
            p.enemyKind = item.kind;
            p.position.copy(origin);
            p.velocity.set(
              (item.targetX - origin.x) / flightTime,
              0.5 * g * flightTime + (item.targetY - origin.y) / flightTime,
              (item.targetZ - origin.z) / flightTime,
            );
            p.targetSpeed = p.velocity.length();
            p.damage = 7.5 * wn.militaryPower * item.damageMult;
            p.blastRadius =
              item.kind === 'thermobaric' || item.kind === 'orbital_strike'
                ? 18
                : item.kind === 'emp_asat'
                ? 22
                : 9.0;
            p.homing = false;
            p.coldTimer = 0;
            p.turnRate = 0;
            p.targetEnemyId = null;
            p.targetWorldPos = null;
            p.life = 8.2;
            p.smokeTimer = 0;
            p.mesh.position.copy(origin);
            p.mesh.scale.setScalar(
              item.kind === 'orbital_strike' || item.kind === 'thermobaric'
                ? 1.85
                : item.kind === 'hypersonic'
                ? 1.45
                : 1.0,
            );
            p.mesh.lookAt(_vecC.copy(origin).add(p.velocity));
            p.mesh.visible = true;
            this.fx.spawnLaunchPlume(origin, true);
          }
          if (ammoRes.firedCount > 0 && wn.strategicMissilesReady > 0) {
            wn.strategicMissilesReady = Math.max(0, wn.strategicMissilesReady - 1);
          }
        }
      }
    }

    // 2. Urban ISIS blocks deploy insurgent fighters ONLY when conflict involves ISIS/nations/secret sites (never for pure embassy clashes)
    const anyIsisEligibleConflict =
      this.nations.some((n) => n.atWar) ||
      this.secretSites.some((s) => s.revealed || s.destroyed) ||
      this.isisBlocks.some((b) => b.hp < b.maxHp);
    this.isisInsurgentTimer -= dt;
    if (this.isisInsurgentTimer <= 0 && anyIsisEligibleConflict) {
      this.isisInsurgentTimer = 6.2;
      const standingBlocks = this.isisBlocks.filter((b) => !b.destroyed);
      const enemyCount = this.groundUnits.filter((u) => u.faction === 'enemy' && u.alive).length;
      if (standingBlocks.length > 0 && enemyCount < MAX_ENEMY_SOLDIERS) {
        const blk = standingBlocks[this.frameTick % standingBlocks.length];
        const safe = resolveCircleObstacleCollision(
          blk.position.x + (Math.random() - 0.5) * 10,
          blk.position.z + 7.5,
          0.9,
          this.effectiveWorldObstacles,
        );
        this.spawnGroundSoldier(
          'enemy',
          Math.random() > 0.7 ? 'sniper' : 'infantry',
          new THREE.Vector3(safe.x, 0.04, safe.z),
          false,
          null,
          Math.random() < 0.35,
          false,
          'iraq_army',
          false,
          null,
          true,
          resolveEnemyProfileForContext('isis_block'),
        );
      }
    }
  }

  private updateConvoyPlayer(dt: number): void {
    const turnSpeed = 2.0;
    let dYaw = -this.virtualSlew.x * turnSpeed * dt;
    let dPitch = this.virtualSlew.y * turnSpeed * dt;
    if (this.keysHeld.has('ArrowLeft')) dYaw += turnSpeed * dt;
    if (this.keysHeld.has('ArrowRight')) dYaw -= turnSpeed * dt;
    if (this.keysHeld.has('ArrowUp')) dPitch += turnSpeed * dt * 0.7;
    if (this.keysHeld.has('ArrowDown')) dPitch -= turnSpeed * dt * 0.7;
    this.targetYaw += dYaw;
    this.targetPitch = THREE.MathUtils.clamp(this.targetPitch + dPitch, -0.25, 0.7);
    const smooth = 1 - Math.exp(-12 * dt);
    this.aimYaw = THREE.MathUtils.lerp(this.aimYaw, this.targetYaw, smooth);
    this.aimPitch = THREE.MathUtils.lerp(this.aimPitch, this.targetPitch, smooth);

    let drive = this.walkInput.y;
    let steer = this.walkInput.x;
    if (this.keysHeld.has('KeyW')) drive += 1;
    if (this.keysHeld.has('KeyS')) drive -= 1;
    if (this.keysHeld.has('KeyD')) steer += 1;
    if (this.keysHeld.has('KeyA')) steer -= 1;

    if (Math.abs(drive) > 0.1 || Math.abs(steer) > 0.1) {
      this.convoyDriveMode = 'manual';
    }

    if (this.convoyDriveMode === 'chauffeur') {
      if (this.convoyDestination !== this.convoyWaypointNation) {
        this.convoyWaypointNation = this.convoyDestination;
        this.convoyWaypointIdx = 0;
      }
      const finalTarget =
        this.convoyDestination === 'home'
          ? new THREE.Vector3(...CONVOY_PARK_HOME_POS)
          : new THREE.Vector3(...getNationSpec(this.convoyDestination).welcomeGatePos);

      // Steer sequentially along exterior boulevards -> perimeter gate -> South Royal Palace Plaza
      const targetPt = finalTarget.clone();
      if (this.convoyDestination !== 'home') {
        const destSpec = getNationSpec(this.convoyDestination);
        const wps = getNationConvoyWaypoints(destSpec);
        while (
          this.convoyWaypointIdx < wps.length - 1 &&
          Math.hypot(
            this.convoyPos.x - wps[this.convoyWaypointIdx][0],
            this.convoyPos.z - wps[this.convoyWaypointIdx][2],
          ) < 16
        ) {
          this.convoyWaypointIdx++;
        }
        const activeWp = wps[this.convoyWaypointIdx] ?? destSpec.welcomeGatePos;
        targetPt.set(activeWp[0], activeWp[1], activeWp[2]);

        if (this.convoyWaypointIdx === 0) {
          if (this.convoyPos.z > -18 && Math.abs(this.convoyPos.x) < 28) {
            targetPt.set(0, 0.04, -26);
          } else if (finalTarget.z > 760 && this.convoyPos.z < 770) {
            targetPt.set(100, 0.04, Math.max(this.convoyPos.z + 55, 775));
          } else if (
            finalTarget.x < -500 &&
            finalTarget.z >= -420 &&
            finalTarget.z <= 760 &&
            this.convoyPos.x > -480
          ) {
            targetPt.set(-485, 0.04, Math.min(this.convoyPos.z, -28));
          } else if (finalTarget.z < -40 && this.convoyPos.z > -20 && Math.abs(this.convoyPos.x) > 8) {
            targetPt.set(0, 0.04, -26);
          }
        }
      }

      const dx = targetPt.x - this.convoyPos.x;
      const dz = targetPt.z - this.convoyPos.z;
      const dist = Math.hypot(dx, dz);
      const finalDist = Math.hypot(finalTarget.x - this.convoyPos.x, finalTarget.z - this.convoyPos.z);
      if (finalDist > 6.5 && dist > 1.0) {
        const desiredYaw = Math.atan2(-dx, -dz);
        let diff = desiredYaw - this.convoyYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.convoyYaw += THREE.MathUtils.clamp(diff, -2.1 * dt, 2.1 * dt);
        this.convoySpeed = THREE.MathUtils.lerp(this.convoySpeed, Math.min(34, finalDist * 0.9 + 8), dt * 2.5);
        const step = computeObstacleAwareStep({
          x: this.convoyPos.x,
          z: this.convoyPos.z,
          destX: targetPt.x,
          destZ: targetPt.z,
          speed: this.convoySpeed,
          dt,
          radius: 2.6,
          obstacles: this.effectiveWorldObstacles,
        });
        this.convoyPos.set(
          THREE.MathUtils.clamp(step.x, WORLD_PLAYABLE_BOUNDS.minX + 8, WORLD_PLAYABLE_BOUNDS.maxX - 8),
          0.04,
          THREE.MathUtils.clamp(step.z, WORLD_PLAYABLE_BOUNDS.minZ + 8, WORLD_PLAYABLE_BOUNDS.maxZ - 8),
        );
        if (step.moved && (Math.abs(step.dirX) > 0.01 || Math.abs(step.dirZ) > 0.01)) {
          this.convoyYaw = Math.atan2(-step.dirX, -step.dirZ);
        }
        this.aimYaw = this.targetYaw = THREE.MathUtils.lerp(this.aimYaw, this.convoyYaw, dt * 3.0);
      } else {
        this.convoySpeed = THREE.MathUtils.lerp(this.convoySpeed, 0, dt * 5);
      }
    } else {
      if (Math.abs(steer) > 0.05) {
        this.convoyYaw -= steer * 1.65 * dt;
      }
      const targetSpd = drive * 36;
      this.convoySpeed = THREE.MathUtils.lerp(this.convoySpeed, targetSpd, dt * 4.5);
      if (Math.abs(this.convoySpeed) > 0.25) {
        const vx = -Math.sin(this.convoyYaw) * this.convoySpeed * dt;
        const vz = -Math.cos(this.convoyYaw) * this.convoySpeed * dt;
        const nextX = THREE.MathUtils.clamp(
          this.convoyPos.x + vx,
          WORLD_PLAYABLE_BOUNDS.minX + 8,
          WORLD_PLAYABLE_BOUNDS.maxX - 8,
        );
        const nextZ = THREE.MathUtils.clamp(
          this.convoyPos.z + vz,
          WORLD_PLAYABLE_BOUNDS.minZ + 8,
          WORLD_PLAYABLE_BOUNDS.maxZ - 8,
        );
        const safe = resolveSweptCircleObstacleStep(
          this.convoyPos.x,
          this.convoyPos.z,
          nextX,
          nextZ,
          2.5,
          this.effectiveVehicleObstacles,
        );
        this.convoyPos.set(safe.x, 0.04, safe.z);
      }
    }

    // Lead Tahoe = Commander's SUV; other 4 Tahoes & 3 Escort Humvees follow smoothly in armored presidential motorcade!
    const fwdX = -Math.sin(this.convoyYaw);
    const fwdZ = -Math.cos(this.convoyYaw);
    const rightX = Math.cos(this.convoyYaw);
    const rightZ = -Math.sin(this.convoyYaw);

    if (this.convoyTahoes[0]) {
      const lead = this.convoyTahoes[0];
      lead.position.copy(this.convoyPos);
      lead.yaw = this.convoyYaw;
      lead.rig.group.position.copy(lead.position);
      lead.rig.group.rotation.y = lead.yaw;
      for (const w of lead.rig.wheels) w.rotation.x -= this.convoySpeed * dt * 1.8;
    }

    const tahoeOffsets: Array<[number, number]> = [
      [-4.6, -7.8],
      [4.6, -7.8],
      [-4.6, -15.6],
      [4.6, -15.6],
    ];
    for (let i = 1; i < this.convoyTahoes.length; i++) {
      const tv = this.convoyTahoes[i];
      const [ox, oz] = tahoeOffsets[i - 1] ?? [0, -8 * i];
      const tx = this.convoyPos.x + rightX * ox + fwdX * oz;
      const tz = this.convoyPos.z + rightZ * ox + fwdZ * oz;
      const step = computeObstacleAwareStep({
        x: tv.position.x,
        z: tv.position.z,
        destX: tx,
        destZ: tz,
        speed: Math.max(14, Math.abs(this.convoySpeed) + 8),
        dt,
        radius: 2.2,
        obstacles: this.effectiveWorldObstacles,
      });
      tv.position.set(step.x, 0.04, step.z);
      tv.yaw = THREE.MathUtils.lerp(tv.yaw, this.convoyYaw, dt * 4.5);
      tv.rig.group.position.copy(tv.position);
      tv.rig.group.rotation.y = tv.yaw;
      if (step.moved) {
        for (const w of tv.rig.wheels) w.rotation.x -= Math.abs(this.convoySpeed) * dt * 1.6;
      }
    }

    const humveeOffsets: Array<[number, number]> = [
      [-5.6, 8.8],
      [5.6, 8.8],
      [0, -23.5],
    ];
    for (let i = 0; i < this.convoyHumvees.length; i++) {
      const hm = this.convoyHumvees[i];
      const [ox, oz] = humveeOffsets[i] ?? [0, 9];
      const hx = this.convoyPos.x + rightX * ox + fwdX * oz;
      const hz = this.convoyPos.z + rightZ * ox + fwdZ * oz;
      const step = computeObstacleAwareStep({
        x: hm.position.x,
        z: hm.position.z,
        destX: hx,
        destZ: hz,
        speed: Math.max(15, Math.abs(this.convoySpeed) + 9),
        dt,
        radius: 2.2,
        obstacles: this.effectiveWorldObstacles,
      });
      hm.position.set(step.x, 0.04, step.z);
      hm.yaw = THREE.MathUtils.lerp(hm.yaw, this.convoyYaw, dt * 4.5);
      hm.rig.group.position.copy(hm.position);
      hm.rig.group.rotation.y = hm.yaw;
      if (step.moved) {
        for (const w of hm.rig.wheels) w.rotation.x -= Math.abs(this.convoySpeed) * dt * 1.8;
      }
    }

    // Check President Welcome near any peaceful foreign nation's Presidential Palace
    this.activePresidentNation = findClosestPeacefulPresidentInRange({
      playerX: this.convoyPos.x,
      playerZ: this.convoyPos.z,
      nations: this.nations,
      maxDist: 64,
    });

    this.playerPos.set(this.convoyPos.x, 2.2, this.convoyPos.z);
    const camDist = 11.5;
    this.camPos.set(
      this.convoyPos.x + Math.sin(this.aimYaw) * camDist,
      3.85 + Math.sin(this.aimPitch) * 3.5,
      this.convoyPos.z + Math.cos(this.aimYaw) * camDist,
    );
    this.camera.position.copy(this.camPos);
    this.camLook.set(
      this.convoyPos.x - Math.sin(this.aimYaw) * 18,
      2.1 + Math.sin(this.aimPitch) * 6,
      this.convoyPos.z - Math.cos(this.aimYaw) * 18,
    );
    this.camera.lookAt(this.camLook);
  }

  private updateSubmarinePassive(dt: number): void {
    const subRig = this.batteries?.extensions?.scenery?.submarine;
    if (!subRig) return;
    const prevReady = this.submarine.missilesReady;
    this.submarine = stepNuclearSubmarine({
      state: this.submarine,
      throttle: 0,
      steer: 0,
      diveInput:
        this.subDiveAutoTarget !== null
          ? this.subDiveAutoTarget > this.submarine.depth
            ? 1
            : -1
          : 0,
      dt,
    });
    if (this.subDiveAutoTarget !== null && Math.abs(this.submarine.depth - this.subDiveAutoTarget) < 0.4) {
      this.subDiveAutoTarget = null;
    }
    subRig.group.position.set(this.submarine.x, -this.submarine.depth, this.submarine.z);
    subRig.group.rotation.set(0, this.submarine.yaw, 0);
    subRig.propeller.rotation.z += dt * 3.5;
    subRig.periscopeGroup.position.y = this.submarine.depth <= 10 ? 8.4 : 4.2;
    subRig.wakeRing.visible = this.submarine.depth < 3.2;
    subRig.wakeRing.scale.setScalar(1 + Math.sin(this.elapsedTime * 2.2) * 0.08);
    subRig.sonarRing.rotation.z += dt * 0.65;
    subRig.sonarRing.scale.setScalar(1 + ((this.elapsedTime * 0.55) % 1) * 1.4);
    if (prevReady !== this.submarine.missilesReady) {
      this.emitHud();
    }
  }

  private updateSubmarinePlayer(dt: number): void {
    const turnSpeed = 2.0;
    let dYaw = -this.virtualSlew.x * turnSpeed * dt;
    let dPitch = this.virtualSlew.y * turnSpeed * dt;
    if (this.keysHeld.has('ArrowLeft')) dYaw += turnSpeed * dt;
    if (this.keysHeld.has('ArrowRight')) dYaw -= turnSpeed * dt;
    if (this.keysHeld.has('ArrowUp')) dPitch += turnSpeed * dt * 0.7;
    if (this.keysHeld.has('ArrowDown')) dPitch -= turnSpeed * dt * 0.7;
    this.targetYaw += dYaw;
    this.targetPitch = THREE.MathUtils.clamp(this.targetPitch + dPitch, -0.45, 0.55);
    const smooth = 1 - Math.exp(-10 * dt);
    this.aimYaw = THREE.MathUtils.lerp(this.aimYaw, this.targetYaw, smooth);
    this.aimPitch = THREE.MathUtils.lerp(this.aimPitch, this.targetPitch, smooth);

    let throttle = this.walkInput.y;
    let steer = this.walkInput.x;
    if (this.keysHeld.has('KeyW')) throttle += 1;
    if (this.keysHeld.has('KeyS')) throttle -= 1;
    if (this.keysHeld.has('KeyD')) steer += 1;
    if (this.keysHeld.has('KeyA')) steer -= 1;

    let diveInput = 0;
    if (this.keysHeld.has('KeyE')) {
      diveInput = 1;
      this.subDiveAutoTarget = null;
    } else if (this.keysHeld.has('KeyQ')) {
      diveInput = -1;
      this.subDiveAutoTarget = null;
    } else if (this.subDiveAutoTarget !== null) {
      diveInput = this.subDiveAutoTarget > this.submarine.depth ? 1 : -1;
      if (Math.abs(this.submarine.depth - this.subDiveAutoTarget) < 0.35) {
        this.subDiveAutoTarget = null;
        diveInput = 0;
      }
    }

    this.submarine = stepNuclearSubmarine({
      state: this.submarine,
      throttle: THREE.MathUtils.clamp(throttle, -1, 1),
      steer: THREE.MathUtils.clamp(steer, -1, 1),
      diveInput,
      dt,
    });

    const subRig = this.batteries?.extensions?.scenery?.submarine;
    if (subRig) {
      subRig.group.position.set(this.submarine.x, -this.submarine.depth, this.submarine.z);
      subRig.group.rotation.set(0, this.submarine.yaw, 0);
      subRig.propeller.rotation.z += dt * (3.5 + Math.abs(throttle) * 14);
      subRig.periscopeGroup.position.y = this.submarine.depth <= 10 ? 8.4 : 4.2;
      subRig.wakeRing.visible = this.submarine.depth < 3.2;
      subRig.wakeRing.scale.setScalar(1 + Math.sin(this.elapsedTime * 2.5) * 0.1);
      subRig.sonarRing.rotation.z += dt * 0.8;
      subRig.sonarRing.scale.setScalar(1 + ((this.elapsedTime * 0.65) % 1) * 1.5);
    }

    const fwdX = -Math.sin(this.submarine.yaw);
    const fwdZ = -Math.cos(this.submarine.yaw);
    const camYaw = this.submarine.yaw + (this.aimYaw - this.submarine.yaw) * 0.35;
    const camDist = 42;
    const camHeight = this.submarine.submerged ? 10 : 18;
    const camY = Math.max(-24, -this.submarine.depth + camHeight - Math.sin(this.aimPitch) * 12);
    this.camera.position.set(
      this.submarine.x + Math.sin(camYaw) * camDist,
      camY,
      this.submarine.z + Math.cos(camYaw) * camDist,
    );
    this.camera.lookAt(
      this.submarine.x + fwdX * 14,
      -this.submarine.depth + 3.2,
      this.submarine.z + fwdZ * 14,
    );
    this.playerPos.set(this.submarine.x, Math.max(1.72, -this.submarine.depth + 4), this.submarine.z);
    if (this.scene.fog instanceof THREE.Fog) {
      if (this.submarine.submerged) {
        this.scene.fog.color.setHex(0x04243b);
        this.scene.fog.near = 25;
        this.scene.fog.far = 360;
      } else {
        this.scene.fog.near = 220;
        this.scene.fog.far = 2800;
      }
    }
  }

  private updateBridgeTraffic(dt: number): void {
    const scenery = this.batteries?.extensions?.scenery;
    if (!scenery) return;
    this.bridgeTrafficT += dt;
    const inst = scenery.bridgeTrafficInst;
    const dummy = this._paradeDummy;
    let instanceIdx = 0;
    for (let bi = 0; bi < scenery.bridges.length; bi++) {
      const rig = scenery.bridges[bi];
      const runtime = this.bridges[bi];
      const broken = Boolean(runtime?.destroyed || rig.destroyed);
      for (let lane = 0; lane < 2; lane++) {
        if (instanceIdx >= inst.count) break;
        if (broken) {
          dummy.position.set(rig.spec.x, -8, rig.spec.z);
          dummy.scale.set(0.01, 0.01, 0.01);
          dummy.updateMatrix();
          inst.setMatrixAt(instanceIdx, dummy.matrix);
          instanceIdx++;
          continue;
        }
        const halfLen = rig.spec.length * 0.44;
        const speed = lane === 0 ? 11 : -11;
        const raw =
          (((this.bridgeTrafficT * speed + bi * 7 + lane * 15) % (halfLen * 2)) + halfLen * 2) %
          (halfLen * 2);
        const along = raw - halfLen;
        const lat = lane === 0 ? -2.4 : 2.4;
        const cosY = Math.cos(rig.spec.yaw);
        const sinY = Math.sin(rig.spec.yaw);
        const wx = rig.spec.x + along * cosY + lat * sinY;
        const wz = rig.spec.z - along * sinY + lat * cosY;
        dummy.position.set(wx, 2.25, wz);
        dummy.rotation.set(0, rig.spec.yaw + (lane === 0 ? Math.PI * 0.5 : -Math.PI * 0.5), 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        inst.setMatrixAt(instanceIdx, dummy.matrix);
        instanceIdx++;
      }
    }
    if (instanceIdx > 0) {
      inst.instanceMatrix.needsUpdate = true;
    }
  }

  private updateTankPlayer(dt: number): void {
    if (!this.playerTankRig) return;

    const turnSpeed = this.isZoomed ? 1.15 : 2.1;
    let dYaw = -this.virtualSlew.x * turnSpeed * dt;
    let dPitch = this.virtualSlew.y * turnSpeed * dt;
    if (this.keysHeld.has('ArrowLeft')) dYaw += turnSpeed * dt;
    if (this.keysHeld.has('ArrowRight')) dYaw -= turnSpeed * dt;
    if (this.keysHeld.has('ArrowUp')) dPitch += turnSpeed * dt * 0.7;
    if (this.keysHeld.has('ArrowDown')) dPitch -= turnSpeed * dt * 0.7;

    this.targetYaw += dYaw;
    this.targetPitch = THREE.MathUtils.clamp(this.targetPitch + dPitch, -0.22, 0.75);
    const smooth = 1 - Math.exp(-14 * dt);
    this.aimYaw = THREE.MathUtils.lerp(this.aimYaw, this.targetYaw, smooth);
    this.aimPitch = THREE.MathUtils.lerp(this.aimPitch, this.targetPitch, smooth);

    let drive = this.walkInput.y;
    let steer = this.walkInput.x;
    if (this.keysHeld.has('KeyW')) drive += 1;
    if (this.keysHeld.has('KeyS')) drive -= 1;
    if (this.keysHeld.has('KeyD')) steer += 1;
    if (this.keysHeld.has('KeyA')) steer -= 1;

    if (Math.abs(steer) > 0.05) {
      this.playerTankHullYaw -= steer * 1.45 * dt;
    }

    if (Math.abs(drive) > 0.05) {
      const speed = PLAYER_TANK_CONFIG.speed * drive;
      const vx = -Math.sin(this.playerTankHullYaw) * speed * dt;
      const vz = -Math.cos(this.playerTankHullYaw) * speed * dt;
      const nextX = THREE.MathUtils.clamp(
        this.playerTankPos.x + vx,
        WORLD_PLAYABLE_BOUNDS.minX + 6,
        WORLD_PLAYABLE_BOUNDS.maxX - 4,
      );
      const nextZ = THREE.MathUtils.clamp(
        this.playerTankPos.z + vz,
        WORLD_PLAYABLE_BOUNDS.minZ + 6,
        WORLD_PLAYABLE_BOUNDS.maxZ - 6,
      );
      const fenceHit = checkElectricFenceCollision(nextX, nextZ, 2.2);
      if (fenceHit.blocked) {
        this.playerTankPos.x = fenceHit.safeX;
        this.playerTankPos.z = fenceHit.safeZ;
        this.fx.spawnElectricSparks(new THREE.Vector3(fenceHit.safeX, 1.5, fenceHit.safeZ));
      } else {
        const safe = resolveSweptCircleObstacleStep(
          this.playerTankPos.x,
          this.playerTankPos.z,
          nextX,
          nextZ,
          3.3,
          this.effectiveVehicleObstacles,
        );
        this.playerTankPos.x = safe.x;
        this.playerTankPos.z = safe.z;
      }
      for (const w of this.playerTankRig.wheels) {
        w.rotation.x -= speed * dt * 1.8;
      }
    }

    if (this.playerTankHp < PLAYER_TANK_CONFIG.maxHp * 0.65 && Math.random() < dt * 3.5) {
      const severe = this.playerTankHp < PLAYER_TANK_CONFIG.maxHp * 0.35;
      this.fx.spawnSmokePuff(
        _vecA.set(this.playerTankPos.x, 1.9, this.playerTankPos.z + 1.2),
        severe ? 0x1f2228 : 0x6b7280,
        severe ? 1.3 : 0.85,
        severe ? 4.2 : 3.2,
        1.2,
        severe ? 0.65 : 0.42,
        1.1,
        1.8,
      );
    }

    this.playerPos.set(this.playerTankPos.x, 2.6, this.playerTankPos.z);
    this.playerTankRig.group.position.copy(this.playerTankPos);
    this.playerTankRig.group.rotation.y = this.playerTankHullYaw;

    this.playerTankTurretYaw = this.aimYaw;
    this.playerTankBarrelPitch = THREE.MathUtils.clamp(this.aimPitch, -0.08, 0.55);
    this.playerTankRig.turret.rotation.y = this.playerTankTurretYaw - this.playerTankHullYaw;
    this.playerTankRig.barrelPivot.rotation.x = this.playerTankBarrelPitch;

    const camDist = this.isZoomed ? 4.6 : 9.2;
    const orbitPitch = THREE.MathUtils.clamp(this.aimPitch * 0.45, -0.12, 0.32);
    const shake = this.trauma * this.trauma * 0.25;
    const pivotX = this.playerTankPos.x;
    const pivotY = this.playerTankPos.y + 2.2;
    const pivotZ = this.playerTankPos.z;
    this.camPos.set(
      pivotX + Math.sin(this.aimYaw) * Math.cos(orbitPitch) * camDist + (Math.random() - 0.5) * shake,
      Math.max(1.55, pivotY + 1.65 - Math.sin(orbitPitch) * camDist * 0.65 + (Math.random() - 0.5) * shake),
      pivotZ + Math.cos(this.aimYaw) * Math.cos(orbitPitch) * camDist + (Math.random() - 0.5) * shake,
    );
    this.camera.position.copy(this.camPos);

    _vecA.set(
      -Math.sin(this.aimYaw) * Math.cos(this.aimPitch),
      Math.sin(this.aimPitch),
      -Math.cos(this.aimYaw) * Math.cos(this.aimPitch),
    );
    this.camLook.set(pivotX, pivotY + 0.35, pivotZ).addScaledVector(_vecA, 22);
    this.camera.lookAt(this.camLook);

    if (this.fireHeld) {
      this.firePlayerTankWeapons();
    }
  }

  private firePlayerTankWeapons(): void {
    if (!this.playerTankRig) return;
    if (this.nukeTargetingActive) {
      this.fireHeld = false;
      this.launchNuclearStrike();
      return;
    }

    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    const aimPoint = _vecB.copy(this.camera.position).addScaledVector(fwd, 190);
    const muz = new THREE.Vector3();
    this.playerTankRig.muzzle.getWorldPosition(muz);

    if (this.playerTankCannonCd <= 0) {
      this.playerTankCannonCd = PLAYER_TANK_CONFIG.cannonCooldown;
      const p = this.acquireProjectile(true, false, false);
      if (p) {
        const dir = aimPoint.clone().sub(muz).normalize();
        p.active = true;
        p.fromEnemy = false;
        p.isMissile = true;
        p.position.copy(muz);
        p.velocity.copy(dir).multiplyScalar(PLAYER_TANK_CONFIG.cannonSpeed);
        p.targetSpeed = PLAYER_TANK_CONFIG.cannonSpeed;
        p.damage = PLAYER_TANK_CONFIG.cannonDamage;
        p.blastRadius = PLAYER_TANK_CONFIG.cannonBlastRadius;
        p.homing = false;
        p.coldTimer = 0;
        p.turnRate = 0;
        p.targetEnemyId = null;
        p.targetWorldPos = null;
        p.life = 3.2;
        p.smokeTimer = 0;
        p.mesh.position.copy(muz);
        p.mesh.lookAt(_vecC.copy(muz).add(p.velocity));
        p.mesh.visible = true;
      }
      this.fx.spawnLaunchPlume(muz, false);
      this.audio.playTankCannon();
      this.trauma = Math.min(1, this.trauma + 0.28);
    }

    if (this.playerTankCoaxCd <= 0) {
      this.playerTankCoaxCd = PLAYER_TANK_CONFIG.coaxCooldown;
      const p = this.acquireProjectile(false, false);
      if (p) {
        const coaxOrigin = muz.clone().add(new THREE.Vector3(0.25, 0.2, 0));
        const dir = aimPoint.clone().sub(coaxOrigin).normalize();
        p.active = true;
        p.fromEnemy = false;
        p.isMissile = false;
        p.position.copy(coaxOrigin);
        p.velocity.copy(dir).multiplyScalar(250);
        p.targetSpeed = 250;
        p.damage = PLAYER_TANK_CONFIG.coaxDamage;
        p.blastRadius = 2.5;
        p.homing = false;
        p.coldTimer = 0;
        p.turnRate = 0;
        p.targetEnemyId = null;
        p.targetWorldPos = null;
        p.life = 1.6;
        p.mesh.position.copy(coaxOrigin);
        p.mesh.lookAt(_vecC.copy(coaxOrigin).add(p.velocity));
        p.mesh.visible = true;
        this.audio.playRifleShot();
      }
    }
  }

  private updateAirPlayer(dt: number): void {
    if (!this.playerJetRig) {
      this.returnToGroundDefense();
      return;
    }
    const jetCfg = PLAYER_JET_CONFIGS[this.selectedJet];
    this.airCannonCooldown = Math.max(0, this.airCannonCooldown - dt);
    this.airMissileCooldown = Math.max(0, this.airMissileCooldown - dt);

    if (this.combatMode === 'landing') {
      if (this.carrierLandingStage === 'approach') {
        const entry = CARRIER_OPERATIONS.approachEntry;
        _vecA.set(entry[0], entry[1], entry[2]).sub(this.jetPos);
        const dist = _vecA.length();
        const stepSpeed = Math.min(dist, 98 * dt);
        if (dist > 0.01) {
          this.jetPos.addScaledVector(_vecA.normalize(), stepSpeed);
        }
        const targetYaw = Math.atan2(-(entry[0] - this.jetPos.x), -(entry[2] - this.jetPos.z));
        this.jetYaw = THREE.MathUtils.lerp(this.jetYaw, targetYaw, dt * 3.5);
        this.jetPitch = THREE.MathUtils.lerp(this.jetPitch, -0.06, dt * 3.5);
        this.jetRoll = THREE.MathUtils.lerp(this.jetRoll, 0, dt * 5.0);
        this.jetSpeed = 72;
        if (dist <= 24) {
          this.carrierLandingStage = 'glideslope';
        }
      } else {
        const step = computeCarrierApproachStep({
          x: this.jetPos.x,
          y: this.jetPos.y,
          z: this.jetPos.z,
          speed: this.jetSpeed,
          dt,
        });
        this.jetPos.set(step.x, step.y, step.z);
        this.jetYaw = THREE.MathUtils.lerp(this.jetYaw, step.yaw, dt * 4.5);
        this.jetPitch = THREE.MathUtils.lerp(this.jetPitch, step.pitch, dt * 4.5);
        this.jetRoll = THREE.MathUtils.lerp(this.jetRoll, 0, dt * 6.0);
        this.jetSpeed = step.speed;
        if (step.touchedDown) {
          this.fx.spawnSmokePuff(this.jetPos, 0xe2e8f0, 1.3, 3.8, 1.0, 0.55, 1.2, 0.8);
          this.audio.playTankCannon();
          this.returnToGroundDefense();
          return;
        }
      }
    } else if (this.combatMode === 'takeoff') {
      this.takeoffTimer -= dt;
      this.jetSpeed = THREE.MathUtils.lerp(this.jetSpeed, jetCfg.cruiseSpeed, dt * 1.6);
      // Catapult run along carrier deck first (2.2s -> 1.1s), then crisp climb over ocean
      this.jetPitch =
        this.takeoffTimer > 1.15
          ? THREE.MathUtils.lerp(this.jetPitch, 0.02, dt * 4)
          : THREE.MathUtils.lerp(this.jetPitch, 0.34, dt * 2.4);
      const fwd = new THREE.Vector3(
        -Math.sin(this.jetYaw) * Math.cos(this.jetPitch),
        Math.sin(this.jetPitch),
        -Math.cos(this.jetYaw) * Math.cos(this.jetPitch),
      ).normalize();
      this.jetPos.addScaledVector(fwd, this.jetSpeed * dt);
      if (this.jetPos.y < CARRIER_OPERATIONS.deckY) {
        this.jetPos.y = CARRIER_OPERATIONS.deckY;
      }
      if (this.takeoffTimer <= 0) {
        this.combatMode = 'air';
      }
    } else {
      let yawInput = -this.virtualSlew.x - this.walkInput.x;
      let pitchInput = this.virtualSlew.y + this.walkInput.y;
      if (this.keysHeld.has('KeyA') || this.keysHeld.has('ArrowLeft')) yawInput += 1;
      if (this.keysHeld.has('KeyD') || this.keysHeld.has('ArrowRight')) yawInput -= 1;
      if (this.keysHeld.has('KeyW') || this.keysHeld.has('ArrowUp')) pitchInput += 1;
      if (this.keysHeld.has('KeyS') || this.keysHeld.has('ArrowDown')) pitchInput -= 1;

      this.jetYaw += yawInput * jetCfg.turnRate * dt;
      this.jetPitch = THREE.MathUtils.clamp(this.jetPitch + pitchInput * 1.3 * dt, -0.58, 0.65);
      this.jetRoll = THREE.MathUtils.lerp(this.jetRoll, -yawInput * 0.72, dt * 4.5);
      this.jetSpeed = jetCfg.cruiseSpeed;

      const fwd = new THREE.Vector3(
        -Math.sin(this.jetYaw) * Math.cos(this.jetPitch),
        Math.sin(this.jetPitch),
        -Math.cos(this.jetYaw) * Math.cos(this.jetPitch),
      ).normalize();

      this.jetPos.addScaledVector(fwd, this.jetSpeed * dt);
      this.jetPos.y = THREE.MathUtils.clamp(this.jetPos.y, 18, 175);
      this.jetPos.x = THREE.MathUtils.clamp(this.jetPos.x, -360, 360);
      this.jetPos.z = THREE.MathUtils.clamp(this.jetPos.z, -380, 140);
    }

    const fwdDir = new THREE.Vector3(
      -Math.sin(this.jetYaw) * Math.cos(this.jetPitch),
      Math.sin(this.jetPitch),
      -Math.cos(this.jetYaw) * Math.cos(this.jetPitch),
    ).normalize();

    this.playerJetRig.group.position.copy(this.jetPos);
    this.playerJetRig.group.rotation.order = 'YXZ';
    this.playerJetRig.group.rotation.set(this.jetPitch, this.jetYaw, this.jetRoll);

    const pulse = 0.85 + Math.sin(this.elapsedTime * 34) * 0.2;
    for (const flame of this.playerJetRig.afterburners) {
      flame.scale.set(1, 1, pulse);
    }

    const camOffset = new THREE.Vector3(0, 3.6, 14.5).applyEuler(this.playerJetRig.group.rotation);
    this.camera.position.copy(this.jetPos).add(camOffset);
    this.camera.lookAt(_vecA.copy(this.jetPos).addScaledVector(fwdDir, 55));

    if (this.fireHeld && this.combatMode === 'air') {
      this.firePlayerJetWeapons();
    }
  }

  private updateEnemies(dt: number, radarRangeFactor: number): void {
    _projScreenMatrix.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
    _frustum.setFromProjectionMatrix(_projScreenMatrix);

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];

      if (e.hitFlashTimer > 0) {
        e.hitFlashTimer -= dt;
        if (e.hitFlashTimer <= 0 && !this.thermalActive) {
          for (const m of e.rig.bodyMeshes) {
            (m.material as THREE.MeshStandardMaterial).emissiveIntensity = 0;
          }
        }
      }

      if (e.crashing) {
        e.crashTimer += dt;
        e.velocity.y -= 24 * dt;
        e.position.addScaledVector(e.velocity, dt);
        e.rig.group.position.copy(e.position);
        e.rig.airframeGroup.rotation.z += e.crashSpin * dt;
        e.rig.airframeGroup.rotation.x = Math.min(1.1, e.rig.airframeGroup.rotation.x + dt * 1.4);

        if (Math.random() < 0.65) {
          this.fx.spawnSmokePuff(e.position, 0x2d3138, 1.8, 5.8, 1.4, 0.72, 2.2, 2.5);
        }

        if (e.position.y <= 1.8 || e.crashTimer >= 4.5) {
          e.position.y = Math.max(1.8, e.position.y);
          this.fx.spawnExplosion(e.position, 1.35, this.camera.position);
          this.audio.playExplosion(1.15);
          this.scene.remove(e.rig.group);
          this.enemies.splice(i, 1);
        }
        continue;
      }

      const cfg = ENEMY_CONFIGS[e.type];
      e.phase += dt;

      const targetCenter = _vecA.set(
        Math.sin(e.phase * 0.35) * 65 * e.orbitSign,
        THREE.MathUtils.lerp(cfg.minAltitude, cfg.maxAltitude, 0.5 + 0.35 * Math.sin(e.phase * 0.4)),
        -55 + Math.cos(e.phase * 0.25) * 35,
      );
      const desiredDir = targetCenter.sub(e.position).normalize();
      e.velocity.lerp(desiredDir.multiplyScalar(cfg.speed), dt * 1.4);
      e.position.addScaledVector(e.velocity, dt);

      e.rig.group.position.copy(e.position);
      e.rig.group.lookAt(_vecB.copy(e.position).add(e.velocity));
      for (const r of e.rig.rotors) {
        r.rotation.y += dt * 26;
      }

      e.rig.group.visible = _frustum.intersectsSphere(_cullSphere.set(e.position, 14));
      if (e.rig.group.visible) {
        e.rig.lod.update(this.camera);
      }

      const dx = e.position.x - this.playerPos.x;
      const dz = e.position.z - this.playerPos.z;
      const dist = Math.hypot(dx, dz);
      const bearing = Math.atan2(dx, -dz);
      const det = computeRadarDetection({
        enemyType: e.type,
        distance: dist,
        bearingRad: bearing,
        radarAngleRad: this.radarAngle,
        radarLevel: this.upgrades.radarLevel,
        previousStrength: e.radarStrength,
        dt,
        radarRangeFactor,
      });
      e.radarStrength = det.strength;
      e.canLockHoming = det.canLockHoming;

      if (
        !e.flybyPlayed &&
        dist < 58 &&
        (e.type === 'fighter' || e.type === 'stealth' || e.type === 'bomber')
      ) {
        e.flybyPlayed = true;
        this.audio.playJetFlyby();
      }

      if (this.ewJamTimer > 0 || this.truceTimer > 0) continue;

      e.attackTimer -= dt;
      if (e.attackTimer <= 0) {
        e.attackTimer = cfg.attackCooldown;
        e.windupTimer = cfg.windupDuration;
      }
      if (e.windupTimer > 0) {
        e.windupTimer -= dt;
        e.rig.telegraphRing.visible = true;
        e.rig.telegraphRing.lookAt(this.camera.position);
        if (e.windupTimer <= 0) {
          e.rig.telegraphRing.visible = false;
          this.spawnEnemyMissile(e);
        }
      }
    }
  }

  private syncSoldierBatchVisuals(): void {
    if (!this.soldierBatch) return;
    const t = this.elapsedTime * 2.4;
    const camX = this.camera.position.x;
    const camZ = this.camera.position.z;
    const lookDir = _vecA.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    const binoBoost = this.binocularStage >= 2;
    const detailLodSq = 115 * 115;
    const cullLodSq = Math.pow(Math.min(480, this.lodDistance * 1.8), 2);
    this.soldierBatch.beginFrame();
    for (const s of this.groundUnits) {
      if (s.rig !== null || !s.alive || s.detaineeStage === 'in_vehicle_transit') continue;
      const dx = s.position.x - camX;
      const dz = s.position.z - camZ;
      const distSq = dx * dx + dz * dz;
      const dot = distSq > 1 ? (dx * lookDir.x + dz * lookDir.z) / Math.sqrt(distSq) : 1;
      if (dot < -0.18 && distSq > 28 * 28) continue;
      const inBinoCone = binoBoost && distSq <= 2800 * 2800 && dot > 0.94;
      if (distSq > cullLodSq && !inBinoCone) continue;

      const nearDetail = distSq <= detailLodSq || inBinoCone;
      const showFlag = nearDetail && s.hasFlag;
      const flagWave = showFlag ? Math.sin(t * 2.5 + s.id) * 0.28 : 0;
      this.soldierBatch.pushUnit(
        s.faction,
        s.position.x,
        s.position.y,
        s.position.z,
        s.yaw,
        s.dying ? s.collapseProgress : 0,
        showFlag,
        flagWave,
        nearDetail ? s.crouchProgress : 0,
        s.branch,
        s.captureStatus,
        nearDetail && s.role === 'sniper',
        s.enemyProfile ?? 'isis',
        nearDetail,
      );
    }
    this.soldierBatch.commit();
  }

  private refreshActiveReserveAxisCache(): void {
    this._reserveAxisCacheTick = this.frameTick;
    const activePlayerPos = this.combatMode === 'tank' ? this.playerTankPos : this.playerPos;
    const warNationPosList = this.nations
      .filter((n) => n.atWar)
      .map((n) => {
        const wall = this.nationWalls.find((w) => w.nationId === n.id && !w.destroyed);
        if (wall) return { x: wall.cx, z: wall.cz };
        const pPos = getNationSpec(n.id).palacePos;
        return { x: pPos[0], z: pPos[2] };
      });
    const warEmbList = this.embassies
      .filter((e) => e.atWar)
      .map((e) => {
        const spec = EMBASSY_SPECS.find((s) => s.id === e.id);
        return spec ? { x: spec.position[0], z: spec.position[2] } : { x: 0, z: -120 };
      });
    const pt = resolveActiveBattlefrontTarget({
      playerX: activePlayerPos.x,
      playerZ: activePlayerPos.z,
      designatedTarget: this.designatedStrikeTarget,
      tankTargetPoint: this.tankTargetPoint ? { x: this.tankTargetPoint.x, z: this.tankTargetPoint.z } : null,
      enemyTanks: this.tanks.filter((t) => t.faction === 'enemy' && t.alive).map((t) => ({ x: t.position.x, z: t.position.z })),
      enemyMlrs: this.enemyMlrsUnits.filter((m) => m.alive).map((m) => ({ x: m.position.x, z: m.position.z })),
      enemySoldiers: this.groundUnits
        .filter((u) => u.faction === 'enemy' && u.alive && !u.dying && u.captureStatus === 'active')
        .map((u) => ({ x: u.position.x, z: u.position.z })),
      warNations: warNationPosList,
      warEmbassies: warEmbList,
      revealedSecretSites: this.secretSites
        .filter((s) => s.revealed && !s.destroyed)
        .map((s) => ({ x: s.position[0], z: s.position[2] })),
      isisBlocks: this.isisBlocks.filter((b) => !b.destroyed).map((b) => ({ x: b.position.x, z: b.position.z })),
    });
    this._cachedReserveAxis.set(pt[0], pt[1], pt[2]);
  }

  private resolveActiveReserveAxis(): THREE.Vector3 {
    if (this._reserveAxisCacheTick !== this.frameTick || this.screenState !== 'playing') {
      this.refreshActiveReserveAxisCache();
    }
    return this._cachedReserveAxis;
  }

  private updateCaptureSectors(dt: number): void {
    const camX = this.camera.position.x;
    const camZ = this.camera.position.z;
    for (let i = 0; i < this.captureSectors.length; i++) {
      const sector = this.captureSectors[i];
      if (!sector.captured) continue;
      const dx = sector.x - camX;
      const dz = sector.z - camZ;
      if (dx * dx + dz * dz <= 280 * 280) {
        const rig = this.batteries.extensions.captureSectorRigs[sector.id];
        if (rig) {
          rig.flagMesh.rotation.y = Math.sin(this.elapsedTime * 2.3 + i) * 0.25;
        }
      }
    }

    this.captureSectorTimer += dt;
    if (this.captureSectorTimer < 0.25) return;
    const stepDt = this.captureSectorTimer;
    this.captureSectorTimer = 0;

    const allies = this._aliveAlliesScratch;
    const enemies = this._aliveEnemiesScratch;
    allies.length = 0;
    enemies.length = 0;
    for (let j = 0; j < this.groundUnits.length; j++) {
      const u = this.groundUnits[j];
      if (!u.alive || u.dying) continue;
      if (u.faction === 'ally') allies.push(u);
      else if (u.captureStatus === 'active') enemies.push(u);
    }

    let capturedAny = false;
    for (let i = 0; i < this.captureSectors.length; i++) {
      const sector = this.captureSectors[i];
      const rig = this.batteries.extensions.captureSectorRigs[sector.id];

      if (sector.captured) {
        if (rig) {
          rig.ringMesh.visible = true;
          rig.ringMat.color.setHex(0x22c55e);
          rig.flagGroup.visible = true;
        }
        continue;
      }

      let eligibleToCapture = sector.kind === 'secret_site' || sector.kind === 'isis_block';
      if (sector.kind === 'nation' && sector.nationId) {
        const ns = this.nations.find((n) => n.id === sector.nationId);
        eligibleToCapture = Boolean(ns?.atWar || this.warDeclared);
      }

      const rSq = sector.radius * sector.radius;
      let alliedCount = 0;
      for (let j = 0; j < allies.length; j++) {
        const ax = allies[j].position.x - sector.x;
        const az = allies[j].position.z - sector.z;
        if (ax * ax + az * az <= rSq) alliedCount++;
      }
      let hostileCount = 0;
      for (let j = 0; j < enemies.length; j++) {
        const ex = enemies[j].position.x - sector.x;
        const ez = enemies[j].position.z - sector.z;
        if (ex * ex + ez * ez <= rSq) hostileCount++;
      }
      const pdx = this.playerPos.x - sector.x;
      const pdz = this.playerPos.z - sector.z;
      const playerInside =
        this.combatMode !== 'air' &&
        this.combatMode !== 'landing' &&
        pdx * pdx + pdz * pdz <= rSq;

      const step = stepCaptureSectorProgress({
        sector,
        alliedCount,
        hostileCount,
        playerInside,
        eligibleToCapture,
        dt: stepDt,
      });
      this.captureSectors[i] = step.nextSector;

      if (rig) {
        rig.ringMesh.visible = step.nextSector.captured || step.nextSector.progress > 0.5;
        rig.ringMat.color.setHex(step.nextSector.captured ? 0x22c55e : 0xf59e0b);
        rig.flagGroup.visible = step.nextSector.captured;
      }

      if (step.justCaptured) {
        capturedAny = true;
        this.credits += step.rewardCredits;
        this.score += step.rewardScore;
        this.updateBestScore();
        this.audio.playNegotiationSignal('truce');
        if (sector.kind === 'nation' && sector.nationId) {
          const nRig = this.batteries.extensions.nations.find((nr) => nr.id === sector.nationId);
          if (nRig && this.textures?.iraqiFlagTex) {
            const mat = nRig.flagMesh.material as THREE.MeshStandardMaterial;
            mat.map = this.textures.iraqiFlagTex;
            mat.needsUpdate = true;
          }
        }
      }
    }

    if (capturedAny) {
      this.emitHud();
    }
  }

  private allocSpatialBucket(): GroundSoldierUnit[] {
    let arr = this._spatialBucketPool[this._spatialPoolCursor];
    if (!arr) {
      arr = [];
      this._spatialBucketPool[this._spatialPoolCursor] = arr;
    } else {
      arr.length = 0;
    }
    this._spatialPoolCursor++;
    return arr;
  }

  private insertSpatialUnit(grid: Map<number, GroundSoldierUnit[]>, u: GroundSoldierUnit): void {
    const cx = Math.floor(u.position.x / 45) + 512;
    const cz = Math.floor(u.position.z / 45) + 512;
    const key = (cx << 10) | (cz & 1023);
    let bucket = grid.get(key);
    if (!bucket) {
      bucket = this.allocSpatialBucket();
      grid.set(key, bucket);
    }
    bucket.push(u);
  }

  private findNearestSoldierFromGrid(
    x: number,
    z: number,
    grid: Map<number, GroundSoldierUnit[]>,
    fallbackPool: GroundSoldierUnit[],
    maxScan: number,
  ): GroundSoldierUnit | null {
    const cx0 = Math.floor(x / 45) + 512;
    const cz0 = Math.floor(z / 45) + 512;
    const cellRadius = Math.min(4, Math.ceil(maxScan / 45));
    let best: GroundSoldierUnit | null = null;
    let bestSq = maxScan * maxScan;

    for (let dx = -cellRadius; dx <= cellRadius; dx++) {
      for (let dz = -cellRadius; dz <= cellRadius; dz++) {
        const key = ((cx0 + dx) << 10) | ((cz0 + dz) & 1023);
        const bucket = grid.get(key);
        if (!bucket) continue;
        for (let k = 0; k < bucket.length; k++) {
          const cand = bucket[k];
          if (!cand.alive || cand.dying) continue;
          const sx = cand.position.x - x;
          const sz = cand.position.z - z;
          const dSq = sx * sx + sz * sz;
          if (dSq < bestSq) {
            bestSq = dSq;
            best = cand;
          }
        }
      }
    }
    if (best || maxScan <= 180) return best;
    for (let k = 0; k < fallbackPool.length; k++) {
      const cand = fallbackPool[k];
      if (!cand.alive || cand.dying) continue;
      const sx = cand.position.x - x;
      const sz = cand.position.z - z;
      const dSq = sx * sx + sz * sz;
      if (dSq < bestSq) {
        bestSq = dSq;
        best = cand;
      }
    }
    return best;
  }

  private updateGroundSoldiers(dt: number): void {
    if (this.arrestOrderTimer > 0) {
      this.arrestOrderTimer = Math.max(0, this.arrestOrderTimer - dt);
    }

    this._spatialAllyBuckets.clear();
    this._spatialEnemyBuckets.clear();
    this._spatialPoolCursor = 0;
    const aliveEnemies = this._aliveEnemiesScratch;
    const aliveAllies = this._aliveAlliesScratch;
    aliveEnemies.length = 0;
    aliveAllies.length = 0;
    let waitingDetainee: GroundSoldierUnit | null = null;
    let cmdUnit: GroundSoldierUnit | null = null;

    for (let j = 0; j < this.groundUnits.length; j++) {
      const u = this.groundUnits[j];
      if (!u.alive || u.dying) continue;
      if (u.faction === 'enemy') {
        if (u.captureStatus === 'active') {
          aliveEnemies.push(u);
          this.insertSpatialUnit(this._spatialEnemyBuckets, u);
        } else if (!waitingDetainee && (u.detaineeStage === 'field_arrested' || u.captureStatus === 'surrendering')) {
          waitingDetainee = u;
        }
      } else {
        aliveAllies.push(u);
        this.insertSpatialUnit(this._spatialAllyBuckets, u);
        if (this.fieldCommanderUnitId !== null && u.id === this.fieldCommanderUnitId) {
          cmdUnit = u;
        }
      }
    }

    const activeAir = this.enemies.filter((e) => !e.crashing);
    const denseUnits = this.groundUnits.length > 26;
    const autoReserve = shouldMobilizeReserves(this.squadOrder, this.directReserveOrder);
    const isReserveActive = (s: GroundSoldierUnit) =>
      s.isReserve && (s.reserveDeployed || (!this.reservesMobilized && autoReserve));

    // Precompute frame-invariant tactical objectives once outside soldier loop
    const cachedAxis = this.resolveActiveReserveAxis();
    const activeSector = this.captureSectors.find(
      (sec) =>
        !sec.captured &&
        (sec.kind !== 'nation' ||
          this.nations.find((n) => n.id === sec.nationId)?.atWar ||
          this.warDeclared),
    );
    const designatedPt = resolveDesignatedTargetPoint({
      designatedTarget: this.designatedStrikeTarget,
      fallbackTarget: null,
    });
    const warNationsList = this.nations.filter((n) => n.atWar);
    const activeFronts = warNationsList.map((n) => {
      const sp = getNationSpec(n.id);
      return { id: n.id, x: sp.palacePos[0], z: sp.palacePos[2] };
    });
    const warNation = warNationsList[0];
    const warWall = warNation
      ? this.nationWalls.find((w) => w.nationId === warNation.id && !w.destroyed)
      : null;
    const insideOurEmb = isInsideOurEmbassy(this.playerPos.x, this.playerPos.z);

    let paradeSlotCounter = 0;
    const paradeContingentActive = !this.warDeclared && this.paradeActive;
    const paradeSlotLimit = 84;

    for (let i = this.groundUnits.length - 1; i >= 0; i--) {
      const s = this.groundUnits[i];

      if (s.dying) {
        s.collapseProgress = Math.min(1, s.collapseProgress + dt * 2.4);
        if (s.rig) {
          s.rig.group.rotation.x = -s.collapseProgress * (Math.PI / 2);
          s.rig.group.position.y = THREE.MathUtils.lerp(0.04, 0.22, s.collapseProgress);
        }
        if (s.collapseProgress >= 1) {
          s.lingerTimer += dt;
          if (s.lingerTimer >= 2.8) {
            if (s.rig) this.scene.remove(s.rig.group);
            this.groundUnits.splice(i, 1);
          }
        }
        continue;
      }

      if (!s.alive) continue;

      if (s.faction === 'enemy' && s.captureStatus === 'arrested') {
        if (s.detaineeStage === 'in_vehicle_transit') {
          if (s.rig) s.rig.group.visible = false;
          continue;
        }
        if (s.detaineeStage === 'cell_imprisoned') {
          s.crouchProgress = 0.15;
          if (s.rig) {
            s.rig.group.visible = true;
            s.rig.group.position.set(s.position.x, 0.24, s.position.z);
            s.rig.group.rotation.y = s.yaw;
            s.rig.torso.rotation.x = 0;
            if (s.rig.flagBanner) s.rig.flagBanner.visible = false;
          }
          continue;
        }
        if (s.detaineeStage === 'escorted_to_cell') {
          const slot = assignPrisonCellSlot(s.assignedCellIndex ?? s.id);
          const insidePr = s.position.z >= LUXURY_PRISON_SPEC.gateZ + 2.5;
          const targetX = insidePr ? slot.x : PRISON_ESCORT_ENTRY_POS[0];
          const targetZ = insidePr ? slot.z : PRISON_ESCORT_ENTRY_POS[2];
          const dx = targetX - s.position.x;
          const dz = targetZ - s.position.z;
          const dist = Math.hypot(dx, dz);
          if (insidePr && dist <= 1.1) {
            s.position.set(slot.x, 0.24, slot.z);
            s.yaw = slot.facingYaw;
            s.detaineeStage = 'cell_imprisoned';
            s.crouchProgress = 0.15;
            this.prisonInCellsCount++;
            this.emitHud();
          } else {
            const stepLen = Math.min(dist, 5.4 * dt);
            if (dist > 0.05) {
              s.position.x += (dx / dist) * stepLen;
              s.position.z += (dz / dist) * stepLen;
              s.position.y = 0.24;
              s.yaw = Math.atan2(-dx, -dz);
            }
            s.crouchProgress = 0.15;
            s.walkPhase += dt * 7.2;
          }
          if (s.rig) {
            s.rig.group.visible = true;
            s.rig.group.position.set(s.position.x, 0.24, s.position.z);
            s.rig.group.rotation.y = s.yaw;
            const swing = Math.sin(s.walkPhase) * 0.45;
            s.rig.leftLeg.rotation.x = swing;
            s.rig.rightLeg.rotation.x = -swing;
            if (s.rig.flagBanner) s.rig.flagBanner.visible = false;
          }
          continue;
        }
        s.detaineeStage = 'field_arrested';
        s.captureStatus = 'surrendering';
        s.crouchProgress = 0.85;
        if (s.rig) {
          s.rig.group.visible = true;
          s.rig.group.position.set(s.position.x, s.position.y - 0.34, s.position.z);
          s.rig.torso.rotation.x = 0.22;
          if (s.rig.flagBanner) s.rig.flagBanner.visible = false;
        }
        continue;
      }

      const unitReserveActive = isReserveActive(s);

      // Ceremonial Military Parade Column / Staging Ranks inside Parade Plaza (strictly non-deployed Reserve units)
      const branchMatchesParade =
        !paradeContingentActive ||
        this.paradeCustomConfig.branchFilter === 'all' ||
        s.branch === this.paradeCustomConfig.branchFilter;
      if (
        !this.warDeclared &&
        s.faction === 'ally' &&
        s.isReserve &&
        !unitReserveActive &&
        branchMatchesParade &&
        paradeSlotCounter < paradeSlotLimit
      ) {
        const slotIdx = paradeSlotCounter++;
        const pose = paradeContingentActive
          ? computeParadeUnitPose({
              slotIndex: slotIdx,
              totalSlots: paradeSlotLimit,
              mode: this.paradeMode,
              paradeTime: this.paradeTime,
              custom: this.paradeCustomConfig,
            })
          : computeParadeStagingPose({
              slotIndex: slotIdx,
              totalSlots: paradeSlotLimit,
            });
        s.position.set(pose.x, 0.04, pose.z);
        s.yaw = pose.yaw;
        s.crouchProgress = 0;
        if (pose.speed > 0.2) {
          s.walkPhase += dt * pose.speed * 1.4;
        }
        continue;
      }

      // Fast-path skip for stationary idle Mega-Base garrison soldiers
      if (
        s.faction === 'ally' &&
        s.isReserve &&
        !unitReserveActive &&
        Math.hypot(s.homeSlot.x - s.position.x, s.homeSlot.z - s.position.z) <= 1.8
      ) {
        continue;
      }

      const dest = _vecD.copy(s.position);
      let moveSpeed = 0;
      let targetCrouch = 0;
      let passingGate = false;

      const runAiNow = (s.id + this.frameTick) % 4 === 0 || s.aiDestX === undefined || s.mountedVehicleId !== undefined;

      if (!runAiNow) {
        dest.set(s.aiDestX!, 0.04, s.aiDestZ!);
        moveSpeed = s.aiMoveSpeed!;
        targetCrouch = s.aiTargetCrouch!;
        passingGate = Boolean(s.aiPassingGate);
      } else if (s.faction === 'ally') {
        if (s.mountedVehicleId !== undefined) {
          const hm = this.humvees.find((h) => h.id === s.mountedVehicleId && h.alive);
          if (hm) {
            const dismount = resolveReserveVehicleDismountPose({
              vehicleX: hm.position.x,
              vehicleZ: hm.position.z,
              targetX: cachedAxis.x,
              targetZ: cachedAxis.z,
              unitIndex: s.escortOrderIndex ?? s.id,
            });
            if (!dismount.shouldDismount) {
              s.position.set(hm.position.x + ((s.id % 2) - 0.5) * 0.6, 0.35, hm.position.z + 0.5);
              if (s.rig) s.rig.group.visible = false;
              continue;
            }
            s.mountedVehicleId = undefined;
            s.position.set(dismount.dismountX, 0.04, dismount.dismountZ);
          } else {
            s.mountedVehicleId = undefined;
          }
          if (s.rig) s.rig.group.visible = true;
        }

        if (s.isFieldCommander) {
          if (this.commanderOrder === 'hold_cover') {
            const barrier = findNearestCoverBarrier(s.position.x, s.position.z, 32);
            if (barrier) {
              dest.set(barrier.x, 0.04, barrier.z + 2.2);
              moveSpeed = s.position.distanceTo(dest) > 2.0 ? 7.6 : 0;
              targetCrouch = moveSpeed === 0 ? 1 : 0;
            } else {
              dest.copy(s.position);
              moveSpeed = 0;
              targetCrouch = 1;
            }
          } else {
            const wp = computeGateAwareWarWaypoint({
              unitX: s.position.x,
              unitZ: s.position.z,
              destX: cachedAxis.x,
              destZ: cachedAxis.z,
            });
            passingGate = wp.passingGate;
            const standOff = this.commanderOrder === 'secure_location' ? 18 : 26;
            if (s.position.distanceTo(cachedAxis) > standOff || passingGate) {
              dest.set(wp.x, 0.04, wp.z);
              moveSpeed = 8.6;
            } else {
              dest.copy(s.position);
              moveSpeed = 0;
            }
          }
        } else if (s.branch === 'commander') {
          dest.copy(s.homeSlot);
          moveSpeed = s.position.distanceTo(s.homeSlot) > 1.0 ? 4.2 : 0;
          s.yaw = Math.sin(this.elapsedTime * 0.7) * 0.55;
        } else if (s.branch === 'intl_intel') {
          if (waitingDetainee) {
            waitingDetainee.captureStatus = 'surrendering';
            waitingDetainee.detaineeStage = 'field_arrested';
            dest.copy(waitingDetainee.position);
            moveSpeed = s.position.distanceTo(waitingDetainee.position) > 3.2 ? 9.2 : 0;
          } else {
            dest.copy(s.homeSlot);
            moveSpeed = s.position.distanceTo(s.homeSlot) > 2.2 ? 5.6 : 0;
          }
        } else if (
          s.branch === 'presidential_guard' ||
          (!s.isReserve && !s.isBorderGuard && !s.isSleeper && this.squadOrder === 'follow' && !this.warDeclared)
        ) {
          dest.copy(s.homeSlot);
          moveSpeed = s.position.distanceTo(s.homeSlot) > 1.2 ? 4.8 : 0;
          if (moveSpeed === 0) {
            s.yaw = s.homeSlot.x < 0 ? -Math.PI * 0.12 : Math.PI * 0.12;
          }
        } else if (s.isBorderGuard) {
          dest.copy(s.homeSlot);
          moveSpeed = s.position.distanceTo(s.homeSlot) > 1.8 ? 5.2 : 0;
        } else if (s.isSleeper) {
          const embId = s.sleeperTargetEmbassy ?? 'ru_embassy';
          const spec = EMBASSY_SPECS.find((sp) => sp.id === embId) ?? EMBASSY_SPECS[1];
          const orbitAng = this.elapsedTime * 0.55 + s.id * 0.9;
          dest.set(
            spec.position[0] + Math.cos(orbitAng) * 18.5,
            0.04,
            spec.position[2] + Math.sin(orbitAng) * 15.5,
          );
          moveSpeed = 10.6;
        } else if (s.isReserve && !unitReserveActive) {
          dest.copy(s.homeSlot);
          moveSpeed = s.position.distanceTo(s.homeSlot) > 1.8 ? 5.4 : 0;
        } else if (s.hp < s.maxHp * 0.25 && this.warDeclared && !unitReserveActive && this.squadOrder !== 'attack') {
          s.coverState = 'retreating';
          targetCrouch = 1;
          const barrier = findNearestCoverBarrier(s.position.x, s.position.z, 36);
          if (barrier) {
            dest.set(barrier.x + ((s.id % 3) - 1) * 1.6, 0.04, barrier.z + 2.4);
          } else {
            dest.set(((s.id % 5) - 2) * 3.0, 0.04, s.position.z + 6.0);
          }
          moveSpeed = 9.0;
        } else if (
          this.warDeclared &&
          this.bombardmentCoverTimer > 0 &&
          this.batteries.bunkerPositions.length > 0 &&
          s.position.distanceToSquared(this.lastBombardmentPos) < 42 * 42
        ) {
          s.coverState = 'taking_cover';
          targetCrouch = 1;
          let bestBunker = this.batteries.bunkerPositions[0];
          let bestBDistSq = s.position.distanceToSquared(bestBunker);
          for (const bp of this.batteries.bunkerPositions) {
            const bdSq = s.position.distanceToSquared(bp);
            if (bdSq < bestBDistSq) {
              bestBDistSq = bdSq;
              bestBunker = bp;
            }
          }
          dest.set(
            bestBunker.x + ((s.id % 3) - 1) * 2.4,
            0.04,
            bestBunker.z + 3.2 + (s.id % 2) * 1.4,
          );
          moveSpeed = 8.4;
        } else if (
          this.branchFilter !== 'all' &&
          !s.isBorderGuard &&
          !s.isSleeper &&
          !doesSoldierMatchBranchCommand(s.branch, s.role, this.branchFilter)
        ) {
          dest.copy(s.position);
          moveSpeed = 0;
        } else if (this.squadOrder === 'follow' && !(s.isReserve && unitReserveActive)) {
          const anchorZ = insideOurEmb ? 6.0 : this.playerPos.z;
          const anchorX = insideOurEmb ? 0 : this.playerPos.x;
          const slot = computeOrganizedSquadSlot({
            index: s.id,
            role: s.role,
            anchorX,
            anchorZ: anchorZ - 6,
            facingDirZ: -1,
          });
          dest.set(slot.x, 0.04, slot.z);
          moveSpeed = 7.6;
        } else {
          const nearEnemy = this.findNearestSoldierFromGrid(
            s.position.x,
            s.position.z,
            this._spatialEnemyBuckets,
            aliveEnemies,
            110,
          );
          let rawTx: number;
          let rawTz: number;

          if (s.isReserve && unitReserveActive) {
            let unitObjectiveX = cachedAxis.x;
            let unitObjectiveZ = cachedAxis.z;
            if (this.nationwideDeployActive) {
              const disp = computeNationwideDispersionTarget({
                unitIndex: s.id,
                totalUnits: MAX_ALLIED_SOLDIERS,
              });
              unitObjectiveX = disp.x;
              unitObjectiveZ = disp.z;
            } else if (!designatedPt && !this.tankTargetPoint && activeFronts.length > 1) {
              const mf = resolveMultiFrontObjectiveForUnit({
                unitIndex: s.id,
                activeFronts,
                fallbackPos: cachedAxis,
              });
              unitObjectiveX = mf.x;
              unitObjectiveZ = mf.z;
            }
            if (s.battalion) {
              const bWp = computeBattalionWaypoint({
                battalionId: s.battalion,
                unitIndex: s.id,
                unitX: s.position.x,
                unitZ: s.position.z,
                objectiveX: unitObjectiveX,
                objectiveZ: unitObjectiveZ,
              });
              rawTx = bWp.x;
              rawTz = bWp.z;
            } else {
              rawTx = unitObjectiveX;
              rawTz = unitObjectiveZ;
            }
          } else if (this.squadOrder === 'advance') {
            if (this.nationwideDeployActive) {
              const disp = computeNationwideDispersionTarget({
                unitIndex: s.id,
                totalUnits: MAX_ALLIED_SOLDIERS,
              });
              rawTx = disp.x;
              rawTz = disp.z;
            } else if (this.designatedStrikeTarget) {
              rawTx = this.designatedStrikeTarget.x;
              rawTz = this.designatedStrikeTarget.z;
            } else if (nearEnemy && this.warDeclared) {
              rawTx = nearEnemy.position.x;
              rawTz = nearEnemy.position.z;
            } else if (activeFronts.length > 1) {
              const mf = resolveMultiFrontObjectiveForUnit({
                unitIndex: s.id,
                activeFronts,
                fallbackPos: cachedAxis,
              });
              rawTx = mf.x;
              rawTz = mf.z;
            } else if (activeSector) {
              rawTx = activeSector.x;
              rawTz = activeSector.z;
            } else {
              rawTx = 0;
              rawTz = -76;
            }
          } else {
            if (this.nationwideDeployActive) {
              const disp = computeNationwideDispersionTarget({
                unitIndex: s.id,
                totalUnits: MAX_ALLIED_SOLDIERS,
              });
              rawTx = disp.x;
              rawTz = disp.z;
            } else if (designatedPt) {
              rawTx = designatedPt.x;
              rawTz = designatedPt.z;
            } else if (activeFronts.length > 1) {
              const mf = resolveMultiFrontObjectiveForUnit({
                unitIndex: s.id,
                activeFronts,
                fallbackPos: cachedAxis,
              });
              rawTx = mf.x;
              rawTz = mf.z;
            } else if (warWall) {
              rawTx = warWall.cx;
              rawTz = warWall.cz;
            } else if (warNation) {
              const np = getNationSpec(warNation.id).palacePos;
              rawTx = np[0];
              rawTz = np[2];
            } else if (nearEnemy) {
              rawTx = nearEnemy.position.x;
              rawTz = nearEnemy.position.z;
            } else {
              rawTx = 0;
              rawTz = -76;
            }
          }

          if (s.position.y < -0.6) {
            const exitNorth = rawTz < SECRET_UNDERGROUND_TUNNEL.hallMaxZ;
            const laneOffset = ((s.id % 4) - 1.5) * 1.4;
            dest.set(
              SECRET_UNDERGROUND_TUNNEL.centerX + laneOffset,
              s.position.y,
              exitNorth
                ? SECRET_UNDERGROUND_TUNNEL.northPortalTopZ - 10
                : SECRET_UNDERGROUND_TUNNEL.southPortalTopZ + 10,
            );
            passingGate = true;
            targetCrouch = 0;
            s.coverState = 'advancing';
            moveSpeed = 10.2;
          } else {
            const wp = computeGateAwareWarWaypoint({
              unitX: s.position.x,
              unitZ: s.position.z,
              destX: rawTx,
              destZ: rawTz,
            });
            passingGate = wp.passingGate;

            if (passingGate) {
              const laneOffset = ((s.id % 5) - 2) * 1.3;
              dest.set(wp.x + laneOffset, 0.04, wp.z);
              targetCrouch = 0;
              s.coverState = 'advancing';
              moveSpeed = 9.6;
            } else if (
              this.commanderOrder === 'hold_cover' &&
              (s.isReserve || s.escortOrderIndex !== undefined)
            ) {
              const form = computeCommanderFormationTarget({
                unitIndex: s.escortOrderIndex ?? s.id,
                totalUnits: 48,
                order: 'hold_cover',
                commanderX: cmdUnit ? cmdUnit.position.x : s.position.x,
                commanderZ: cmdUnit ? cmdUnit.position.z : s.position.z,
                objectiveX: rawTx,
                objectiveZ: rawTz,
              });
              dest.set(form.x, 0.04, form.z);
              targetCrouch = 1;
              s.coverState = 'taking_cover';
              moveSpeed = s.position.distanceToSquared(dest) > 4.84 ? 8.2 : 0;
            } else if (nearEnemy && s.position.distanceToSquared(nearEnemy.position) <= 82 * 82) {
              const nearEnemyDist = Math.hypot(
                s.position.x - nearEnemy.position.x,
                s.position.z - nearEnemy.position.z,
              );
              const dispersal = computeTacticalDispersalAndProne({
                unitIndex: s.id,
                targetX: rawTx,
                targetZ: rawTz,
                threatX: nearEnemy.position.x,
                threatZ: nearEnemy.position.z,
                distToSlot: Math.hypot(s.position.x - rawTx, s.position.z - rawTz),
                underFire: this.warDeclared && nearEnemyDist <= 68,
                elapsedTime: this.elapsedTime,
              });
              dest.set(dispersal.coverX, 0.04, dispersal.coverZ);
              targetCrouch = dispersal.shouldGoProne ? 1 : dispersal.isPeeking ? 0.35 : 0;
              s.coverState = dispersal.shouldGoProne ? 'taking_cover' : dispersal.isPeeking ? 'peeking' : 'advancing';
              moveSpeed = s.position.distanceToSquared(dest) > 4.0 ? 8.8 : 0;
            } else if (
              s.isReserve &&
              unitReserveActive &&
              (s.position.x - rawTx) * (s.position.x - rawTx) + (s.position.z - rawTz) * (s.position.z - rawTz) <= 95 * 95
            ) {
              const dismountCover = resolveReserveVehicleDismountPose({
                vehicleX: s.position.x,
                vehicleZ: s.position.z,
                targetX: rawTx,
                targetZ: rawTz,
                unitIndex: s.escortOrderIndex ?? s.id,
              });
              dest.set(dismountCover.ambushX, 0.04, dismountCover.ambushZ);
              const arrivedCover = s.position.distanceToSquared(dest) <= 4.84;
              targetCrouch = arrivedCover && dismountCover.takeCover ? 1 : 0.2;
              s.coverState = arrivedCover ? 'taking_cover' : 'advancing';
              moveSpeed = arrivedCover ? 0 : 8.4;
            } else if (cmdUnit && (s.isReserve || s.escortOrderIndex !== undefined)) {
              const form = computeCommanderFormationTarget({
                unitIndex: s.escortOrderIndex ?? s.id,
                totalUnits: 48,
                order: this.commanderOrder,
                commanderX: cmdUnit.position.x,
                commanderZ: cmdUnit.position.z,
                objectiveX: wp.x,
                objectiveZ: wp.z,
              });
              dest.set(form.x, 0.04, form.z);
              targetCrouch = this.commanderOrder === 'secure_location' ? 0.35 : 0;
              s.coverState = 'advancing';
              moveSpeed = 9.0;
            } else {
              const slot = computeOrganizedSquadSlot({
                index: s.id,
                role: s.role,
                anchorX: wp.x,
                anchorZ: wp.z,
                facingDirZ: -1,
              });
              dest.set(slot.x, 0.04, slot.z);
              targetCrouch = 0;
              s.coverState = 'advancing';
              moveSpeed = 9.2;
            }
          }
        }
        s.aiDestX = dest.x;
        s.aiDestZ = dest.z;
        s.aiMoveSpeed = moveSpeed;
        s.aiTargetCrouch = targetCrouch;
        s.aiPassingGate = passingGate;
      } else {
        // Enemy soldier surrender & arrest evaluation + tactical behavior (spatial-hash accelerated)
        const borderAtWar =
          s.isBorderGuard && s.borderNationId
            ? Boolean(this.nations.find((n) => n.id === s.borderNationId)?.atWar)
            : true;
        if (borderAtWar) {
          const cx0 = Math.floor(s.position.x / 45) + 512;
          const cz0 = Math.floor(s.position.z / 45) + 512;
          let alliedNearCount = 0;
          let nearestAllyDistSq = 999 * 999;
          let hostileNearCount = 0;
          const r24Sq = 24 * 24;

          for (let dxCell = -1; dxCell <= 1; dxCell++) {
            for (let dzCell = -1; dzCell <= 1; dzCell++) {
              const key = ((cx0 + dxCell) << 10) | ((cz0 + dzCell) & 1023);
              const allyB = this._spatialAllyBuckets.get(key);
              if (allyB) {
                for (let k = 0; k < allyB.length; k++) {
                  const a = allyB[k];
                  const dSq = s.position.distanceToSquared(a.position);
                  if (dSq <= r24Sq) alliedNearCount++;
                  if (dSq < nearestAllyDistSq) nearestAllyDistSq = dSq;
                }
              }
              const enemyB = this._spatialEnemyBuckets.get(key);
              if (enemyB) {
                for (let k = 0; k < enemyB.length; k++) {
                  const e = enemyB[k];
                  if (e.id !== s.id && s.position.distanceToSquared(e.position) <= r24Sq) hostileNearCount++;
                }
              }
            }
          }
          const nearestAllyDist = Math.sqrt(nearestAllyDistSq);
          const playerDist =
            this.combatMode !== 'air' && this.combatMode !== 'landing'
              ? s.position.distanceTo(this.playerPos)
              : 999;
          const inCapturedSector = this.captureSectors.some(
            (sec) =>
              sec.captured &&
              (s.position.x - sec.x) * (s.position.x - sec.x) + (s.position.z - sec.z) * (s.position.z - sec.z) <=
                sec.radius * sec.radius,
          );
          const capRes = evaluateEnemySurrenderAndArrest({
            hp: s.hp,
            maxHp: s.maxHp,
            captureStatus: s.captureStatus,
            alliedNearCount,
            hostileNearCount,
            inCapturedSector,
            nearestAllyDist,
            playerDist,
            arrestOrderIssued: this.arrestOrderTimer > 0,
          });
          s.captureStatus = capRes.nextStatus;
          if (capRes.justArrested) {
            s.lingerTimer = 0;
            s.detaineeStage = 'field_arrested';
            s.captureStatus = 'surrendering';
            this.arrestedCount++;
            this.credits += capRes.rewardCredits;
            this.score += capRes.rewardScore;
            this.updateBestScore();
            this.audio.playUiClick();
            this.emitHud();
            continue;
          }
        }

        if (s.captureStatus === 'surrendering' || (s.detaineeStage && s.detaineeStage !== 'none')) {
          dest.copy(s.position);
          moveSpeed = 0;
          targetCrouch = 0.85;
        } else if (s.isBorderGuard) {
          dest.copy(s.homeSlot);
          moveSpeed = s.position.distanceToSquared(s.homeSlot) > 1.8 * 1.8 ? 4.8 : 0;
        } else {
          const nationTactical = s.borderNationId ? this.nationTacticalStates[s.borderNationId] : null;
          if (nationTactical?.battlePhase === 'regroup_retreat' && s.borderNationId) {
            const retBase = getNationMilitaryBasePos(getNationSpec(s.borderNationId));
            dest.set(retBase[0] + ((s.id % 5) - 2) * 4, 0.04, retBase[2] + 14);
            targetCrouch = 0.9;
            moveSpeed = 5.2;
            s.coverState = 'retreating';
          } else {
            const nearAlly = this.findNearestSoldierFromGrid(
              s.position.x,
              s.position.z,
              this._spatialAllyBuckets,
              aliveAllies,
              220,
            );
            if (nearAlly && this.truceTimer <= 0) {
              const ambush = resolveTacticalAmbushWaypoints({
                unitX: s.position.x,
                unitZ: s.position.z,
                unitIndex: s.id,
                targetX: nearAlly.position.x,
                targetZ: nearAlly.position.z,
                isSniper: s.role === 'sniper',
              });
              dest.set(ambush.x, 0.04, ambush.z);
              targetCrouch = ambush.takeCover ? 1 : 0;
              moveSpeed = 6.2;
            } else {
              const slot = computeOrganizedSquadSlot({
                index: s.id,
                role: s.role,
                anchorX: 0,
                anchorZ: -20,
                facingDirZ: 1,
              });
              dest.set(slot.x, 0.04, slot.z);
              moveSpeed = this.truceTimer > 0 ? 0 : 5.4;
            }
          }
        }
        s.aiDestX = dest.x;
        s.aiDestZ = dest.z;
        s.aiMoveSpeed = moveSpeed;
        s.aiTargetCrouch = targetCrouch;
        s.aiPassingGate = passingGate;
      }

      s.crouchProgress = THREE.MathUtils.lerp(s.crouchProgress, targetCrouch, dt * 7);

      const horizDist = Math.hypot(dest.x - s.position.x, dest.z - s.position.z);
      if (horizDist > 1.5 && moveSpeed > 0) {
        const underground = s.position.y < -1.0;
        const farFromPlayer =
          !passingGate &&
          !underground &&
          (Math.abs(s.position.x - this.playerPos.x) > 165 ||
            Math.abs(s.position.z - this.playerPos.z) > 165);
        const step = farFromPlayer
          ? {
              x: s.position.x + ((dest.x - s.position.x) / horizDist) * moveSpeed * dt,
              z: s.position.z + ((dest.z - s.position.z) / horizDist) * moveSpeed * dt,
              moved: true,
              dirX: (dest.x - s.position.x) / horizDist,
              dirZ: (dest.z - s.position.z) / horizDist,
            }
          : computeObstacleAwareStep({
              x: s.position.x,
              z: s.position.z,
              destX: dest.x,
              destZ: dest.z,
              speed: moveSpeed,
              dt,
              radius: 0.85,
              obstacles: underground ? [] : this.effectiveWorldObstacles,
            });
        let nextX = THREE.MathUtils.clamp(step.x, WORLD_PLAYABLE_BOUNDS.minX + 6, WORLD_PLAYABLE_BOUNDS.maxX - 4);
        let nextZ = THREE.MathUtils.clamp(step.z, WORLD_PLAYABLE_BOUNDS.minZ + 6, WORLD_PLAYABLE_BOUNDS.maxZ - 6);
        if (underground) {
          nextX = THREE.MathUtils.clamp(
            nextX,
            SECRET_UNDERGROUND_TUNNEL.minX + 2.2,
            SECRET_UNDERGROUND_TUNNEL.maxX - 2.2,
          );
        }
        if (s.faction === 'ally' && this.combatMode === 'ground') {
          const pdx = nextX - this.playerPos.x;
          const pdz = nextZ - this.playerPos.z;
          const pDist = Math.hypot(pdx, pdz);
          if (pDist < 3.4) {
            const nx = pDist > 0.05 ? pdx / pDist : 1;
            const nz = pDist > 0.05 ? pdz / pDist : 0;
            nextX = this.playerPos.x + nx * 3.4;
            nextZ = this.playerPos.z + nz * 3.4;
          }
        }
        const nextFootY = getWalkableElevationAt(nextX, nextZ, s.position.y - 0.04);
        s.position.set(nextX, nextFootY + 0.04, nextZ);
        if (step.moved && (Math.abs(step.dirX) > 0.01 || Math.abs(step.dirZ) > 0.01)) {
          s.yaw = Math.atan2(-step.dirX, -step.dirZ);
        }
        if (s.rig) {
          s.rig.group.position.set(s.position.x, s.position.y - s.crouchProgress * 0.28, s.position.z);
          s.rig.group.rotation.y = s.yaw;
          if (
            Math.abs(s.position.x - this.playerPos.x) < 95 &&
            Math.abs(s.position.z - this.playerPos.z) < 95
          ) {
            s.walkPhase += dt * moveSpeed * 1.45;
            const swing = Math.sin(s.walkPhase) * 0.55;
            s.rig.leftLeg.rotation.x = swing;
            s.rig.rightLeg.rotation.x = -swing;
          }
        }
      } else if (
        s.rig &&
        Math.abs(s.position.x - this.playerPos.x) < 95 &&
        Math.abs(s.position.z - this.playerPos.z) < 95
      ) {
        s.rig.group.position.set(s.position.x, s.position.y - s.crouchProgress * 0.28, s.position.z);
        s.rig.group.rotation.y = s.yaw;
        s.rig.leftLeg.rotation.x = THREE.MathUtils.lerp(s.rig.leftLeg.rotation.x, 0, dt * 8);
        s.rig.rightLeg.rotation.x = THREE.MathUtils.lerp(s.rig.rightLeg.rotation.x, 0, dt * 8);
        s.rig.torso.rotation.x = s.captureStatus === 'surrendering' ? 0.22 : 0;
        if (s.rig.flagBanner) {
          s.rig.flagBanner.visible = s.captureStatus === 'active' && s.hasFlag;
        }
      }

      if (s.branch === 'commander') continue;
      if (s.faction === 'enemy' && s.captureStatus !== 'active') continue;
      if (s.isBorderGuard && s.borderNationId) {
        const bNation = this.nations.find((n) => n.id === s.borderNationId);
        if (!bNation?.atWar) continue;
      } else if (!this.warDeclared && !s.isSleeper) {
        continue;
      }
      if (s.faction === 'enemy' && this.truceTimer > 0) continue;
      if (s.faction === 'ally' && s.isReserve && !unitReserveActive) continue;

      s.fireCooldown -= dt;
      if (s.fireCooldown <= 0) {
        if (denseUnits && (s.id + this.frameTick) % 4 !== 0) {
          s.fireCooldown = 0.12;
          continue;
        }

        const tracerSrc: THREE.Object3D | THREE.Vector3 = s.rig
          ? s.rig.muzzle
          : _vecC.set(s.position.x, s.position.y + 1.25 - s.crouchProgress * 0.28, s.position.z);

        const maxEngageRange =
          s.role === 'sniper' ? BALANCED_SOLDIER_STATS.sniperRange : BALANCED_SOLDIER_STATS.infantryRange;

        if (s.faction === 'ally') {
          const targetSoldier = this.findNearestSoldierFromGrid(
            s.position.x,
            s.position.z,
            this._spatialEnemyBuckets,
            aliveEnemies,
            s.isSleeper ? 110 : maxEngageRange,
          );
          const targetAir = activeAir[s.id % Math.max(1, activeAir.length)];

          if (targetSoldier) {
            const dist = s.position.distanceTo(targetSoldier.position);
            const shot = computeBalancedSoldierShot({
              attackerRole: s.role,
              attackerIsSleeper: s.isSleeper,
              distance: dist,
              targetInCover: targetSoldier.crouchProgress > 0.45,
              targetHp: targetSoldier.hp,
            });
            s.fireCooldown = s.isSleeper ? 0.65 : s.role === 'sniper' ? 1.55 : 0.98;
            if (shot.inRange) {
              s.yaw = Math.atan2(
                -(targetSoldier.position.x - s.position.x),
                -(targetSoldier.position.z - s.position.z),
              );
              if (s.rig) s.rig.group.rotation.y = s.yaw;
              this.spawnSoldierTracer(tracerSrc, targetSoldier.position, false);
              if (this.elapsedTime - this.lastSoldierAudioTime > 0.22) {
                this.lastSoldierAudioTime = this.elapsedTime;
                if (s.role === 'sniper') {
                  this.audio.playSniperCrack();
                } else {
                  this.audio.playFirearmShot(getDefaultFirearmForSoldier(s.branch, s.role, s.id));
                }
              }
              targetSoldier.hp = shot.nextHp;
              if (shot.killed && !targetSoldier.dying) {
                this.markSoldierDying(targetSoldier);
                this.kills++;
                this.credits += 65;
                this.score += 90;
                this.updateBestScore();
              }
            }
          } else if (s.isSleeper) {
            const embId = s.sleeperTargetEmbassy ?? 'ru_embassy';
            const spec = EMBASSY_SPECS.find((sp) => sp.id === embId);
            if (spec) {
              s.fireCooldown = 0.65;
              const hitPt = _vecB.set(spec.position[0], 4.0, spec.position[2]);
              s.yaw = Math.atan2(-(hitPt.x - s.position.x), -(hitPt.z - s.position.z));
              if (s.rig) s.rig.group.rotation.y = s.yaw;
              this.spawnSoldierTracer(tracerSrc, hitPt, false);
              const res = applyEmbassyAttack(this.embassies, spec.id, 14, 'embassy');
              this.embassies = res.nextEmbassies;
              this.warDeclared = res.anyWarDeclared;
              this.updateEmbassyDamageVisual(spec.id);
              if (res.newlyDeclaredWar) this.onNewWarDeclared(spec.id);
            } else {
              s.fireCooldown = 0.6;
            }
          } else if (targetAir && targetAir.position.distanceTo(s.position) < 160) {
            s.fireCooldown = s.role === 'sniper' ? 1.65 : 1.1;
            s.yaw = Math.atan2(-(targetAir.position.x - s.position.x), -(targetAir.position.z - s.position.z));
            if (s.rig) s.rig.group.rotation.y = s.yaw;
            this.spawnSoldierTracer(tracerSrc, targetAir.position, false);
            this.damageEnemyAircraft(targetAir, s.role === 'sniper' ? 22 : 10);
          } else {
            s.fireCooldown = 0.75;
          }
        } else {
          const ally = this.findNearestSoldierFromGrid(
            s.position.x,
            s.position.z,
            this._spatialAllyBuckets,
            aliveAllies,
            maxEngageRange,
          );
          s.fireCooldown = s.role === 'sniper' ? 1.65 : 1.05;
          if (ally) {
            const dist = s.position.distanceTo(ally.position);
            const shot = computeBalancedSoldierShot({
              attackerRole: s.role,
              distance: dist,
              targetInCover: ally.crouchProgress > 0.45,
              targetHp: ally.hp,
            });
            if (shot.inRange) {
              s.yaw = Math.atan2(-(ally.position.x - s.position.x), -(ally.position.z - s.position.z));
              if (s.rig) s.rig.group.rotation.y = s.yaw;
              this.spawnSoldierTracer(tracerSrc, ally.position, true);
              if (this.elapsedTime - this.lastSoldierAudioTime > 0.24) {
                this.lastSoldierAudioTime = this.elapsedTime;
                this.audio.playFirearmShot(s.role === 'sniper' ? 'svd' : 'ak47');
              }
              ally.hp = shot.nextHp;
              if (shot.killed && !ally.dying) {
                this.markSoldierDying(ally);
              }
            }
          } else {
            this.baseHp = applyBaseDamage(this.baseHp, 1.4).nextHp;
          }
        }
      }
    }

    this.syncSoldierBatchVisuals();
  }

  private resolveVehicleCommandDest(
    curPos: THREE.Vector3,
    slotX: number,
    slotZ: number,
    radius: number,
    rawTarget: THREE.Vector3,
  ): THREE.Vector3 {
    const gateWp = resolveMegaBaseGateRoute(curPos.x, curPos.z, rawTarget.x, rawTarget.z);
    if (gateWp) {
      return new THREE.Vector3(gateWp.x, 0.04, gateWp.z);
    }
    const safe = resolveCircleObstacleCollision(
      THREE.MathUtils.clamp(rawTarget.x + slotX, WORLD_PLAYABLE_BOUNDS.minX + 6, WORLD_PLAYABLE_BOUNDS.maxX - 5),
      THREE.MathUtils.clamp(rawTarget.z + slotZ, WORLD_PLAYABLE_BOUNDS.minZ + 6, WORLD_PLAYABLE_BOUNDS.maxZ - 6),
      radius,
      this.effectiveVehicleObstacles,
    );
    return new THREE.Vector3(safe.x, 0.04, safe.z);
  }

  private emitVehicleDamageSmoke(pos: THREE.Vector3, hp: number, maxHp: number, timer: number, dt: number): number {
    const ratio = hp / Math.max(1, maxHp);
    if (ratio >= 0.65) return 0;
    const nextTimer = timer - dt;
    if (nextTimer <= 0) {
      const severe = ratio < 0.35;
      this.fx.spawnSmokePuff(
        _vecB.set(pos.x, pos.y + 1.85, pos.z),
        severe ? 0x1e2126 : 0x6b7280,
        severe ? 1.45 : 0.9,
        severe ? 4.4 : 3.2,
        1.25,
        severe ? 0.68 : 0.42,
        1.1,
        1.9,
      );
      if (severe) {
        this.fx.spawnFireGlow(_vecB.set(pos.x, pos.y + 1.5, pos.z), 0xf97316, 1.1, 2.5, 0.22, 1.4);
      }
      return severe ? 0.24 : 0.42;
    }
    return nextTimer;
  }

  private updateTanks(dt: number): void {
    const autoReserve = shouldMobilizeReserves(this.squadOrder, this.directReserveOrder);
    let allyIndex = 0;
    let paradeTankIdx = 0;
    const armorParadeActive =
      !this.warDeclared &&
      this.paradeActive &&
      (this.paradeMode === 'armor_column' ||
        this.paradeMode === 'joint_air_ground' ||
        (this.paradeMode === 'infantry_march' && this.paradeCustomConfig.includeArmor));

    const allyCommanders = this.tanks.filter((tk) => tk.faction === 'ally' && tk.alive);
    const cmdCandidates = this.collectCommanderCandidateTargets();
    const allyAssignments = assignCommanderArsenalTasks({
      unitCount: Math.max(1, allyCommanders.length),
      standoffRange: 95,
      originX: -205,
      originZ: 460,
      candidateTargets: cmdCandidates,
    });

    const activeFronts = this.nations
      .filter((n) => n.atWar)
      .map((n) => {
        const sp = getNationSpec(n.id);
        return { id: n.id, x: sp.palacePos[0], z: sp.palacePos[2] };
      });

    for (let i = this.tanks.length - 1; i >= 0; i--) {
      const t = this.tanks[i];
      if (!t.alive) {
        if (
          t.position.distanceToSquared(this.camera.position) < 280 * 280 &&
          Math.random() < 0.08
        ) {
          this.fx.spawnSmokePuff(t.position, 0x262626, 1.45, 4.4, 1.4, 0.52, 1.15, 2.1);
        }
        continue;
      }

      t.smokeTimer = this.emitVehicleDamageSmoke(t.position, t.hp, t.maxHp, t.smokeTimer, dt);

      const dest = _vecA.copy(t.position);
      let moveSpeed = 0;
      let settledAmbushYaw: number | null = null;
      const tankReserveActive =
        t.isReserve && (t.reserveDeployed || (!this.reservesMobilized && autoReserve));

      if (t.faction === 'ally') {
        const slotIdx = allyIndex++;
        const c2Target = allyAssignments[slotIdx]?.target ?? null;
        if (t.isReserve && !tankReserveActive) {
          if (armorParadeActive) {
            const pPose = computeParadeVehiclePose({
              vehicleIndex: paradeTankIdx++,
              mode: this.paradeMode,
              paradeTime: this.paradeTime,
              custom: this.paradeCustomConfig,
            });
            t.position.set(pPose.x, 0.04, pPose.z);
            t.rig.group.position.copy(t.position);
            t.rig.group.rotation.y = pPose.yaw;
            t.rig.turret.rotation.y = THREE.MathUtils.lerp(t.rig.turret.rotation.y, pPose.turretYaw, dt * 5);
            for (const w of t.rig.wheels) {
              w.rotation.x -= 11.5 * dt * 1.4;
            }
          } else if (t.position.distanceTo(t.homeSlot) > 2.5) {
            t.position.copy(t.homeSlot);
            t.rig.group.position.copy(t.position);
            t.rig.group.rotation.y = 0;
            t.rig.turret.rotation.y = 0;
          }
          continue;
        } else if (
          (t.isReserve && tankReserveActive) ||
          (!t.isReserve &&
            this.tankOrder !== 'hold' &&
            (this.tankOrder === 'move' ||
              this.tankOrder === 'strike' ||
              this.warDeclared ||
              this.tankTargetPoint !== null))
        ) {
          const fallbackAxis = this.resolveActiveReserveAxis();
          let objectiveVec: { x: number; z: number };
          if (this.nationwideDeployActive) {
            const disp = computeNationwideDispersionTarget({
              unitIndex: slotIdx,
              totalUnits: Math.max(1, allyCommanders.length),
            });
            objectiveVec = { x: disp.x, z: disp.z };
          } else if (this.tankOrder === 'move' && this.tankTargetPoint) {
            objectiveVec = this.tankTargetPoint;
          } else if (this.tankOrder === 'strike' && this.tankTargetPoint) {
            objectiveVec = this.tankTargetPoint;
          } else if (!this.designatedStrikeTarget && activeFronts.length > 1) {
            const mf = resolveMultiFrontObjectiveForUnit({
              unitIndex: slotIdx,
              activeFronts,
              fallbackPos: fallbackAxis,
            });
            objectiveVec = { x: mf.x, z: mf.z };
          } else if (c2Target) {
            objectiveVec = { x: c2Target.x, z: c2Target.z };
          } else {
            objectiveVec = fallbackAxis;
          }
          const ambushSlot = resolveTankCommanderAmbushSlot({
            tankIndex: slotIdx,
            totalTanks: Math.max(1, allyCommanders.length),
            tankX: t.position.x,
            tankZ: t.position.z,
            objectiveX: objectiveVec.x,
            objectiveZ: objectiveVec.z,
          });
          const ambushTarget = _vecC.set(ambushSlot.x, 0.04, ambushSlot.z);
          if (t.position.distanceTo(ambushTarget) > 4.5) {
            const routed = this.resolveVehicleCommandDest(t.position, 0, 0, 3.3, ambushTarget);
            dest.copy(routed);
            moveSpeed = t.isReserve ? 7.4 : 6.6;
          } else {
            moveSpeed = 0;
            settledAmbushYaw = ambushSlot.hullYaw;
          }
        }
      } else {
        if (t.nationId) {
          const wp = resolveEnemyNationArmorWaypoint(
            t.position.x,
            t.position.z,
            t.nationId,
            t.homeSlot.x,
            t.homeSlot.z,
          );
          dest.set(wp.x, 0.04, wp.z);
        } else {
          dest.set(t.homeSlot.x * 0.45, 0.04, -26);
        }
        moveSpeed = 4.6;
      }

      const horizDist = Math.hypot(dest.x - t.position.x, dest.z - t.position.z);
      if (horizDist > 2.6 && moveSpeed > 0) {
        const step = computeObstacleAwareStep({
          x: t.position.x,
          z: t.position.z,
          destX: dest.x,
          destZ: dest.z,
          speed: moveSpeed,
          dt,
          radius: 3.3,
          stuckBiasSign: t.stuckBiasSign ?? 1,
          obstacles: this.effectiveVehicleObstacles,
        });
        const severedBridge = isRouteSeveredByDestroyedBridge(step.x, step.z, this.bridges, 22);
        if (severedBridge) {
          moveSpeed = 0;
        } else {
          const movedDist = Math.hypot(step.x - t.position.x, step.z - t.position.z);
          if (movedDist < 0.04) {
            t.stuckTimer = (t.stuckTimer ?? 0) + dt;
            if (t.stuckTimer > 0.85) {
              t.stuckBiasSign = (t.stuckBiasSign ?? 1) > 0 ? -1 : 1;
              t.stuckTimer = 0;
            }
          } else {
            t.stuckTimer = 0;
          }
          t.position.set(
            THREE.MathUtils.clamp(step.x, WORLD_PLAYABLE_BOUNDS.minX + 6, WORLD_PLAYABLE_BOUNDS.maxX - 5),
            0.04,
            THREE.MathUtils.clamp(step.z, WORLD_PLAYABLE_BOUNDS.minZ + 6, WORLD_PLAYABLE_BOUNDS.maxZ - 6),
          );
          t.rig.group.position.copy(t.position);
          if (step.moved && (Math.abs(step.dirX) > 0.01 || Math.abs(step.dirZ) > 0.01)) {
            t.rig.group.rotation.y = Math.atan2(-step.dirX, -step.dirZ);
          }
          for (const w of t.rig.wheels) {
            w.rotation.x -= moveSpeed * dt * 1.6;
          }
        }
      } else if (settledAmbushYaw !== null) {
        let diff = settledAmbushYaw - t.rig.group.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        t.rig.group.rotation.y += THREE.MathUtils.clamp(diff, -dt * 1.4, dt * 1.4);
      }

      // Frontline tanks fire ONLY on 'strike'; deployed Reserves engage along reserveAxis when at war or strike
      if (t.faction === 'ally') {
        if (t.isReserve && !tankReserveActive) continue;
        const canReserveFire =
          t.isReserve && tankReserveActive && (this.warDeclared || this.tankTargetPoint !== null);
        const canFrontlineFire =
          !t.isReserve && this.tankOrder === 'strike' && this.tankTargetPoint !== null;
        if (!canReserveFire && !canFrontlineFire) {
          continue;
        }
        const c2Fire = this.queryCommanderTarget(t.position.x, t.position.z, 'ground_strike');
        if (!c2Fire) continue;
        t.fireCooldown -= dt;
        if (t.fireCooldown <= 0) {
          t.fireCooldown = 2.1 + (t.id % 3) * 0.2;
          const strikePos = new THREE.Vector3(c2Fire.x, c2Fire.y, c2Fire.z);

          const dx = strikePos.x - t.position.x;
          const dz = strikePos.z - t.position.z;
          t.rig.turret.rotation.y = Math.atan2(-dx, -dz) - t.rig.group.rotation.y;

          const origin = new THREE.Vector3();
          t.rig.muzzle.getWorldPosition(origin);
          const p = this.acquireProjectile(true, false, false);
          if (p) {
            const dir = _vecB.copy(strikePos);
            dir.y += 1.5;
            dir.sub(origin).normalize();
            p.active = true;
            p.fromEnemy = false;
            p.isMissile = true;
            p.position.copy(origin);
            p.velocity.copy(dir).multiplyScalar(175);
            p.targetSpeed = 175;
            p.damage = 190;
            p.blastRadius = 11;
            p.homing = true;
            p.coldTimer = 0;
            p.turnRate = 5.5;
            p.targetEnemyId = null;
            p.targetWorldPos = strikePos.clone();
            p.life = 3.4;
            p.smokeTimer = 0;
            p.mesh.position.copy(origin);
            p.mesh.lookAt(_vecC.copy(origin).add(p.velocity));
            p.mesh.visible = true;
            this.fx.spawnLaunchPlume(origin, false);
            this.audio.playTankCannon();
          }
        }
        continue;
      }

      // Hostile Enemy Tanks deal real lethal damage to nearest allied armor / Humvees
      if (!this.warDeclared) continue;
      t.fireCooldown -= dt;
      if (t.fireCooldown <= 0) {
        let aTank: ActiveTank | null = null;
        let aTankDistSq = Infinity;
        for (let ti = 0; ti < this.tanks.length; ti++) {
          const x = this.tanks[ti];
          if (x.faction === 'ally' && x.alive) {
            const dSq = x.position.distanceToSquared(t.position);
            if (dSq < aTankDistSq) {
              aTankDistSq = dSq;
              aTank = x;
            }
          }
        }
        let aHumvee: ActiveHumvee | null = null;
        let aHumveeDistSq = Infinity;
        for (let hi = 0; hi < this.humvees.length; hi++) {
          const h = this.humvees[hi];
          if (h.alive) {
            const dSq = h.position.distanceToSquared(t.position);
            if (dSq < aHumveeDistSq) {
              aHumveeDistSq = dSq;
              aHumvee = h;
            }
          }
        }
        t.fireCooldown = 2.6;
        if (aTank && (!aHumvee || aTankDistSq <= aHumveeDistSq)) {
          const dx = aTank.position.x - t.position.x;
          const dz = aTank.position.z - t.position.z;
          t.rig.turret.rotation.y = Math.atan2(-dx, -dz) - t.rig.group.rotation.y;
          this.spawnSoldierTracer(t.rig.muzzle, aTank.position, true);
          this.audio.playTankCannon();
          aTank.hp -= 55;
          if (aTank.hp <= 0) {
            aTank.hp = 0;
            aTank.alive = false;
            aTank.wreckTimer = 8.0;
            this.registerVehicleWreck('tank', aTank.id, aTank.rig.group, aTank.position, aTank.id % 2 === 0 ? 1 : -1);
            this.fx.spawnExplosion(aTank.position, 1.35, this.camera.position);
            this.audio.playExplosion(0.95);
          }
        } else if (aHumvee) {
          const dx = aHumvee.position.x - t.position.x;
          const dz = aHumvee.position.z - t.position.z;
          t.rig.turret.rotation.y = Math.atan2(-dx, -dz) - t.rig.group.rotation.y;
          this.spawnSoldierTracer(t.rig.muzzle, aHumvee.position, true);
          this.audio.playTankCannon();
          aHumvee.hp -= 65;
          if (aHumvee.hp <= 0) {
            aHumvee.hp = 0;
            aHumvee.alive = false;
            this.registerVehicleWreck('humvee', aHumvee.id, aHumvee.rig.group, aHumvee.position, aHumvee.id % 2 === 0 ? 1 : -1);
            this.fx.spawnExplosion(aHumvee.position, 1.05, this.camera.position);
            this.audio.playExplosion(0.8);
          }
        } else {
          this.baseHp = applyBaseDamage(this.baseHp, 3).nextHp;
        }
      }
    }
  }

  private updateAlliedHumveesAndMlrs(dt: number): void {
    const autoReserve = shouldMobilizeReserves(this.squadOrder, this.directReserveOrder);
    let paradeHumveeIdx = 4;
    const armorParadeActive =
      !this.warDeclared &&
      this.paradeActive &&
      (this.paradeMode === 'armor_column' ||
        this.paradeMode === 'joint_air_ground' ||
        (this.paradeMode === 'infantry_march' && this.paradeCustomConfig.includeArmor));

    // 1. Armored Humvees (.50 Cal Roof Turret — strictly command-only 'hold' | 'move' | 'strike')
    this.humvees.forEach((h, idx) => {
      if (!h.alive) return;
      h.smokeTimer = this.emitVehicleDamageSmoke(h.position, h.hp, h.maxHp, h.smokeTimer, dt);
      const humveeReserveActive =
        h.isReserve && (h.reserveDeployed || (!this.reservesMobilized && autoReserve));
      if (h.isReserve && !humveeReserveActive) {
        if (armorParadeActive) {
          const pPose = computeParadeVehiclePose({
            vehicleIndex: paradeHumveeIdx++,
            mode: this.paradeMode,
            paradeTime: this.paradeTime,
            custom: this.paradeCustomConfig,
          });
          h.position.set(pPose.x, 0.04, pPose.z);
          h.rig.group.position.copy(h.position);
          h.rig.group.rotation.y = pPose.yaw;
          for (const w of h.rig.wheels) {
            w.rotation.x -= 11.5 * dt * 2.0;
          }
        } else if (h.position.distanceTo(h.homeSlot) > 2.5) {
          h.position.copy(h.homeSlot);
          h.rig.group.position.copy(h.position);
          h.rig.group.rotation.y = 0;
        }
        return;
      }

      const dest = _vecA.copy(h.position);
      let moveSpeed = 0;
      if (h.isReserve && humveeReserveActive) {
        const activeFrontsH = this.nations
          .filter((n) => n.atWar)
          .map((n) => {
            const sp = getNationSpec(n.id);
            return { id: n.id, x: sp.palacePos[0], z: sp.palacePos[2] };
          });
        const baseAxis = this.resolveActiveReserveAxis();
        let reserveAxis = baseAxis;
        if (this.nationwideDeployActive) {
          const disp = computeNationwideDispersionTarget({
            unitIndex: idx,
            totalUnits: Math.max(1, this.humvees.length),
          });
          reserveAxis = _vecC.set(disp.x, 0.04, disp.z);
        } else if (!this.designatedStrikeTarget && !this.tankTargetPoint && activeFrontsH.length > 1) {
          const mf = resolveMultiFrontObjectiveForUnit({
            unitIndex: idx,
            activeFronts: activeFrontsH,
            fallbackPos: baseAxis,
          });
          reserveAxis = _vecC.set(mf.x, 0.04, mf.z);
        }
        const hasMounted = this.groundUnits.some((u) => u.mountedVehicleId === h.id && u.alive);
        const distToAxis = h.position.distanceTo(reserveAxis);
        const stopRadius = hasMounted ? 54 : 36;
        if (distToAxis > stopRadius) {
          const targetCenter = h.battalion && !hasMounted
            ? (() => {
                const bWp = computeBattalionWaypoint({
                  battalionId: h.battalion,
                  unitIndex: h.id,
                  unitX: h.position.x,
                  unitZ: h.position.z,
                  objectiveX: reserveAxis.x,
                  objectiveZ: reserveAxis.z,
                });
                return _vecB.set(bWp.x, 0.04, bWp.z);
              })()
            : reserveAxis;
          const routed = this.resolveVehicleCommandDest(
            h.position,
            ((idx % 2) * 2 - 1) * 7.5,
            14.0,
            HUMVEE_CONFIG.collisionRadius,
            targetCenter,
          );
          dest.copy(routed);
          moveSpeed = hasMounted
            ? HUMVEE_CONFIG.speed * (distToAxis > 150 ? 2.15 : 1.35)
            : HUMVEE_CONFIG.speed;
        }
      } else if (this.tankOrder === 'move' && this.tankTargetPoint) {
        const slotX = ((idx % 2) * 2 - 1) * 7.5;
        const slotZ = Math.floor(idx / 2) * 7.5 - 4.0;
        const routed = this.resolveVehicleCommandDest(
          h.position,
          slotX,
          slotZ,
          HUMVEE_CONFIG.collisionRadius,
          this.tankTargetPoint,
        );
        dest.copy(routed);
        moveSpeed = HUMVEE_CONFIG.speed;
      } else if (this.tankOrder === 'strike' && this.tankTargetPoint) {
        if (h.position.distanceTo(this.tankTargetPoint) > 95) {
          const routed = this.resolveVehicleCommandDest(
            h.position,
            ((idx % 2) * 2 - 1) * 6,
            0,
            HUMVEE_CONFIG.collisionRadius,
            this.tankTargetPoint,
          );
          dest.copy(routed);
          moveSpeed = HUMVEE_CONFIG.speed * 0.85;
        }
      }

      const horizDist = Math.hypot(dest.x - h.position.x, dest.z - h.position.z);
      if (horizDist > 2.2 && moveSpeed > 0) {
        const step = computeObstacleAwareStep({
          x: h.position.x,
          z: h.position.z,
          destX: dest.x,
          destZ: dest.z,
          speed: moveSpeed,
          dt,
          radius: HUMVEE_CONFIG.collisionRadius,
          stuckBiasSign: h.stuckBiasSign ?? 1,
          obstacles: this.effectiveVehicleObstacles,
        });
        const movedDist = Math.hypot(step.x - h.position.x, step.z - h.position.z);
        if (movedDist < 0.04) {
          h.stuckTimer = (h.stuckTimer ?? 0) + dt;
          if (h.stuckTimer > 0.85) {
            h.stuckBiasSign = (h.stuckBiasSign ?? 1) > 0 ? -1 : 1;
            h.stuckTimer = 0;
          }
        } else {
          h.stuckTimer = 0;
        }
        h.position.set(
          THREE.MathUtils.clamp(step.x, WORLD_PLAYABLE_BOUNDS.minX + 6, WORLD_PLAYABLE_BOUNDS.maxX - 5),
          0.04,
          THREE.MathUtils.clamp(step.z, WORLD_PLAYABLE_BOUNDS.minZ + 6, WORLD_PLAYABLE_BOUNDS.maxZ - 6),
        );
        h.rig.group.position.copy(h.position);
        if (step.moved && (Math.abs(step.dirX) > 0.01 || Math.abs(step.dirZ) > 0.01)) {
          h.rig.group.rotation.y = Math.atan2(-step.dirX, -step.dirZ);
        }
        for (const w of h.rig.wheels) {
          w.rotation.x -= moveSpeed * dt * 2.2;
        }
      }

      const canHumveeFire =
        (h.isReserve && humveeReserveActive && (this.warDeclared || this.tankTargetPoint !== null)) ||
        (!h.isReserve && this.tankOrder === 'strike' && this.tankTargetPoint !== null);
      if (!canHumveeFire) return;

      const c2Humvee = this.queryCommanderTarget(h.position.x, h.position.z, 'ground_strike');
      if (!c2Humvee) return;
      const humveeAnchor = _vecC.set(c2Humvee.x, c2Humvee.y, c2Humvee.z);
      h.fireCooldown -= dt;
      if (h.fireCooldown <= 0) {
        h.fireCooldown = HUMVEE_CONFIG.cooldown + idx * 0.04;
        const enemyTank = this.tanks.find(
          (t) => t.faction === 'enemy' && t.alive && t.position.distanceTo(h.position) < 120,
        );
        const nearSoldier = !enemyTank
          ? this.groundUnits.find(
              (s) => s.faction === 'enemy' && s.alive && !s.dying && s.position.distanceTo(humveeAnchor) < 62,
            )
          : undefined;
        const targetPos = enemyTank ? enemyTank.position : nearSoldier ? nearSoldier.position : humveeAnchor;
        const dx = targetPos.x - h.position.x;
        const dz = targetPos.z - h.position.z;
        h.rig.turret.rotation.y = Math.atan2(-dx, -dz) - h.rig.group.rotation.y;

        if (enemyTank && (this.frameTick + idx) % 4 === 0) {
          const pAtgm = this.acquireProjectile(true, false, false);
          if (pAtgm) {
            h.rig.muzzle.getWorldPosition(pAtgm.position);
            const dir = _vecB.copy(enemyTank.position);
            dir.y += 1.4;
            dir.sub(pAtgm.position).normalize();
            pAtgm.active = true;
            pAtgm.fromEnemy = false;
            pAtgm.isMissile = true;
            pAtgm.velocity.copy(dir).multiplyScalar(145);
            pAtgm.targetSpeed = 145;
            pAtgm.damage = 135;
            pAtgm.blastRadius = 6.5;
            pAtgm.homing = true;
            pAtgm.coldTimer = 0;
            pAtgm.turnRate = 6.2;
            pAtgm.targetEnemyId = null;
            pAtgm.targetWorldPos = enemyTank.position.clone();
            pAtgm.life = 2.6;
            pAtgm.smokeTimer = 0;
            pAtgm.mesh.position.copy(pAtgm.position);
            pAtgm.mesh.scale.setScalar(0.85);
            pAtgm.mesh.lookAt(_vecC.copy(pAtgm.position).add(pAtgm.velocity));
            pAtgm.mesh.visible = true;
            this.fx.spawnLaunchPlume(pAtgm.position, false);
            this.audio.playMissileLaunch('manpads');
          }
        } else {
          const p = this.acquireProjectile(false, false, false, true);
          if (p) {
            h.rig.muzzle.getWorldPosition(p.position);
            const dir = _vecB.copy(targetPos);
            dir.y += 1.1;
            dir.sub(p.position).normalize();
            p.active = true;
            p.fromEnemy = false;
            p.isMissile = false;
            p.velocity.copy(dir).multiplyScalar(255);
            p.targetSpeed = 255;
            p.damage = HUMVEE_CONFIG.damage;
            p.blastRadius = HUMVEE_CONFIG.blastRadius;
            p.homing = false;
            p.coldTimer = 0;
            p.turnRate = 0;
            p.targetEnemyId = null;
            p.targetWorldPos = null;
            p.life = 1.4;
            p.mesh.position.copy(p.position);
            p.mesh.lookAt(_vecC.copy(p.position).add(p.velocity));
            p.mesh.visible = true;
            this.fx.spawnFireGlow(p.position, 0xfef08a, 0.4, 1.0, 0.08, 0.5);
            if (this.elapsedTime - this.lastSoldierAudioTime > 0.16) {
              this.lastSoldierAudioTime = this.elapsedTime;
              this.audio.playRifleShot();
            }
          }
        }
      }
    });

    // 2. Commandable Allied MLRS Rocket Launchers (6-rocket salvos — C2 task-distributed)
    const mlrsAssignments = assignCommanderArsenalTasks({
      unitCount: Math.max(1, this.alliedMlrsList.length),
      standoffRange: 175,
      originX: -205,
      originZ: 600,
      candidateTargets: this.collectCommanderCandidateTargets(),
    });

    this.alliedMlrsList.forEach((m, idx) => {
      if (!m.alive) return;
      m.smokeTimer = this.emitVehicleDamageSmoke(m.position, m.hp, m.maxHp, m.smokeTimer, dt);
      if (m.rig.reloadTimers && m.rig.railMissiles) {
        for (let k = 0; k < m.rig.reloadTimers.length; k++) {
          if (m.rig.reloadTimers[k] > 0) {
            m.rig.reloadTimers[k] = Math.max(0, m.rig.reloadTimers[k] - dt);
            if (m.rig.reloadTimers[k] <= 0 && m.rig.railMissiles[k]) {
              m.rig.railMissiles[k].visible = true;
            }
          }
        }
      }
      const mlrsReserveActive =
        m.isReserve && (m.reserveDeployed || (!this.reservesMobilized && autoReserve));
      if (m.isReserve && !mlrsReserveActive) return;

      const c2Mlrs = mlrsAssignments[idx]?.target ?? null;
      const dest = _vecA.copy(m.position);
      let moveSpeed = 0;
      if (m.isReserve && mlrsReserveActive) {
        const reserveAxis = c2Mlrs ? _vecB.set(c2Mlrs.x, 0.04, c2Mlrs.z) : this.resolveActiveReserveAxis();
        const targetCenter = m.battalion && !c2Mlrs
          ? (() => {
              const bWp = computeBattalionWaypoint({
                battalionId: m.battalion,
                unitIndex: m.id,
                unitX: m.position.x,
                unitZ: m.position.z,
                objectiveX: reserveAxis.x,
                objectiveZ: reserveAxis.z,
              });
              return _vecB.set(bWp.x, 0.04, bWp.z);
            })()
          : reserveAxis;
        const routed = this.resolveVehicleCommandDest(
          m.position,
          (idx % 2 === 0 ? -1 : 1) * 14,
          28,
          ALLIED_MLRS_CONFIG.collisionRadius,
          targetCenter,
        );
        if (m.position.distanceTo(reserveAxis) > 165) {
          dest.copy(routed);
          moveSpeed = ALLIED_MLRS_CONFIG.speed;
        }
      } else if (this.tankOrder === 'move' && this.tankTargetPoint) {
        const routed = this.resolveVehicleCommandDest(
          m.position,
          (idx % 2 === 0 ? -1 : 1) * 14,
          12,
          ALLIED_MLRS_CONFIG.collisionRadius,
          this.tankTargetPoint,
        );
        dest.copy(routed);
        moveSpeed = ALLIED_MLRS_CONFIG.speed;
      } else if (this.tankOrder === 'strike' && (this.tankTargetPoint || c2Mlrs)) {
        const strikeFocus = this.tankTargetPoint ?? _vecB.set(c2Mlrs!.x, 0.04, c2Mlrs!.z);
        if (m.position.distanceTo(strikeFocus) > 220) {
          const routed = this.resolveVehicleCommandDest(
            m.position,
            (idx % 2 === 0 ? -1 : 1) * 12,
            10,
            ALLIED_MLRS_CONFIG.collisionRadius,
            strikeFocus,
          );
          dest.copy(routed);
          moveSpeed = ALLIED_MLRS_CONFIG.speed;
        }
      }

      const horizDist = Math.hypot(dest.x - m.position.x, dest.z - m.position.z);
      if (horizDist > 2.8 && moveSpeed > 0) {
        const step = computeObstacleAwareStep({
          x: m.position.x,
          z: m.position.z,
          destX: dest.x,
          destZ: dest.z,
          speed: moveSpeed,
          dt,
          radius: ALLIED_MLRS_CONFIG.collisionRadius,
          stuckBiasSign: m.stuckBiasSign ?? 1,
          obstacles: this.effectiveVehicleObstacles,
        });
        const movedDist = Math.hypot(step.x - m.position.x, step.z - m.position.z);
        if (movedDist < 0.04) {
          m.stuckTimer = (m.stuckTimer ?? 0) + dt;
          if (m.stuckTimer > 0.85) {
            m.stuckBiasSign = (m.stuckBiasSign ?? 1) > 0 ? -1 : 1;
            m.stuckTimer = 0;
          }
        } else {
          m.stuckTimer = 0;
        }
        m.position.set(
          THREE.MathUtils.clamp(step.x, WORLD_PLAYABLE_BOUNDS.minX + 6, WORLD_PLAYABLE_BOUNDS.maxX - 5),
          0.04,
          THREE.MathUtils.clamp(step.z, WORLD_PLAYABLE_BOUNDS.minZ + 6, WORLD_PLAYABLE_BOUNDS.maxZ - 6),
        );
        m.rig.group.position.copy(m.position);
        if (step.moved && (Math.abs(step.dirX) > 0.01 || Math.abs(step.dirZ) > 0.01)) {
          m.rig.group.rotation.y = Math.atan2(-step.dirX, -step.dirZ);
        }
      }

      const canMlrsFire =
        shouldPlayerAuthorizedMissileFire({
          playerMissileCommanded:
            this.playerMissileAuthorized &&
            (this.missileAuthMode === 'all' || this.missileAuthMode === 'ballistic'),
          truceActive: this.truceTimer > 0,
          reserveTroopsOnlySummoned: !this.playerMissileAuthorized,
        }) &&
        (!m.isReserve || mlrsReserveActive);
      if (!canMlrsFire) return;

      m.fireCooldown -= dt;
      if (m.fireCooldown <= 0) {
        m.fireCooldown = ALLIED_MLRS_CONFIG.cooldown + idx * 0.5;
        const strikeBase = this.tankTargetPoint ?? this.resolveActiveReserveAxis();
        const dx = strikeBase.x - m.position.x;
        const dz = strikeBase.z - m.position.z;
        m.rig.yawGroup.rotation.y = Math.atan2(-dx, -dz) - m.rig.group.rotation.y;

        let fired = 0;
        for (let s = 0; s < ALLIED_MLRS_CONFIG.salvoCount; s++) {
          const p = this.acquireProjectile(true, false, false);
          if (!p) break;
          const tubeIdx = s % m.rig.muzzles.length;
          const muz = m.rig.muzzles[tubeIdx];
          muz.getWorldPosition(this._tmpOrigin);
          const tgt = new THREE.Vector3(
            strikeBase.x + (Math.random() - 0.5) * 18,
            1.2,
            strikeBase.z + (Math.random() - 0.5) * 18,
          );
          p.active = true;
          p.fromEnemy = false;
          p.isMissile = true;
          p.position.copy(this._tmpOrigin);
          p.velocity.set(
            (tgt.x - this._tmpOrigin.x) * 0.35,
            58 + s * 2.5,
            (tgt.z - this._tmpOrigin.z) * 0.35,
          );
          p.targetSpeed = 178;
          p.damage = ALLIED_MLRS_CONFIG.rocketDamage;
          p.blastRadius = ALLIED_MLRS_CONFIG.rocketBlastRadius;
          p.homing = true;
          p.coldTimer = 0;
          p.turnRate = 5.6;
          p.targetEnemyId = null;
          p.targetWorldPos = tgt;
          p.life = 10.0;
          p.smokeTimer = 0;
          p.mesh.position.copy(this._tmpOrigin);
          p.mesh.scale.setScalar(1.55);
          p.mesh.lookAt(_vecC.copy(this._tmpOrigin).add(p.velocity));
          p.mesh.visible = true;
          if (m.rig.railMissiles?.[tubeIdx] && m.rig.reloadTimers) {
            m.rig.railMissiles[tubeIdx].visible = false;
            m.rig.reloadTimers[tubeIdx] = 7.5;
          }
          this._tmpBackDir.set(
            this._tmpOrigin.x - tgt.x,
            -6,
            this._tmpOrigin.z - tgt.z,
          );
          this.fx.spawnOrganizedLaunchPlume(this._tmpOrigin, this._tmpBackDir, true, true);
          fired++;
        }
        if (fired > 0) {
          this.audio.playMlrsSalvoLaunch(fired);
        }
      }
    });
  }

  private updateSupportEntities(dt: number): void {
    // 1. Allied Swarm Drones
    for (let i = this.swarmDrones.length - 1; i >= 0; i--) {
      const d = this.swarmDrones[i];
      d.life -= dt;
      const airTgt =
        d.targetEnemyId !== null
          ? this.enemies.find((e) => e.id === d.targetEnemyId && !e.crashing)
          : null;
      if (airTgt) d.targetPos.copy(airTgt.position);

      const dir = _vecA.copy(d.targetPos).sub(d.position);
      const dist = dir.length();
      if (dist < 4.5 || d.life <= 0) {
        this.fx.spawnExplosion(d.position, 1.0, this.camera.position);
        this.audio.playExplosion(0.8);
        if (airTgt) this.damageEnemyAircraft(airTgt, 180);
        else this.damageWorldStructureAtPoint(d.position, 10, 145);
        this.scene.remove(d.mesh);
        this.swarmDrones.splice(i, 1);
        continue;
      }
      dir.normalize().multiplyScalar(58);
      d.velocity.lerp(dir, dt * 4.5);
      d.position.addScaledVector(d.velocity, dt);
      d.mesh.position.copy(d.position);
      d.mesh.lookAt(_vecB.copy(d.position).add(d.velocity));
    }

    // 2. Cargo Transport C-130 dropping Paratroopers
    for (let i = this.cargoPlanes.length - 1; i >= 0; i--) {
      const c = this.cargoPlanes[i];
      c.life -= dt;
      c.position.addScaledVector(c.velocity, dt);
      c.mesh.position.copy(c.position);
      c.dropTimer -= dt;
      if (c.dropsRemaining > 0 && c.dropTimer <= 0) {
        c.dropsRemaining--;
        c.dropTimer = 0.65;
        const pMesh = buildParatrooperRig(this.sketchfabRegistry);
        const dropPos = c.position.clone().add(new THREE.Vector3((Math.random() - 0.5) * 14, -4, 0));
        pMesh.position.copy(dropPos);
        this.scene.add(pMesh);
        this.paratroopers.push({ position: dropPos, mesh: pMesh });
      }
      if (c.life <= 0) {
        this.scene.remove(c.mesh);
        this.cargoPlanes.splice(i, 1);
      }
    }

    // 3. Paratroopers drifting down and joining allied squad
    for (let i = this.paratroopers.length - 1; i >= 0; i--) {
      const pt = this.paratroopers[i];
      pt.position.y -= 13.5 * dt;
      pt.position.x += Math.sin(this.elapsedTime * 2 + i) * 1.2 * dt;
      pt.mesh.position.copy(pt.position);
      if (pt.position.y <= 0.1) {
        this.scene.remove(pt.mesh);
        this.paratroopers.splice(i, 1);
        const landed = this.spawnGroundSoldier(
          'ally',
          i % 2 === 0 ? 'infantry' : 'sniper',
          new THREE.Vector3(pt.position.x, 0.04, pt.position.z),
          false,
          null,
          false,
          true,
          'ctu',
          false,
          null,
          true,
        );
        landed.escortOrderIndex = i;
      }
    }
  }

  private spawnSoldierTracer(
    muzzle: THREE.Object3D | THREE.Vector3,
    targetPos: THREE.Vector3,
    fromEnemy: boolean,
  ): void {
    const p = this.acquireProjectile(false, fromEnemy, false, true);
    if (!p) return;
    if (muzzle instanceof THREE.Vector3) {
      p.position.copy(muzzle);
    } else {
      muzzle.getWorldPosition(p.position);
    }
    const dir = _vecB.copy(targetPos);
    dir.y += 1.1;
    dir.sub(p.position).normalize();
    p.active = true;
    p.fromEnemy = fromEnemy;
    p.isMissile = false;
    p.velocity.copy(dir).multiplyScalar(230);
    p.targetSpeed = 230;
    p.damage = 0;
    p.blastRadius = 1;
    p.homing = false;
    p.coldTimer = 0;
    p.turnRate = 0;
    p.targetEnemyId = null;
    p.targetWorldPos = null;
    p.life = 0.45;
    p.mesh.position.copy(p.position);
    p.mesh.lookAt(_vecC.copy(p.position).add(p.velocity));
    p.mesh.visible = true;
    this.fx.spawnFireGlow(p.position, 0xffd166, 0.35, 0.85, 0.08, 0.4);
  }

  private updateCiws(dt: number): void {
    if (!this.warDeclared) return;
    this.ciwsTimer -= dt;
    if (this.ciwsTimer > 0) return;

    const incomingMissile = this.projectiles.find((p) => p.active && p.fromEnemy);
    const closeEnemy = this.enemies.find(
      (e) => !e.crashing && e.position.distanceTo(this.playerPos) < 125,
    );
    const targetPos = incomingMissile
      ? incomingMissile.position
      : closeEnemy
      ? closeEnemy.position
      : null;

    if (!targetPos) return;

    this.ciwsTimer = Math.max(0.14, 0.32 - (this.upgrades.closeInLevel - 1) * 0.04);
    for (const turret of this.batteries.ciwsTurrets) {
      const worldBase = _vecA;
      turret.yawGroup.getWorldPosition(worldBase);
      const dx = targetPos.x - worldBase.x;
      const dy = targetPos.y - worldBase.y;
      const dz = targetPos.z - worldBase.z;
      turret.yawGroup.rotation.y = Math.atan2(-dx, -dz);
      turret.pitchGroup.rotation.x = Math.atan2(dy, Math.hypot(dx, dz));
      turret.barrelCluster.rotation.z += 1.4;

      const muz = _vecB;
      turret.muzzle.getWorldPosition(muz);
      this.fx.spawnFireGlow(muz, 0xfef08a, 0.5, 1.3, 0.1, 0.6);
    }

    if (incomingMissile) {
      incomingMissile.active = false;
      incomingMissile.mesh.visible = false;
      this.fx.spawnExplosion(targetPos, 0.72, this.camera.position);
      this.audio.playExplosion(0.65);
      this.kills++;
      this.credits += 45;
      this.score += 80;
      this.updateBestScore();
    } else if (closeEnemy) {
      this.damageEnemyAircraft(closeEnemy, 11 + this.upgrades.closeInLevel * 3);
    }
    this.audio.playCiwsBurst();
  }

  private interceptEnemyMissile(m: ActiveProjectile, pos: THREE.Vector3): void {
    m.active = false;
    m.mesh.visible = false;
    this.fx.spawnExplosion(pos, 0.75, this.camera.position);
    this.audio.playExplosion(0.65);
    this.audio.playHitMarker();
    this.kills++;
    this.credits += 45;
    this.score += 80;
    this.updateBestScore();
  }

  private updateProjectiles(dt: number): void {
    for (const p of this.projectiles) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }

      const prevX = p.position.x;
      const prevY = p.position.y;
      const prevZ = p.position.z;

      if (p.isAirDefenseSam && !p.fromEnemy) {
        // Resolve nearest alive airborne target (aircraft first, else high-altitude hostile missile)
        let airTargetPos: THREE.Vector3 | null = null;
        const lockedEnemy =
          p.targetEnemyId !== null
            ? this.enemies.find((e) => e.id === p.targetEnemyId && !e.crashing)
            : null;
        let airTargetVel: THREE.Vector3 | null = null;
        if (lockedEnemy) {
          airTargetPos = lockedEnemy.position;
          airTargetVel = lockedEnemy.velocity;
        } else if (this.enemies.length > 0) {
          let bestEnemy: ActiveEnemy | null = null;
          let bestDist = Infinity;
          for (const e of this.enemies) {
            if (e.crashing) continue;
            const d = e.position.distanceTo(p.position);
            if (d < bestDist) {
              bestDist = d;
              bestEnemy = e;
            }
          }
          if (bestEnemy) {
            airTargetPos = bestEnemy.position;
            airTargetVel = bestEnemy.velocity;
          }
        }
        if (!airTargetPos) {
          for (const em of this.projectiles) {
            if (em.active && em.fromEnemy && em.isMissile && em.position.y >= 12) {
              airTargetPos = em.position;
              airTargetVel = em.velocity;
              break;
            }
          }
        }

        const step = computeSamFlightStep({
          pos: p.position,
          vel: p.velocity,
          targetSpeed: p.targetSpeed,
          turnRate: p.turnRate,
          climbTimer: p.samClimbTimer,
          dt,
          aerialTarget: airTargetPos,
          targetVel: airTargetVel,
          minSkyFloor: 22,
        });
        p.samClimbTimer = step.climbTimer;
        p.position.set(step.pos.x, step.pos.y, step.pos.z);
        p.velocity.set(step.vel.x, step.vel.y, step.vel.z);
        p.mesh.position.copy(p.position);
        p.mesh.lookAt(_vecA.copy(p.position).add(p.velocity));

        p.smokeTimer -= dt;
        if (p.smokeTimer <= 0) {
          p.smokeTimer = p.isHypersonic ? 0.024 : 0.04;
          this.fx.spawnSmokePuff(
            p.position,
            p.isHypersonic ? 0xbae6fd : 0xe2e8f0,
            p.isHypersonic ? 0.65 : 0.5,
            2.4,
            0.55,
            0.48,
            0.8,
            0.5,
          );
        }

        if (step.shouldAirburst) {
          this.fx.spawnExplosion(
            p.position,
            p.isHypersonic ? 1.15 : 0.85,
            this.camera.position,
          );
          this.audio.playExplosion(0.65);
          p.active = false;
          p.mesh.visible = false;
          continue;
        }
      } else if (p.isSubmarineMissile && !p.fromEnemy) {
        p.ballisticTimer += dt;
        const sStep = computeSubmarineMissileStep({
          pos: p.position,
          vel: p.velocity,
          target: p.targetWorldPos ?? { x: -168, y: 4, z: -850 },
          elapsedFlight: p.ballisticTimer,
          cruiseSpeed: p.targetSpeed,
          wasUnderwater: p.wasUnderwater,
          dt,
        });
        if (sStep.justBreachedSurface) {
          _vecA.set(sStep.pos.x, 0.8, sStep.pos.z);
          this.fx.spawnSmokePuff(
            _vecA,
            0xe0f2fe,
            2.6,
            10.5,
            2.2,
            0.9,
            1.6,
            2.2,
          );
          this.fx.spawnLaunchPlume(_vecA, true);
        }
        p.wasUnderwater = sStep.underwater;
        p.climbingClear = p.position.y < 36;
        p.position.set(sStep.pos.x, sStep.pos.y, sStep.pos.z);
        p.velocity.set(sStep.vel.x, sStep.vel.y, sStep.vel.z);
        p.mesh.position.copy(p.position);
        p.mesh.lookAt(_vecA.copy(p.position).add(p.velocity));

        p.smokeTimer -= dt;
        if (p.smokeTimer <= 0) {
          p.smokeTimer = 0.025;
          this.fx.spawnSmokePuff(
            p.position,
            sStep.underwater ? 0xe0f2fe : 0xf1f5f9,
            1.4,
            5.0,
            1.25,
            0.72,
            1.7,
            0.95,
          );
        }
      } else if (p.isBallistic && !p.fromEnemy) {
        p.ballisticTimer += dt;
        const bStep = computeBallisticMissileStep({
          pos: p.position,
          vel: p.velocity,
          target: p.targetWorldPos ?? { x: -168, y: 4, z: -850 },
          elapsedFlight: p.ballisticTimer,
          cruiseSpeed: p.targetSpeed,
          dt,
        });
        p.climbingClear = bStep.climbingClear;
        p.position.set(bStep.pos.x, bStep.pos.y, bStep.pos.z);
        p.velocity.set(bStep.vel.x, bStep.vel.y, bStep.vel.z);
        p.mesh.position.copy(p.position);
        p.mesh.lookAt(_vecA.copy(p.position).add(p.velocity));

        p.smokeTimer -= dt;
        if (p.smokeTimer <= 0) {
          p.smokeTimer = 0.025;
          this.fx.spawnSmokePuff(
            p.position,
            0xf1f5f9,
            1.45,
            4.8,
            1.25,
            0.72,
            1.8,
            0.85,
          );
        }
      } else {
        if (p.coldTimer > 0) {
          p.coldTimer -= dt;
          p.position.addScaledVector(p.velocity, dt);
          p.mesh.position.copy(p.position);
          p.mesh.lookAt(_vecA.copy(p.position).add(p.velocity));
          if (p.isMissile) {
            p.smokeTimer -= dt;
            if (p.smokeTimer <= 0) {
              p.smokeTimer = 0.045;
              this.fx.spawnSmokePuff(p.position, 0xe2e8f0, 0.55, 2.2, 0.55, 0.45, 0.8, 0.45);
            }
          }
          if (p.coldTimer <= 0) {
            this.fx.spawnLaunchPlume(p.position, true);
          }
          continue;
        }

        if (p.homing) {
          const tgt =
            p.targetEnemyId !== null
              ? this.enemies.find((e) => e.id === p.targetEnemyId && !e.crashing)
              : null;
          const steerTarget = tgt ? tgt.position : p.targetWorldPos;
          if (steerTarget) {
            _vecA.copy(steerTarget).sub(p.position).normalize().multiplyScalar(p.targetSpeed);
            p.velocity.lerp(_vecA, Math.min(1, p.turnRate * dt));
          }
        }

        // Apply gravity arc for hostile ballistic MLRS rockets
        if (p.fromEnemy && p.isMissile && !p.homing && p.blastRadius >= 7) {
          p.velocity.y -= 14.5 * dt;
        }

        if (p.isMissile) {
          p.smokeTimer -= dt;
          if (p.smokeTimer <= 0) {
            p.smokeTimer = p.isHypersonic ? 0.025 : 0.045;
            this.fx.spawnSmokePuff(
              p.position,
              p.fromEnemy ? 0x6b7280 : p.isHypersonic ? 0xbae6fd : 0xe2e8f0,
              p.isHypersonic ? 0.65 : 0.5,
              2.4,
              0.55,
              0.48,
              0.8,
              0.5,
            );
          }
        }

        p.position.addScaledVector(p.velocity, dt);
        p.mesh.position.copy(p.position);
        p.mesh.lookAt(_vecA.copy(p.position).add(p.velocity));
      }

      // Swept segment-vs-wall collision so high-speed shells, bullets, and rockets cleanly breach 14.5m border walls
      // Skip friendly wall/structure collisions while ballistic missile is boosting skyward clear of our own silos
      if (!p.fromEnemy && !p.isAirDefenseSam && !((p.isBallistic || p.isSubmarineMissile) && p.climbingClear) && p.damage > 0) {
        let hitWallSegment = false;
        for (const w of this.nationWalls) {
          if (w.destroyed) continue;
          const wallHit = segmentIntersectsWallBox(
            prevX,
            prevY,
            prevZ,
            p.position.x,
            p.position.y,
            p.position.z,
            w,
            IRAQ_BORDER_PERIMETER.wallHeight,
            p.isMissile ? 2.2 : 0.9,
          );
          if (wallHit.hit) {
            this.applyNationWallDamage(w, new THREE.Vector3(wallHit.hitX, wallHit.hitY, wallHit.hitZ), p.damage);
            p.active = false;
            p.mesh.visible = false;
            hitWallSegment = true;
            break;
          }
        }
        if (hitWallSegment) continue;
      }

      if (p.position.y <= 0.45 && !p.isAirDefenseSam && !(p.isSubmarineMissile && (p.wasUnderwater || p.climbingClear))) {
        p.active = false;
        p.mesh.visible = false;
        if (p.fromEnemy) {
          this.lastBombardmentPos.copy(p.position);
          this.bombardmentCoverTimer = 5.5;
          if (p.enemyKind === 'emp_asat') {
            this.fx.spawnEmpWave(p.position);
            this.empDisruptionTimer = 7.5;
          } else if (p.enemyKind === 'thermobaric' || p.enemyKind === 'orbital_strike') {
            this.fx.spawnThermobaricFlash(p.position, this.camera.position);
            this.fx.spawnBlastCraterAndRubble(p.position, 1.65);
          } else {
            this.fx.spawnExplosion(p.position, 0.9, this.camera.position);
            this.fx.spawnBlastCraterAndRubble(p.position, 0.85);
          }
          this.addActiveFire(p.position, 0.9, 14);
          this.audio.playExplosion(p.enemyKind === 'thermobaric' || p.enemyKind === 'orbital_strike' ? 1.4 : 0.75);
          this.damageWorldStructureAtPoint(p.position, 4.5, p.damage * 2.5);

          if (Math.hypot(p.position.x, p.position.z - 24) <= 28) {
            this.damageHqComplex(p.position, p.damage * 2.2);
          }

          if (this.combatMode === 'tank' && this.playerTankPos.distanceTo(p.position) < 12) {
            this.playerTankHp = Math.max(0, this.playerTankHp - p.damage * 0.7);
            if (this.playerTankHp <= 0) {
              this.returnToGroundDefense();
            }
          } else {
            this.baseHp = applyBaseDamage(this.baseHp, p.damage).nextHp;
          }
          for (const at of this.tanks) {
            if (at.faction === 'ally' && at.alive && at.position.distanceTo(p.position) < 12) {
              at.hp -= p.damage * 3.5;
              if (at.hp <= 0) {
                at.hp = 0;
                at.alive = false;
                at.wreckTimer = 8.0;
                this.registerVehicleWreck('tank', at.id, at.rig.group, at.position, at.id % 2 === 0 ? 1 : -1);
                this.fx.spawnExplosion(at.position, 1.35, this.camera.position);
                this.audio.playExplosion(0.95);
              }
            }
          }
          for (const hm of this.humvees) {
            if (hm.alive && hm.position.distanceTo(p.position) < 12) {
              hm.hp -= p.damage * 3.2;
              if (hm.hp <= 0) {
                hm.hp = 0;
                hm.alive = false;
                this.registerVehicleWreck('humvee', hm.id, hm.rig.group, hm.position, hm.id % 2 === 0 ? 1 : -1);
                this.fx.spawnExplosion(hm.position, 1.0, this.camera.position);
                this.audio.playExplosion(0.75);
              }
            }
          }
          for (const s of this.groundUnits) {
            if (s.faction === 'ally' && s.alive && !s.dying && s.position.distanceTo(p.position) < Math.max(9, p.blastRadius + 2)) {
              s.hp -= p.damage * 3.8;
              if (s.hp <= 0) {
                this.markSoldierDying(s);
              }
            }
          }
        } else if (p.damage > 0) {
          const isExplosive = p.isMissile || p.blastRadius >= 2.2;
          const hitStruct = this.damageWorldStructureAtPoint(p.position, p.blastRadius, p.damage);
          if (isExplosive) {
            if (!hitStruct) {
              this.fx.spawnTankShellBlast(p.position, this.camera.position);
              this.addActiveFire(p.position, 0.95, 14);
              this.audio.playExplosion(0.85);
            }
            const splashR = Math.max(3.5, p.blastRadius);
            for (const t of this.tanks) {
              if (t.faction === 'enemy' && t.alive && t.position.distanceTo(p.position) <= splashR + 3) {
                this.damageEnemyTank(t, p.damage);
              }
            }
            for (const m of this.enemyMlrsUnits) {
              if (m.alive && m.position.distanceTo(p.position) <= splashR + 4) {
                this.damageEnemyMlrs(m, p.damage);
              }
            }
            for (const s of this.groundUnits) {
              if (s.faction === 'enemy' && s.alive && !s.dying && s.position.distanceTo(p.position) <= splashR + 2) {
                s.hp -= p.damage;
                if (s.hp <= 0) {
                  this.markSoldierDying(s);
                  this.kills++;
                  this.credits += 75;
                  this.score += 110;
                  this.updateBestScore();
                }
              }
            }
          }
        }
        continue;
      }

      if (p.fromEnemy) {
        // Enemy missiles can impact skyscrapers mid-flight!
        if (p.isMissile && p.position.y <= 46) {
          this.damageWorldStructureAtPoint(p.position, 2.2, p.damage * 2.2);
        }
        continue;
      }

      let hitSomething = false;

      // 1. Mid-air missile interception against incoming hostile missiles
      const interceptRad = p.isMissile ? 7.5 : 3.2;
      const interceptRadSq = interceptRad * interceptRad;
      for (const em of this.projectiles) {
        if (!em.active || !em.fromEnemy || !em.isMissile) continue;
        if (em.position.distanceToSquared(p.position) <= interceptRadSq) {
          this.interceptEnemyMissile(em, em.position);
          p.active = false;
          p.mesh.visible = false;
          hitSomething = true;
          break;
        }
      }
      if (hitSomething) continue;

      // 2. Hostile Aircraft
      const airHitRad = p.isMissile ? Math.max(4.8, p.blastRadius * 0.55) : 4.2;
      const airHitRadSq = airHitRad * airHitRad;
      for (const e of this.enemies) {
        if (e.crashing) continue;
        if (e.position.distanceToSquared(p.position) <= airHitRadSq) {
          this.damageEnemyAircraft(e, p.damage);
          if (p.isMissile) {
            this.fx.spawnExplosion(p.position, p.isHypersonic ? 1.45 : 1.0, this.camera.position);
            this.audio.playExplosion(p.isHypersonic ? 1.2 : 0.8);
          }
          p.active = false;
          p.mesh.visible = false;
          hitSomething = true;
          break;
        }
      }
      if (hitSomething) continue;

      // Air-Defense SAMs stay strictly in high sky and NEVER hit ground targets or city buildings
      if (p.isAirDefenseSam) continue;

      // 3. Enemy Tanks & MLRS Launchers
      if (p.damage > 0) {
        const tankRad = p.isMissile ? p.blastRadius : 3.8;
        const tankRadSq = tankRad * tankRad;
        for (const t of this.tanks) {
          if (t.faction === 'enemy' && t.alive && t.position.distanceToSquared(p.position) <= tankRadSq) {
            this.damageEnemyTank(t, p.damage);
            p.active = false;
            p.mesh.visible = false;
            hitSomething = true;
            break;
          }
        }
        if (hitSomething) continue;

        const mlrsRad = p.isMissile ? p.blastRadius : 4.5;
        const mlrsRadSq = mlrsRad * mlrsRad;
        for (const m of this.enemyMlrsUnits) {
          if (m.alive && m.position.distanceToSquared(p.position) <= mlrsRadSq) {
            this.damageEnemyMlrs(m, p.damage);
            p.active = false;
            p.mesh.visible = false;
            hitSomething = true;
            break;
          }
        }
      }
      if (hitSomething) continue;

      // 4. Enemy Ground Soldiers
      if (p.damage > 0) {
        const solRad = p.isMissile ? p.blastRadius : 2.2;
        const solRadSq = solRad * solRad;
        for (const s of this.groundUnits) {
          if (s.faction === 'enemy' && s.alive && !s.dying) {
            if (s.position.distanceToSquared(p.position) <= solRadSq) {
              s.hp -= p.damage;
              this.audio.playHitMarker();
              if (s.hp <= 0) {
                this.markSoldierDying(s);
                this.kills++;
                this.credits += 75;
                this.score += 110;
                this.updateBestScore();
              }
              p.active = false;
              p.mesh.visible = false;
              hitSomething = true;
              break;
            }
          }
        }
      }
      if (hitSomething) continue;

      // 5. Buildings, Embassies, Palaces & Strategic Infrastructure
      if (
        p.damage > 0 &&
        !(p.isBallistic && p.climbingClear) &&
        this.damageWorldStructureAtPoint(p.position, p.isMissile ? 4 : 1.5, p.damage)
      ) {
        p.active = false;
        p.mesh.visible = false;
      }
    }
  }

  private updateSeekerLock(dt: number): void {
    let bestId: number | null = null;
    let bestNdcDist = 0.28;
    let bestInfo: LockedTargetInfo | null = null;

    for (const e of this.enemies) {
      if (e.crashing) continue;
      _vecA.copy(e.position).project(this.camera);
      if (_vecA.z > 1) continue;
      const sx = (_vecA.x + 1) * 0.5;
      const sy = (1 - _vecA.y) * 0.5;
      const ndcDist = Math.hypot(_vecA.x, _vecA.y);
      if (ndcDist < bestNdcDist) {
        bestNdcDist = ndcDist;
        bestId = e.id;
        bestInfo = {
          id: e.id,
          codeName: ENEMY_CONFIGS[e.type].codeName,
          distance: Math.round(e.position.distanceTo(this.camera.position)),
          hp: Math.max(0, Math.round(e.hp)),
          maxHp: e.maxHp,
          lockProgress: 0,
          isLocked: false,
          screenX: sx,
          screenY: sy,
          onScreen: sx >= 0.05 && sx <= 0.95 && sy >= 0.05 && sy <= 0.95,
        };
      }
    }

    if (bestId !== this.seekerCandidateId) {
      this.seekerCandidateId = bestId;
      this.seekerLockProgress = 0;
    }

    const cand = bestId !== null ? this.enemies.find((e) => e.id === bestId) : null;
    this.seekerLockProgress = advanceSeekerLock({
      currentLock: this.seekerLockProgress,
      hasTargetInCone: cand !== null && cand !== undefined,
      ndcDist: bestNdcDist,
      isStealth: cand?.type === 'stealth',
      canHardLockStealth: Boolean(cand?.canLockHoming),
      radarLevel: this.upgrades.radarLevel,
      dt,
    });

    if (bestInfo) {
      bestInfo.lockProgress = this.seekerLockProgress;
      bestInfo.isLocked = this.seekerLockProgress >= 0.85;
      if (this.activeWeapon === 'manpads' && bestInfo.lockProgress > 0.25) {
        this.audio.playSeekerTone(bestInfo.isLocked);
      }
    }
    this.lockedTarget = bestInfo;
  }

  private emitHud(): void {
    const radarBlips: RadarBlip[] = [];

    for (const rig of this.batteries.embassies) {
      const emb = this.embassies.find((e) => e.id === rig.id);
      const dx = rig.worldPos.x - this.playerPos.x;
      const dz = rig.worldPos.z - this.playerPos.z;
      radarBlips.push({
        id: rig.id === 'us_embassy' ? -1 : rig.id === 'ru_embassy' ? -2 : -3,
        kind: 'embassy',
        x: THREE.MathUtils.clamp(dx / RADAR_MAX_RANGE, -0.92, 0.92),
        z: THREE.MathUtils.clamp(dz / RADAR_MAX_RANGE, -0.92, 0.92),
        atWar: Boolean(emb?.atWar),
        detectedStrength: 1,
      });
    }

    // Naval Carrier + Nuclear Submarine blips
    radarBlips.push({
      id: -10,
      kind: 'naval',
      x: THREE.MathUtils.clamp((this.batteries.carrierDeckOrigin.x - this.playerPos.x) / RADAR_MAX_RANGE, -0.94, 0.94),
      z: THREE.MathUtils.clamp((this.batteries.carrierDeckOrigin.z - this.playerPos.z) / RADAR_MAX_RANGE, -0.94, 0.94),
      atWar: false,
      detectedStrength: 0.95,
    });
    radarBlips.push({
      id: -11,
      kind: 'submarine',
      x: THREE.MathUtils.clamp((this.submarine.x - this.playerPos.x) / RADAR_MAX_RANGE, -0.94, 0.94),
      z: THREE.MathUtils.clamp((this.submarine.z - this.playerPos.z) / RADAR_MAX_RANGE, -0.94, 0.94),
      atWar: false,
      detectedStrength: 1.0,
    });
    for (let bi = 0; bi < this.bridges.length; bi++) {
      const br = this.bridges[bi];
      radarBlips.push({
        id: -200 - bi,
        kind: 'bridge',
        x: THREE.MathUtils.clamp((br.x - this.playerPos.x) / (RADAR_MAX_RANGE * 5.2), -0.94, 0.94),
        z: THREE.MathUtils.clamp((br.z - this.playerPos.z) / (RADAR_MAX_RANGE * 5.2), -0.94, 0.94),
        atWar: br.destroyed,
        detectedStrength: 0.78,
      });
    }

    for (const e of this.enemies) {
      if (e.crashing || e.radarStrength < 0.14) continue;
      const dx = e.position.x - this.playerPos.x;
      const dz = e.position.z - this.playerPos.z;
      radarBlips.push({
        id: e.id,
        kind: 'aircraft',
        x: THREE.MathUtils.clamp(dx / RADAR_MAX_RANGE, -0.94, 0.94),
        z: THREE.MathUtils.clamp(dz / RADAR_MAX_RANGE, -0.94, 0.94),
        atWar: true,
        detectedStrength: e.radarStrength,
      });
    }

    for (const t of this.tanks) {
      if (t.faction !== 'enemy' || !t.alive) continue;
      const dx = t.position.x - this.playerPos.x;
      const dz = t.position.z - this.playerPos.z;
      radarBlips.push({
        id: t.id + 7000,
        kind: 'armor',
        x: THREE.MathUtils.clamp(dx / RADAR_MAX_RANGE, -0.94, 0.94),
        z: THREE.MathUtils.clamp(dz / RADAR_MAX_RANGE, -0.94, 0.94),
        atWar: true,
        detectedStrength: 0.95,
      });
    }

    for (const s of this.groundUnits) {
      if (s.faction !== 'enemy' || !s.alive || s.dying) continue;
      const dx = s.position.x - this.playerPos.x;
      const dz = s.position.z - this.playerPos.z;
      radarBlips.push({
        id: s.id + 5000,
        kind: 'soldier',
        x: THREE.MathUtils.clamp(dx / RADAR_MAX_RANGE, -0.94, 0.94),
        z: THREE.MathUtils.clamp(dz / RADAR_MAX_RANGE, -0.94, 0.94),
        atWar: true,
        detectedStrength: 0.9,
      });
    }

    for (const site of this.secretSites) {
      if (!site.revealed || site.destroyed) continue;
      const dx = site.position[0] - this.playerPos.x;
      const dz = site.position[2] - this.playerPos.z;
      radarBlips.push({
        id: 9200 + this.secretSites.indexOf(site),
        kind: 'secret',
        x: THREE.MathUtils.clamp(dx / RADAR_MAX_RANGE, -0.94, 0.94),
        z: THREE.MathUtils.clamp(dz / RADAR_MAX_RANGE, -0.94, 0.94),
        atWar: true,
        detectedStrength: 1.0,
      });
    }

    for (let ni = 0; ni < this.nations.length; ni++) {
      const n = this.nations[ni];
      const spec = getNationSpec(n.id);
      const dx = spec.palacePos[0] - this.playerPos.x;
      const dz = spec.palacePos[2] - this.playerPos.z;
      radarBlips.push({
        id: -100 - ni,
        kind: 'nation',
        x: THREE.MathUtils.clamp(dx / (RADAR_MAX_RANGE * 5.2), -0.94, 0.94),
        z: THREE.MathUtils.clamp(dz / (RADAR_MAX_RANGE * 5.2), -0.94, 0.94),
        atWar: n.atWar,
        detectedStrength: 0.85,
      });
    }

    const insideEmbassy =
      isInsideOurEmbassy(this.playerPos.x, this.playerPos.z) ||
      isInsideCityEmbassy(this.playerPos.x, this.playerPos.z) !== null;
    const nearIntelConsole = isNearIntelConsole(this.playerPos.x, this.playerPos.z);
    const nearHqDesk = isNearHqDesk(this.playerPos.x, this.playerPos.z);
    const nearConvoyVehicle = this.combatMode === 'ground' && this.isPlayerNearConvoy();
    const insideForeignPalace = isInsideForeignPalace(this.playerPos.x, this.playerPos.z);
    const nearForeignChair = isNearForeignPalaceChair(this.playerPos.x, this.playerPos.z);

    // Single-pass aggregation across all ground soldiers (replaces 8 redundant passes)
    let surrenderingEnemiesCount = 0;
    let imprisonedCellsActive = 0;
    let prisonInTransitCount = 0;
    let intelOfficersCount = 0;
    let alliedSoldiersAlive = 0;
    let enemySoldiersAlive = 0;
    const branchUnitCounts = { iraq_army: 0, pmf: 0, ctu: 0, snipers: 0, tunnel_reserve: 0 };
    const activeBattalionCounts: Record<ReserveBattalionId, number> = {
      spearhead_armor: 0,
      overwatch_support: 0,
      flank_capture: 0,
      special_intel: 0,
    };

    for (let j = 0; j < this.groundUnits.length; j++) {
      const u = this.groundUnits[j];
      if (!u.alive) continue;
      if (u.detaineeStage === 'cell_imprisoned') {
        imprisonedCellsActive++;
      }
      if (u.dying) continue;

      if (
        u.detaineeStage === 'field_arrested' ||
        u.detaineeStage === 'in_vehicle_transit' ||
        u.detaineeStage === 'escorted_to_cell'
      ) {
        prisonInTransitCount++;
      }

      if (u.faction === 'enemy') {
        enemySoldiersAlive++;
        if (u.captureStatus === 'surrendering') {
          surrenderingEnemiesCount++;
        }
      } else {
        alliedSoldiersAlive++;
        if (u.branch === 'intl_intel') intelOfficersCount++;
        else if (u.branch === 'iraq_army') branchUnitCounts.iraq_army++;
        else if (u.branch === 'pmf') branchUnitCounts.pmf++;
        else if (u.branch === 'ctu') branchUnitCounts.ctu++;
        if (u.role === 'sniper') branchUnitCounts.snipers++;
        if (u.isTunnelReserve) branchUnitCounts.tunnel_reserve++;
        if (u.battalion) activeBattalionCounts[u.battalion]++;
      }
    }

    let alliedTanksAlive = 0;
    for (let j = 0; j < this.tanks.length; j++) {
      if (this.tanks[j].faction === 'ally' && this.tanks[j].alive) alliedTanksAlive++;
    }
    let alliedHumveesAlive = 0;
    for (let j = 0; j < this.humvees.length; j++) {
      if (this.humvees[j].alive) alliedHumveesAlive++;
    }

    this.onHudUpdate({
      screenState: this.screenState,
      combatMode: this.combatMode,
      selectedJet: this.selectedJet,
      squadOrder: this.squadOrder,
      tankOrder: this.tankOrder,
      tankTargetPoint: this.tankTargetPoint
        ? { x: Math.round(this.tankTargetPoint.x), z: Math.round(this.tankTargetPoint.z) }
        : null,
      timeOfDay: this.timeOfDay,
      weather: this.weather,
      thermalActive: this.thermalActive,
      warDeclared: this.warDeclared,
      ewJamActive: this.ewJamTimer > 0,
      weaponHolstered: this.weaponHolstered,
      reservesMobilized: this.reservesMobilized,
      convoyDriveMode: this.convoyDriveMode,
      convoyDestination: this.convoyDestination,
      convoySpeedKmh: Math.round(Math.abs(this.convoySpeed) * 3.4),
      poetryTrackIndex: this.poetryTrackIndex,
      insideEmbassy,
      nearIntelConsole,
      nearHqDesk,
      nearConvoyVehicle,
      hqSeated: this.hqSeated,
      paradeSeated: this.paradeSeated,
      nearParadeSeat: this.combatMode === 'ground' && isNearParadeStand(this.playerPos.x, this.playerPos.z),
      paradeMode: this.paradeMode,
      paradeActive: !this.warDeclared && this.paradeActive,
      paradeCustomConfig: { ...this.paradeCustomConfig },
      ballisticLaunchCount: this.ballisticLaunchCount,
      ballisticRemaining: this.ballisticSalvoRemaining,
      designatedTarget: this.designatedStrikeTarget ? { ...this.designatedStrikeTarget } : null,
      intelDronesActiveCount: this.intelDrones.length,
      intelDroneMonitorOpen: this.intelDroneMonitorOpen,
      insideForeignPalace,
      nearForeignChair,
      foreignSeatedNation: this.foreignSeatedNation,
      listeningActive: this.listeningActive,
      truceActive: this.truceTimer > 0,
      truceRemainingSec: Math.ceil(this.truceTimer),
      hqIntegrityPct: Math.round(this.hqIntegrity),
      secretSitesRevealed: this.secretSites.filter((s) => s.revealed).length,
      secretSitesTotal: this.secretSites.length,
      secretSitesDestroyed: this.secretSites.filter((s) => s.destroyed).length,
      capturedSitesCount: this.captureSectors.filter((s) => s.captured).length,
      totalCaptureSites: this.captureSectors.length,
      arrestedCount: this.arrestedCount,
      surrenderingEnemiesCount,
      prisonInCellsCount: Math.max(this.prisonInCellsCount, imprisonedCellsActive),
      prisonInTransitCount,
      intelOfficersCount,
      commanderOrder: this.commanderOrder,
      missilesArmedReadyCount:
        this.batteries.extensions.airDefenseBatteries.filter((b) => b.cooldown <= 0.1).length +
        this.batteries.extensions.ballisticTels.filter((t) => t.hasMissileLoaded).length,
      nearPrisonGate:
        this.combatMode === 'ground' && isNearPrisonGate(this.playerPos.x, this.playerPos.z),
      insidePrison: isInsideLuxuryPrison(this.playerPos.x, this.playerPos.z),
      captureSectors: this.captureSectors.map((s) => ({ ...s })),
      nations: this.nations.map((n) => {
        const wallsForNation = this.nationWalls.filter((w) => w.nationId === n.id);
        return {
          ...n,
          presidentWelcoming: this.activePresidentNation === n.id,
          wallsTotal: wallsForNation.length || n.wallsTotal,
          wallsIntact: wallsForNation.length ? wallsForNation.filter((w) => !w.destroyed).length : n.wallsIntact,
        };
      }),
      activePresidentNation: this.activePresidentNation,
      nukeReady: this.nukeCooldown <= 0 && !this.activeNuclearIcbm,
      nukeCooldownPct: Math.min(1, Math.max(0, this.nukeCooldown / NUKE_COOLDOWN_SECONDS)),
      nukeTargetingActive: this.nukeTargetingActive,
      nukeTargetPoint: this.nukeTargetingActive
        ? { x: Math.round(this.nukeTargetPoint.x), z: Math.round(this.nukeTargetPoint.z) }
        : null,
      sleeperReady: this.sleeperCooldown <= 0,
      sleeperCooldownPct: Math.min(1, Math.max(0, this.sleeperCooldown / SLEEPER_CELL_COOLDOWN)),
      supportCooldownPct: {
        joint_strike: Math.min(1, this.supportCooldowns.joint_strike / SUPPORT_OP_COOLDOWNS.joint_strike),
        reinforce_50: Math.min(1, this.supportCooldowns.reinforce_50 / SUPPORT_OP_COOLDOWNS.reinforce_50),
        swarm_drones: Math.min(1, this.supportCooldowns.swarm_drones / SUPPORT_OP_COOLDOWNS.swarm_drones),
        paratroopers: Math.min(1, this.supportCooldowns.paratroopers / SUPPORT_OP_COOLDOWNS.paratroopers),
        ew_jam: Math.min(1, this.supportCooldowns.ew_jam / SUPPORT_OP_COOLDOWNS.ew_jam),
        naval_barrage: Math.min(1, this.supportCooldowns.naval_barrage / SUPPORT_OP_COOLDOWNS.naval_barrage),
        artillery_barrage: Math.min(
          1,
          this.supportCooldowns.artillery_barrage / SUPPORT_OP_COOLDOWNS.artillery_barrage,
        ),
        desert_tunnels: Math.min(
          1,
          this.supportCooldowns.desert_tunnels / SUPPORT_OP_COOLDOWNS.desert_tunnels,
        ),
      },
      embassies: this.embassies.map((e) => ({ ...e })),
      infrastructure: this.infra.map((i) => ({ ...i })),
      airSpeedKts: Math.round(this.jetSpeed * 9.5),
      airAltitudeM: Math.round(this.jetPos.y * 10),
      playerAltitudeM: Math.max(0, Math.round(this.playerFootY)),
      tankHp: Math.round(this.playerTankHp),
      maxTankHp: PLAYER_TANK_CONFIG.maxHp,
      alliedSoldiersAlive,
      enemySoldiersAlive,
      alliedTanksAlive,
      alliedHumveesAlive,
      baseHp: Math.round(this.baseHp),
      maxBaseHp: MAX_BASE_HP,
      credits: this.credits,
      score: this.score,
      bestScore: this.bestScore,
      kills: this.kills,
      activeWeapon: this.activeWeapon,
      activeFirearm: this.activeFirearm,
      firearmMag: { ...this.firearmMag },
      weaponMag: { ...this.weaponMag, rifle: this.firearmMag[this.activeFirearm] },
      branchFilter: this.branchFilter,
      branchUnitCounts,
      inUndergroundTunnel: isInsideUndergroundTunnel(
        this.playerPos.x,
        this.playerPos.z,
        this.playerFootY,
      ),
      nearTunnelDoor:
        this.combatMode === 'ground'
          ? isNearTunnelBlastDoor(this.playerPos.x, this.playerPos.z)
          : null,
      tunnelRoofOpen: this.tunnelRoofOpen,
      presidentPhoneOpen: this.presidentPhoneOpen,
      presidentPhoneNationId: this.presidentPhoneNationId,
      presidentPhoneMessages: this.presidentPhoneMessages,
      presidentPendingTransfer: this.presidentPendingTransfer
        ? { ...this.presidentPendingTransfer }
        : null,
      presidentPhoneLoading: this.presidentPhoneLoading,
      presidentPhoneError: this.presidentPhoneError,
      nearAirportId:
        this.combatMode === 'ground'
          ? (findNearestAirport(this.playerPos.x, this.playerPos.z, 120)?.id ?? null)
          : null,
      activeFlight: this.activeFlight ? { ...this.activeFlight } : null,
      canBoardArrivalMotorcade: (() => {
        if (this.combatMode !== 'ground') return false;
        const ap = findNearestAirport(this.playerPos.x, this.playerPos.z, 120);
        return Boolean((ap && ap.id !== 'iraq') || this.currentArrivalNationId);
      })(),
      arrivalMotorcadeNationId: (() => {
        const ap = findNearestAirport(this.playerPos.x, this.playerPos.z, 120);
        return (ap && ap.id !== 'iraq' ? ap.id : null) ?? this.currentArrivalNationId;
      })(),
      nearCarrierAccess:
        this.combatMode === 'ground' &&
        isNearAircraftCarrierAccess(this.playerPos.x, this.playerPos.z, this.playerFootY),
      onCarrierDeck:
        this.combatMode === 'ground' &&
        isOnAircraftCarrierDeck(this.playerPos.x, this.playerPos.z, this.playerFootY),
      carrierStrikeReady:
        this.combatMode === 'ground' &&
        canDeployCarrierStrikeTeam(this.playerPos.x, this.playerPos.z, this.playerFootY),
      nearAdvisorsTable:
        this.combatMode === 'ground' &&
        isNearAdvisorsTable(this.playerPos.x, this.playerPos.z),
      advisorsBriefingText: this.advisorsBriefingText,
      activeBattalionCounts,
      isZoomed: this.isZoomed,
      binocularStage: this.binocularStage,
      binocularRangeKm: BINOCULAR_STAGES[this.binocularStage]?.rangeKm ?? 0,
      watchingForeignParadeNation: this.watchingForeignParadeNation,
      totalStrategicReserveTroops: this.strategicAlliedManpower,
      specialIntelAliveCount: this.groundUnits.filter(
        (u) => u.faction === 'ally' && u.alive && !u.dying && u.branch === 'intl_intel',
      ).length,
      pocketDronesCount: this.pocketDrones.length,
      airDefenseAxis: this.airDefenseAxis,
      airDefenseDeployedCount: Object.values(this.airDefenseStates).filter(
        (st) => st.deployed && st.stabilizerProgress >= 0.95,
      ).length,
      airDefenseReadyAmmo: Object.values(this.airDefenseStates).reduce(
        (sum, st) => sum + st.ammoLoaded,
        0,
      ),
      airDefenseMaxAmmo: Object.values(this.airDefenseStates).reduce(
        (sum, st) => sum + st.maxAmmo,
        0,
      ),
      squadBriefingOpen: this.squadBriefingOpen,
      squadMissions: { ...this.squadMissions },
      empDisruptionActive: this.empDisruptionTimer > 0,
      upgrades: { ...this.upgrades },
      radarAngle: this.radarAngle,
      lockedTarget: this.lockedTarget ? { ...this.lockedTarget } : null,
      radarBlips,
      muted: this.audio.isMuted(),
      elapsedTime: this.elapsedTime,
      submarine: { ...this.submarine },
      bridges: this.bridges.map((b) => ({ ...b })),
      destroyedBridgesCount: this.bridges.filter((b) => b.destroyed).length,
      destroyedNationUrbanCount: this.destroyedNationUrbanCount,
      intelMapOpen: this.intelMapOpen,
      intelFocusNationId: this.intelFocusNationId,
    });
  }

  public dispose(): void {
    this.destroyed = true;
    this.audio.stopConvoyPoetry();
    cancelAnimationFrame(this.frameId);
    if (this.afterDrawTimerId !== null) {
      clearTimeout(this.afterDrawTimerId);
      this.afterDrawTimerId = null;
    }
    this.unbindListeners();
    this.clearIntelDrones();
    this.droneFeedRT?.dispose();
    this.sketchfabRegistry?.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
