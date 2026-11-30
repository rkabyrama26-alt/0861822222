import * as THREE from 'three';
import { NATION_SPECS } from './nations';
import {
  NATION_BRIDGE_SPECS,
  NUCLEAR_SUBMARINE_HOME,
  getNationAirportSpec,
} from './rules';
import type { NationBridgeSpec, NationId } from './types';

export interface NationBridgeRig {
  spec: NationBridgeSpec;
  group: THREE.Group;
  deckGroup: THREE.Group;
  pylonsGroup: THREE.Group;
  rubbleGroup: THREE.Group;
  deckMat: THREE.MeshStandardMaterial;
  destroyed: boolean;
}

export interface NationUrbanBuildingRuntime {
  id: number;
  nationId: NationId;
  kind: 'skyscraper' | 'residential' | 'factory';
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  yaw: number;
  toneHex: number;
  hp: number;
  maxHp: number;
  stage: 'intact' | 'cracked' | 'ruined';
}

export interface NationUrbanPoolRig {
  buildings: NationUrbanBuildingRuntime[];
  bodyInst: THREE.InstancedMesh;
  crownInst: THREE.InstancedMesh;
  winInst: THREE.InstancedMesh;
  rubbleInst: THREE.InstancedMesh;
  winMat: THREE.MeshStandardMaterial;
  craterInst: THREE.InstancedMesh;
}

export interface NuclearSubmarineRig {
  group: THREE.Group;
  hullGroup: THREE.Group;
  propeller: THREE.Group;
  periscopeGroup: THREE.Group;
  wakeRing: THREE.Mesh;
  sonarRing: THREE.Mesh;
  hatchMeshes: THREE.Mesh[];
  launchOrigins: THREE.Vector3[];
}

export interface WorldSceneryBundle {
  root: THREE.Group;
  bridges: NationBridgeRig[];
  bridgeTrafficInst: THREE.InstancedMesh;
  urbanPool: NationUrbanPoolRig;
  submarine: NuclearSubmarineRig;
  riverMat: THREE.MeshPhysicalMaterial;
  nationHighwayMat: THREE.MeshStandardMaterial;
}

