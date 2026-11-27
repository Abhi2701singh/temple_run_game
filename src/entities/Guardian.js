/**
 * Guardian: Ancient Obsidian-Lava Beast that pursues the player.
 * Prowls closely behind the player, lunges and roars on stumbles or close calls!
 */

import * as THREE from 'three';
import { SoundSynth } from '../audio/SoundSynth.js';

export class Guardian {
  constructor() {
    this.group = new THREE.Group();
    this.buildMesh();

    // Distance behind player (Camera is at playerZ + 5.6)
    // 3.4m places the beast perfectly in the lower/mid 3rd-person camera frame!
    this.defaultDistance = 3.6;
    this.currentDistance = 3.6;
    this.targetDistance = 3.6;

    // Prowling side-to-side flank
    this.sideOffset = -0.9;
    this.targetSideOffset = -0.9;
    this.prowlTimer = 0;

    this.isEnraged = false;
    this.enrageTimer = 0;
  }

  buildMesh() {
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.85,
      metalness: 0.35
    });

    const lavaMat = new THREE.MeshStandardMaterial({
      color: 0xff3b30,
      emissive: 0xff1e00,
      emissiveIntensity: 2.0,
      roughness: 0.2
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.85,
      roughness: 0.25
    });

    const darkGoldMat = new THREE.MeshStandardMaterial({
      color: 0x78350f,
      metalness: 0.9,
      roughness: 0.3
    });

    // 1. Massive Torso & Shoulders
    const torso = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.7, 1.8), stoneMat);
    torso.position.set(0, 1.8, 0);
    torso.castShadow = true;
    this.group.add(torso);

    // Glowing Lava Ribs / Chest Core (facing -Z towards player)
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.5), lavaMat);
    core.position.set(0, 1.8, -0.95);
    this.group.add(core);

    // Spine spikes along back (+Z)
    for (let i = 0; i < 4; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.6, 4), goldMat);
      spike.position.set(0, 2.4 - i * 0.35, 0.95);
      spike.rotation.x = 0.5;
      this.group.add(spike);
    }

    // 2. Head & Jaws (Facing -Z towards player)
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 2.5, -0.4);

    const skull = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.1, 1.3), stoneMat);
    skull.position.set(0, 0, 0);
    this.headGroup.add(skull);

    // Glowing Eyes (Facing -Z)
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.15), lavaMat);
    eyeL.position.set(-0.38, 0.15, -0.68);
    const eyeR = eyeL.clone();
    eyeR.position.set(0.38, 0.15, -0.68);
    this.headGroup.add(eyeL, eyeR);

    // Snout / Upper Jaw
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.45, 0.7), stoneMat);
    snout.position.set(0, -0.15, -0.85);
    this.headGroup.add(snout);

    // Sharp Upper Fangs
    for (let f = -1; f <= 1; f += 2) {
      const fang = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 4), goldMat);
      fang.position.set(f * 0.3, -0.38, -1.05);
      fang.rotation.x = Math.PI;
      this.headGroup.add(fang);
    }

    // Articulated Lower Jaw (Snaps when roaring)
    this.lowerJaw = new THREE.Group();
    const jawMesh = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.3, 0.7), stoneMat);
    jawMesh.position.set(0, -0.15, -0.35);
    this.lowerJaw.add(jawMesh);

    // Lower Fangs
    for (let f = -1; f <= 1; f += 2) {
      const lFang = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.26, 4), goldMat);
      lFang.position.set(f * 0.26, 0.05, -0.65);
      this.lowerJaw.add(lFang);
    }
    this.lowerJaw.position.set(0, -0.4, -0.4);
    this.headGroup.add(this.lowerJaw);

    // Demon Horns
    for (let h = -1; h <= 1; h += 2) {
      const hornBase = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.9, 5), darkGoldMat);
      hornBase.position.set(h * 0.65, 0.6, 0.1);
      hornBase.rotation.z = -h * 0.45;
      hornBase.rotation.x = -0.3;
      this.headGroup.add(hornBase);
    }

    this.group.add(this.headGroup);

    // 3. Heavy Limbs
    // Left Arm & Claws
    this.leftArm = new THREE.Group();
    const armGeo = new THREE.BoxGeometry(0.65, 1.7, 0.65);
    const armMeshL = new THREE.Mesh(armGeo, stoneMat);
    armMeshL.position.set(0, -0.85, 0);
    this.leftArm.add(armMeshL);

    // Glowing wrist rune
    const wristL = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.2, 0.72), lavaMat);
    wristL.position.set(0, -1.4, 0);
    this.leftArm.add(wristL);

    this.leftArm.position.set(-1.45, 2.1, 0.1);
    this.group.add(this.leftArm);

    // Right Arm & Claws
    this.rightArm = new THREE.Group();
    const armMeshR = new THREE.Mesh(armGeo, stoneMat);
    armMeshR.position.set(0, -0.85, 0);
    this.rightArm.add(armMeshR);

    const wristR = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.2, 0.72), lavaMat);
    wristR.position.set(0, -1.4, 0);
    this.rightArm.add(wristR);

    this.rightArm.position.set(1.45, 2.1, 0.1);
    this.group.add(this.rightArm);

    // Left Leg
    this.leftLeg = new THREE.Group();
    const legGeo = new THREE.BoxGeometry(0.7, 1.4, 0.7);
    const legMeshL = new THREE.Mesh(legGeo, stoneMat);
    legMeshL.position.set(0, -0.7, 0);
    this.leftLeg.add(legMeshL);
    this.leftLeg.position.set(-0.65, 1.1, 0.4);
    this.group.add(this.leftLeg);

    // Right Leg
    this.rightLeg = new THREE.Group();
    const legMeshR = new THREE.Mesh(legGeo, stoneMat);
    legMeshR.position.set(0, -0.7, 0);
    this.rightLeg.add(legMeshR);
    this.rightLeg.position.set(0.65, 1.1, 0.4);
    this.group.add(this.rightLeg);
  }

  setStumble() {
    this.isEnraged = true;
    this.enrageTimer = 2.8;
    this.targetDistance = 2.1; // Lunges directly behind player's heels!
    this.targetSideOffset = 0.0; // Right down center track!
    SoundSynth.playGuardianRoar();
  }

  reset() {
    this.currentDistance = this.defaultDistance;
    this.targetDistance = this.defaultDistance;
    this.sideOffset = -0.9;
    this.targetSideOffset = -0.9;
    this.isEnraged = false;
    this.enrageTimer = 0;
    this.prowlTimer = 0;
    this.lowerJaw.rotation.x = 0;
  }

  update(delta, time, playerPos, speed) {
    if (!playerPos) return;

    // Handle Enraged / Roaring timer
    if (this.isEnraged) {
      this.enrageTimer -= delta;
      // Snapping jaws animation
      this.lowerJaw.rotation.x = Math.sin(time * 18) * 0.4 + 0.3;

      if (this.enrageTimer <= 0) {
        this.isEnraged = false;
        this.targetDistance = this.defaultDistance;
        this.lowerJaw.rotation.x = 0;
      }
    } else {
      // Natural hunting prowl: slowly sweeps behind player slightly left & right
      this.prowlTimer += delta * 1.2;
      this.targetSideOffset = Math.sin(this.prowlTimer) * 1.1;
      this.targetDistance = this.defaultDistance + Math.sin(this.prowlTimer * 0.7) * 0.3;
      this.lowerJaw.rotation.x = 0;
    }

    // Smooth interpolation towards target position
    const lerpSpeed = this.isEnraged ? 8.0 : 3.5;
    this.currentDistance += (this.targetDistance - this.currentDistance) * delta * lerpSpeed;
    this.sideOffset += (this.targetSideOffset - this.sideOffset) * delta * 4.0;

    // Follow player smoothly
    const targetX = playerPos.x * 0.85 + this.sideOffset;
    this.group.position.x += (targetX - this.group.position.x) * delta * 8;
    this.group.position.y = playerPos.y;
    this.group.position.z = playerPos.z + this.currentDistance;

    // Heavy stomping run animation
    const runCycle = time * (speed * 0.85);
    const armSwing = Math.sin(runCycle) * 0.95;
    const legSwing = Math.sin(runCycle) * 1.0;

    this.leftArm.rotation.x = armSwing;
    this.rightArm.rotation.x = -armSwing;
    this.leftLeg.rotation.x = -legSwing;
    this.rightLeg.rotation.x = legSwing;

    // Heavy body pounding bob & slight aggressive tilt
    this.group.position.y += Math.abs(Math.sin(runCycle * 2)) * 0.22;
    this.headGroup.rotation.x = -0.15 + (this.isEnraged ? 0.25 : 0);
  }
}