export function buildNuclearSubmarineRig(iraqiFlagTex: THREE.Texture): NuclearSubmarineRig {
  const group = new THREE.Group();
  group.position.set(NUCLEAR_SUBMARINE_HOME.x, 0, NUCLEAR_SUBMARINE_HOME.z);

  const hullGroup = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({
    color: 0x1e2530,
    roughness: 0.42,
    metalness: 0.62,
  });
  const lowerHullMat = new THREE.MeshStandardMaterial({
    color: 0x5f1d1d,
    roughness: 0.55,
    metalness: 0.25,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.35,
    metalness: 0.78,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.28,
    metalness: 0.85,
  });
  const deckStripMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

  // Main pressure hull (54m class ballistic nuclear submarine)
  const mainHull = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.2, 38, 16).rotateX(Math.PI / 2),
    hullMat,
  );
  mainHull.position.y = 0.2;
  mainHull.castShadow = true;
  hullGroup.add(mainHull);

  // Lower hydrodynamic keel strip
  const keelHull = new THREE.Mesh(
    new THREE.CylinderGeometry(2.6, 2.6, 36, 12).rotateX(Math.PI / 2),
    lowerHullMat,
  );
  keelHull.position.y = -0.65;
  hullGroup.add(keelHull);

  // Rounded bow nose cone (-Z forward)
  const bow = new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 12), hullMat);
  bow.scale.set(1, 0.96, 2.55);
  bow.position.set(0, 0.2, -19);
  hullGroup.add(bow);

  // Tapered stern cone (+Z aft)
  const stern = new THREE.Mesh(
    new THREE.ConeGeometry(3.2, 13.5, 16).rotateX(Math.PI / 2),
    hullMat,
  );
  stern.position.set(0, 0.2, 25.5);
  hullGroup.add(stern);

  // Flat spine casing deck + safety marking
  const casingDeck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.15, 34), steelMat);
  casingDeck.position.set(0, 3.05, -0.5);
  hullGroup.add(casingDeck);

  const deckStripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 31), deckStripMat);
  deckStripe.position.set(0, 3.66, -0.5);
  hullGroup.add(deckStripe);

  // Conning Tower / Sail + Fairwater Diving Planes
  const sail = new THREE.Mesh(new THREE.BoxGeometry(2.3, 5.4, 9.6), hullMat);
  sail.position.set(0, 5.7, -8.5);
  sail.castShadow = true;
  hullGroup.add(sail);

  const sailCap = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 9.6, 10).rotateX(Math.PI / 2), steelMat);
  sailCap.scale.set(1, 0.45, 1);
  sailCap.position.set(0, 8.4, -8.5);
  hullGroup.add(sailCap);

  const bridgeWindows = new THREE.Mesh(
    new THREE.BoxGeometry(2.38, 0.42, 2.2),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
  );
  bridgeWindows.position.set(0, 7.65, -11.5);
  hullGroup.add(bridgeWindows);

  for (const sx of [-1, 1]) {
    const sailPlane = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 1.6), steelMat);
    sailPlane.position.set(sx * 2.5, 5.9, -9.2);
    hullGroup.add(sailPlane);

    const sternPlane = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.24, 2.2), steelMat);
    sternPlane.position.set(sx * 2.6, 0.2, 27.2);
    hullGroup.add(sternPlane);
  }
  const rudderTop = new THREE.Mesh(new THREE.BoxGeometry(0.26, 4.2, 2.6), steelMat);
  rudderTop.position.set(0, 2.2, 27.2);
  hullGroup.add(rudderTop);
  const rudderBot = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.4, 2.2), steelMat);
  rudderBot.position.set(0, -1.7, 27.2);
  hullGroup.add(rudderBot);

  // Extendable Periscope + Optical / Radar Mast + Iraqi Naval Flag
  const periscopeGroup = new THREE.Group();
  periscopeGroup.position.set(0, 8.4, -8.5);
  const periMast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 4.2, 8), steelMat);
  periMast.position.set(0, 2.1, -1.4);
  periscopeGroup.add(periMast);
  const periHead = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.36, 0.72), steelMat);
  periHead.position.set(0, 4.15, -1.6);
  periscopeGroup.add(periHead);
  const radarMast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 3.5, 8), steelMat);
  radarMast.position.set(0, 1.75, 0.9);
  periscopeGroup.add(radarMast);
  const flagMast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.2, 6), steelMat);
  flagMast.position.set(0, 1.6, 2.8);
  periscopeGroup.add(flagMast);
  const flagGeo = new THREE.PlaneGeometry(2.8, 1.65);
  flagGeo.translate(1.4, 0, 0);
  const flagMesh = new THREE.Mesh(
    flagGeo,
    new THREE.MeshStandardMaterial({ map: iraqiFlagTex, roughness: 0.45, side: THREE.DoubleSide }),
  );
  flagMesh.position.set(0.05, 2.55, 2.8);
  periscopeGroup.add(flagMesh);
  hullGroup.add(periscopeGroup);

  // 12 Vertical Launch System (VLS) SLBM Missile Silos along dorsal spine
  const hatchMeshes: THREE.Mesh[] = [];
  const launchOrigins: THREE.Vector3[] = [];
  const hatchMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4, metalness: 0.72 });
  for (let i = 0; i < 6; i++) {
    const mz = -1.2 + i * 3.1;
    for (const mx of [-0.88, 0.88]) {
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.7, 0.26, 10), steelMat);
      collar.position.set(mx, 3.72, mz);
      hullGroup.add(collar);
      const hatch = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.12, 10), hatchMat);
      hatch.position.set(mx, 3.84, mz);
      hullGroup.add(hatch);
      hatchMeshes.push(hatch);
      launchOrigins.push(new THREE.Vector3(mx, 4.1, mz));
    }
  }

  // Brass 5-Blade Skewed Propeller
  const propeller = new THREE.Group();
  propeller.position.set(0, 0.2, 32.4);
  const propHub = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.2, 8).rotateX(Math.PI / 2), brassMat);
  propeller.add(propHub);
  for (let b = 0; b < 5; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.1, 0.1), brassMat);
    const a = (b * Math.PI * 2) / 5;
    blade.position.set(Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0);
    blade.rotation.z = a + Math.PI / 2;
    blade.rotation.y = 0.35;
    propeller.add(blade);
  }
  hullGroup.add(propeller);

  group.add(hullGroup);

  // Surface Foam Wake Ring + Tactical Sonar Pulse Ring
  const wakeRing = new THREE.Mesh(
    new THREE.RingGeometry(4.5, 6.2, 28),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.45, side: THREE.DoubleSide }),
  );
  wakeRing.rotation.x = -Math.PI / 2;
  wakeRing.position.y = -0.32;
  group.add(wakeRing);

  const sonarRing = new THREE.Mesh(
    new THREE.RingGeometry(14, 15.2, 36),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.32, side: THREE.DoubleSide }),
  );
  sonarRing.rotation.x = -Math.PI / 2;
  sonarRing.position.y = -0.24;
  group.add(sonarRing);

  return {
    group,
    hullGroup,
    propeller,
    periscopeGroup,
    wakeRing,
    sonarRing,
    hatchMeshes,
    launchOrigins,
  };
}

function buildStrategicBridgeRig(
  spec: NationBridgeSpec,
  concreteMat: THREE.Material,
  asphaltMat: THREE.Material,
  darkSteelMat: THREE.Material,
  cableMat: THREE.Material,
  lampMat: THREE.Material,
): NationBridgeRig {
  const group = new THREE.Group();
  group.position.set(spec.x, 0, spec.z);
  group.rotation.y = spec.yaw;

  const deckMat = (asphaltMat as THREE.MeshStandardMaterial).clone();
  const deckGroup = new THREE.Group();
  const pylonsGroup = new THREE.Group();
  const rubbleGroup = new THREE.Group();
  rubbleGroup.visible = false;

  const deckY = 3.6;
  const deckMesh = new THREE.Mesh(new THREE.BoxGeometry(spec.length, 0.9, spec.width), deckMat);
  deckMesh.position.y = deckY;
  deckMesh.castShadow = true;
  deckMesh.receiveShadow = true;
  deckGroup.add(deckMesh);

  // Road lane dashes & steel guardrails
  const laneLineMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  for (let lx = -spec.length * 0.42; lx <= spec.length * 0.42; lx += 7.5) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 0.35), laneLineMat);
    dash.position.set(lx, deckY + 0.47, 0);
    deckGroup.add(dash);
  }
  for (const sideZ of [-spec.width * 0.48, spec.width * 0.48]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(spec.length, 1.05, 0.45), concreteMat);
    rail.position.set(0, deckY + 0.9, sideZ);
    deckGroup.add(rail);
  }

  // Approach Ramps connecting dry riverbanks smoothly onto the bridge deck
  for (const endSign of [-1, 1]) {
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.8, spec.width), concreteMat);
    ramp.position.set(endSign * (spec.length * 0.5 + 4.8), deckY * 0.48, 0);
    ramp.rotation.z = endSign * 0.29;
    pylonsGroup.add(ramp);
  }

  if (spec.kind === 'suspension') {
    const towerXs = [-spec.length * 0.25, spec.length * 0.25];
    for (const tx of towerXs) {
      for (const tz of [-spec.width * 0.46, spec.width * 0.46]) {
        const pylon = new THREE.Mesh(new THREE.BoxGeometry(1.75, 19.5, 1.75), concreteMat);
        pylon.position.set(tx, 9.75, tz);
        pylon.castShadow = true;
        pylonsGroup.add(pylon);
      }
      const crossBeamTop = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, spec.width * 0.98), concreteMat);
      crossBeamTop.position.set(tx, 18.2, 0);
      pylonsGroup.add(crossBeamTop);
      const crossBeamMid = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, spec.width * 0.96), concreteMat);
      crossBeamMid.position.set(tx, 11.4, 0);
      pylonsGroup.add(crossBeamMid);

      // Stay cables fanning down to bridge deck
      for (const tz of [-spec.width * 0.46, spec.width * 0.46]) {
        for (const stayOff of [-9.5, -5.2, 5.2, 9.5]) {
          const spanLen = Math.hypot(stayOff, 14.2);
          const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, spanLen, 5), cableMat);
          cable.position.set(tx + stayOff * 0.5, 11.1, tz);
          cable.rotation.z = Math.atan2(stayOff, 14.2);
          deckGroup.add(cable);
        }
      }
    }
  } else {
    // Multi-pier concrete arch bridge
    for (const px of [-spec.length * 0.3, 0, spec.length * 0.3]) {
      for (const pz of [-spec.width * 0.36, spec.width * 0.36]) {
        const pier = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, deckY + 1.2, 8), concreteMat);
        pier.position.set(px, (deckY - 1.2) * 0.5, pz);
        pylonsGroup.add(pier);
      }
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(spec.length * 0.18, 0.65, 6, 12, Math.PI),
        concreteMat,
      );
      arch.position.set(px, 0.4, 0);
      pylonsGroup.add(arch);
    }
  }

  // Bridge lamps along deck
  for (const lx of [-spec.length * 0.32, 0, spec.length * 0.32]) {
    for (const lz of [-spec.width * 0.46, spec.width * 0.46]) {
      const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 3.6, 6), darkSteelMat);
      lampPost.position.set(lx, deckY + 2.2, lz);
      deckGroup.add(lampPost);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 6, 6), lampMat);
      bulb.position.set(lx, deckY + 4.1, lz);
      deckGroup.add(bulb);
    }
  }

  // Pre-built submerged collapsed span chunks (instant swap on destruction, zero lag)
  const sunkMat = new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.95, metalness: 0.15 });
  for (let c = 0; c < 5; c++) {
    const chunk = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 1.1, spec.width * 0.72),
      sunkMat,
    );
    chunk.position.set(-spec.length * 0.35 + c * (spec.length * 0.175), -0.45 - (c % 2) * 0.35, (c % 2 === 0 ? 1 : -1) * 0.9);
    chunk.rotation.set(0.22 * (c % 2 === 0 ? 1 : -1), 0.14 * c, 0.28 * (c % 2 === 0 ? -1 : 1));
    rubbleGroup.add(chunk);
  }

  group.add(pylonsGroup);
  group.add(deckGroup);
  group.add(rubbleGroup);

  return {
    spec,
    group,
    deckGroup,
    pylonsGroup,
    rubbleGroup,
    deckMat,
    destroyed: false,
  };
}

export function buildWorldSceneryBundle(params: {
  concreteMat: THREE.Material;
  asphaltMat: THREE.Material;
  darkSteelMat: THREE.Material;
  iraqiFlagTex: THREE.Texture;
  oceanWaveNormal: THREE.Texture;
}): WorldSceneryBundle {
  const { concreteMat, asphaltMat, darkSteelMat, iraqiFlagTex, oceanWaveNormal } = params;
  const root = new THREE.Group();

  // 1. Reflective Rivers & Canals (Tigris in Iraq + Waterways under all Nation Bridges)
  const riverMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b527a,
    roughness: 0.1,
    metalness: 0.68,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
    normalMap: oceanWaveNormal,
    normalScale: new THREE.Vector2(0.55, 0.55),
  });

  // Main Tigris River flowing North-South on Eastern Baghdad flank (x = 78, safely East of HQ & City avenues)
  const tigrisMain = new THREE.Mesh(new THREE.PlaneGeometry(24, 1520), riverMat);
  tigrisMain.rotation.x = -Math.PI / 2;
  tigrisMain.position.set(78, -0.06, 200);
  tigrisMain.receiveShadow = true;
  root.add(tigrisMain);

  // Banks bordering Tigris
  const riverBankMat = new THREE.MeshStandardMaterial({ color: 0x5c7246, roughness: 0.9, metalness: 0.02 });
  for (const bx of [64.5, 91.5]) {
    const bank = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 1520), riverBankMat);
    bank.position.set(bx, 0.02, 200);
    bank.receiveShadow = true;
    root.add(bank);
  }

  // Nation Waterways flowing perpendicularly underneath every strategic Nation Bridge
  const nationHighwayMat = new THREE.MeshStandardMaterial({ color: 0x282d34, roughness: 0.85, metalness: 0.06 });
  for (const bSpec of NATION_BRIDGE_SPECS) {
    if (bSpec.nationId === 'iraq') continue;
    const riverRibbon = new THREE.Mesh(new THREE.PlaneGeometry(185, 22), riverMat);
    riverRibbon.rotation.x = -Math.PI / 2;
    // Bridge yaw=0 spans X -> river flows along Z; Bridge yaw=PI/2 spans Z -> river flows along X
    riverRibbon.rotation.z = bSpec.yaw === 0 ? Math.PI / 2 : 0;
    riverRibbon.position.set(bSpec.x, -0.05, bSpec.z);
    root.add(riverRibbon);
  }

  // 2. Strategic Suspension & Concrete Arch Bridges + Pooled Crossing Convoy Traffic
  const cableMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.35, metalness: 0.72 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const bridges: NationBridgeRig[] = NATION_BRIDGE_SPECS.map((bSpec) => {
    const rig = buildStrategicBridgeRig(bSpec, concreteMat, asphaltMat, darkSteelMat, cableMat, lampMat);
    root.add(rig.group);
    return rig;
  });

  // Pooled vehicles crossing intact bridges (1 instanced draw call for all 34 bridge convoy trucks)
  const bridgeTrafficInst = new THREE.InstancedMesh(
    new THREE.BoxGeometry(3.8, 1.45, 2.0),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45, metalness: 0.3 }),
    bridges.length * 2,
  );
  bridgeTrafficInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  root.add(bridgeTrafficInst);

  // 3. Natural Mountains, Valleys & Riverbank Greenery Groves (InstancedMesh, safely outside roads/compounds)
  const mountainMat = new THREE.MeshStandardMaterial({
    color: 0x8b7b65,
    roughness: 0.94,
    metalness: 0.02,
    flatShading: true,
  });
  const peakTransforms: THREE.Matrix4[] = [];
  const treeTransforms: THREE.Matrix4[] = [];
  const dummy = new THREE.Object3D();

  // Scenic mountain ranges flanking outer borders of each foreign nation + western horizon
  NATION_SPECS.forEach((nSpec, ni) => {
    const [px, , pz] = nSpec.palacePos;
    const isSuper = nSpec.tier === 'superpower';
    const baseHue = ni % 3 === 0 ? 1.15 : 0.95;
    for (let k = 0; k < 5; k++) {
      const side = k % 2 === 0 ? -1 : 1;
      const mx = px + side * (165 + k * 14);
      const mz = pz - 125 + k * 34;
      const sXZ = (isSuper ? 26 : 19) + (k % 3) * 6;
      const sY = (isSuper ? 38 : 26) + ((k + ni) % 3) * 9 * baseHue;
      dummy.position.set(mx, sY * 0.42, mz);
      dummy.rotation.set(0, (ni * 0.7 + k * 1.1) % Math.PI, 0);
      dummy.scale.set(sXZ, sY, sXZ * 0.85);
      dummy.updateMatrix();
      peakTransforms.push(dummy.matrix.clone());
    }

    // Lush riverside & park greenery groves beside each nation
    for (let t = 0; t < 8; t++) {
      const gx = px + (t < 4 ? -125 : 125) + ((t % 2) * 10 - 5);
      const gz = pz - 36 + (t % 4) * 24;
      dummy.position.set(gx, 3.6, gz);
      dummy.rotation.set(0, t * 0.9, 0);
      dummy.scale.set(1.25 + (t % 3) * 0.25, 1.15 + (t % 2) * 0.45, 1.25 + (t % 3) * 0.25);
      dummy.updateMatrix();
      treeTransforms.push(dummy.matrix.clone());
    }
  });

  // Green riverside parks along Tigris banks in Iraq (safely east of road & west of river)
  for (let z = -340; z <= 360; z += 44) {
    if (Math.abs(z + 210) < 30 || Math.abs(z - 128) < 30) continue; // Keep bridge ends clear
    for (const tx of [60, 96]) {
      dummy.position.set(tx, 3.3, z);
      dummy.rotation.set(0, z * 0.13, 0);
      dummy.scale.set(1.2, 1.25, 1.2);
      dummy.updateMatrix();
      treeTransforms.push(dummy.matrix.clone());
    }
  }

  const mountainInst = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 6), mountainMat, peakTransforms.length);
  peakTransforms.forEach((m, idx) => mountainInst.setMatrixAt(idx, m));
  mountainInst.instanceMatrix.needsUpdate = true;
  mountainInst.computeBoundingSphere();
  root.add(mountainInst);

  const foliageInst = new THREE.InstancedMesh(
    new THREE.DodecahedronGeometry(2.8, 0),
    new THREE.MeshStandardMaterial({ color: 0x2f6a31, roughness: 0.86, metalness: 0.03 }),
    treeTransforms.length,
  );
  treeTransforms.forEach((m, idx) => foliageInst.setMatrixAt(idx, m));
  foliageInst.instanceMatrix.needsUpdate = true;
  foliageInst.computeBoundingSphere();
  root.add(foliageInst);

  // 4. Modern Urbanism (Skyscrapers, Residential Complexes, Factories, Highway Loops, Night Lights & Pooled Rubble)
  const urbanBuildings: NationUrbanBuildingRuntime[] = [];
  let bId = 0;

  for (const nSpec of NATION_SPECS) {
    const [px, , pz] = nSpec.palacePos;
    const apSpec = getNationAirportSpec(nSpec);
    const heightScale = nSpec.towerHeightScale;

    // Paved outer highway loop linking nation capital, airport, and strategic bridge corridor
    const hwy1 = new THREE.Mesh(new THREE.PlaneGeometry(250, 12), nationHighwayMat);
    hwy1.rotation.x = -Math.PI / 2;
    hwy1.position.set(px, 0.032, pz + 114);
    root.add(hwy1);

    const hwyAp = new THREE.Mesh(new THREE.PlaneGeometry(12, Math.abs(apSpec.terminalPos[2] - pz) + 40), nationHighwayMat);
    hwyAp.rotation.x = -Math.PI / 2;
    hwyAp.position.set(px - 120, 0.031, (pz + apSpec.terminalPos[2]) * 0.5);
    root.add(hwyAp);

    // 6 Destructible Modern Structures per Nation (placed cleanly outside compound walls & airports)
    const slots: Array<{
      kind: 'skyscraper' | 'residential' | 'factory';
      dx: number;
      dz: number;
      w: number;
      d: number;
      baseH: number;
      tone: number;
    }> = [
      { kind: 'skyscraper', dx: -116, dz: -52, w: 16, d: 16, baseH: 38 * heightScale, tone: 0x94a3b8 },
      { kind: 'skyscraper', dx: 116, dz: -52, w: 15, d: 15, baseH: 34 * heightScale, tone: nSpec.secondaryHex },
      { kind: 'residential', dx: -116, dz: 34, w: 19, d: 14, baseH: 18 * Math.max(0.9, heightScale * 0.75), tone: 0xcbd5e1 },
      { kind: 'residential', dx: 116, dz: 34, w: 19, d: 14, baseH: 17 * Math.max(0.9, heightScale * 0.75), tone: 0xd6d3d1 },
      { kind: 'factory', dx: -118, dz: 86, w: 24, d: 15, baseH: 10.5, tone: 0x64748b },
      { kind: 'factory', dx: 118, dz: 86, w: 22, d: 14, baseH: 9.5, tone: 0x78716c },
    ];

    for (const s of slots) {
      const maxHp = s.kind === 'skyscraper' ? 280 : s.kind === 'residential' ? 210 : 190;
      urbanBuildings.push({
        id: bId++,
        nationId: nSpec.id,
        kind: s.kind,
        x: px + s.dx,
        z: pz + s.dz,
        w: s.w,
        d: s.d,
        h: s.baseH,
        yaw: 0,
        toneHex: s.tone,
        hp: maxHp,
        maxHp,
        stage: 'intact',
      });
    }
  }

  const totalUrban = urbanBuildings.length;
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.52, metalness: 0.34 });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.65 });
  const winMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    emissive: 0xfef08a,
    emissiveIntensity: 0.0,
    roughness: 0.25,
    metalness: 0.75,
  });
  const rubbleMat = new THREE.MeshStandardMaterial({ color: 0x262422, roughness: 0.96, metalness: 0.08 });
  const craterMat = new THREE.MeshBasicMaterial({ color: 0x0f0e0d, transparent: true, opacity: 0.82 });

  const bodyInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), bodyMat, totalUrban);
  const crownInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), crownMat, totalUrban);
  const winInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), winMat, totalUrban);
  const rubbleInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), rubbleMat, totalUrban);
  const craterInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.16, 12), craterMat, totalUrban);

  const colorTmp = new THREE.Color();
  urbanBuildings.forEach((b, idx) => {
    dummy.position.set(b.x, b.h * 0.5, b.z);
    dummy.rotation.set(0, b.yaw, 0);
    dummy.scale.set(b.w, b.h, b.d);
    dummy.updateMatrix();
    bodyInst.setMatrixAt(idx, dummy.matrix);
    bodyInst.setColorAt(idx, colorTmp.setHex(b.toneHex));

    // Crown / Rooftop spire or factory smoke-stack hood
    const crownH = b.kind === 'skyscraper' ? b.h * 0.22 : b.kind === 'factory' ? 4.5 : 1.6;
    dummy.position.set(b.x, b.h + crownH * 0.5, b.z);
    dummy.scale.set(b.kind === 'factory' ? b.w * 0.22 : b.w * 0.65, crownH, b.kind === 'factory' ? b.d * 0.22 : b.d * 0.65);
    dummy.updateMatrix();
    crownInst.setMatrixAt(idx, dummy.matrix);

    // Night illumination window facade band
    dummy.position.set(b.x, b.h * 0.54, b.z);
    dummy.scale.set(b.w * 1.015, b.h * 0.72, b.d * 0.88);
    dummy.updateMatrix();
    winInst.setMatrixAt(idx, dummy.matrix);
    winInst.setColorAt(idx, colorTmp.setHex(0xffffff));

    // Pooled rubble & crater hidden below ground until destroyed (zero-lag swap!)
    dummy.position.set(b.x, -4, b.z);
    dummy.scale.set(0.01, 0.01, 0.01);
    dummy.updateMatrix();
    rubbleInst.setMatrixAt(idx, dummy.matrix);
    craterInst.setMatrixAt(idx, dummy.matrix);
  });

  for (const inst of [bodyInst, crownInst, winInst, rubbleInst, craterInst]) {
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.computeBoundingSphere();
    root.add(inst);
  }

  // 5. Nuclear Submarine Rig in Eastern Ocean
  const submarine = buildNuclearSubmarineRig(iraqiFlagTex);
  root.add(submarine.group);

  return {
    root,
    bridges,
    bridgeTrafficInst,
    urbanPool: {
      buildings: urbanBuildings,
      bodyInst,
      crownInst,
      winInst,
      rubbleInst,
      winMat,
      craterInst,
    },
    submarine,
    riverMat,
    nationHighwayMat,
  };
}
