<script setup>
import { ref, onMounted } from "vue";

import "../aframe/clickable.js";
import "../aframe/bloom.js";
import "../aframe/duplicate.js";
import "../aframe/camera-tween.js"
import "../aframe/simple-grab.js"
import "../aframe/obb-collider-load.js"

import TheCameraRig from "./TheCameraRig.vue";

import TheCorridor from "./TheCorridor.vue";
import TheGoalRoom from "./TheGoalRoom.vue";
import TheStartRoom from "./TheStartRoom.vue";
import TheLasers from "./TheLasers.vue";

const allAssetsLoaded = ref(false);
const laserOn = ref(true);
const laserHit = ref(false);
const gameOver = ref(false);

function startAudio() {
  const music = document.getElementById("bg-music");
  if (music && music.components.sound) {
    music.components.sound.playSound();
  }
}

function resetGame() {
  const rig = document.getElementById("camera-rig");
  rig.object3D.position.set(0, 0, 0);

  rig.setAttribute("camera-tween", "enabled", true);
  const tween = rig.components["camera-tween"];
  if (tween) {
    tween.isMoving = false;
    tween.completed = false;
  }

  document.getElementById("fail-music").components.sound.stopSound();
  document.getElementById("bg-music").components.sound.playSound();

  document.getElementById("gameover-text").setAttribute("visible", false);

  gameOver.value = false;
  laserHit.value = false;
  laserOn.value = true;
}

function handleCol(){
  if (gameOver.value) return;
  gameOver.value = true;
  laserHit.value = true;
  laserOn.value = false;
  document.getElementById("camera-rig").setAttribute("camera-tween", "enabled", false);
  document.getElementById("bg-music").components.sound.pauseSound();
  document.getElementById("fail-music").components.sound.playSound();
  document.getElementById("gameover-text").setAttribute("visible", true);

  setTimeout(() => {
    resetGame(); // replace window.location.reload()
  }, 4000)
}

function handleWin() {
  document.getElementById("success-text").setAttribute("visible", true);
 
  setTimeout(() => {
    resetGame(); // replace window.location.reload()
    document.getElementById("success-text").setAttribute("visible", false);
  }, 4000)
}

/* function handleCol(){
  if (gameOver.value) return;
    console.log("collision detected !");
    gameOver.value = true;
    laserHit.value = true;
    laserOn.value = false;
    document.getElementById("camera-rig").setAttribute("camera-tween", "enabled", false);
    document.getElementById("bg-music").components.sound.pauseSound();
    document.getElementById("fail-music").components.sound.playSound();
    document.getElementById("gameover-text").setAttribute("visible", true);

    setTimeout(() => {
      window.location.reload();
    }, 4000)
  }

  function handleWin() {
    document.getElementById("success-text").setAttribute("visible", true);
   
    setTimeout(() => {
      window.location.reload();
    }, 4000)
  } */

  onMounted(() => {
  document.querySelector('a-scene').addEventListener('enter-scene', startAudio);
});

</script>

<template>
  <a-scene 
  background="color: #a3d0ed"
  bloom 
  stats>
    <a-assets @loaded="allAssetsLoaded = true">
      <audio id="playing" :src="`assets/dpatterson_composer-retro-arcade-gamer-acid-26-465385.mp3`"></audio>
      <audio id="fail" :src="`assets/freesound_community-security-alarm-80493.mp3`"></audio>
      <a-asset-item id="trim" src="assets/trimsheet_01.glb"></a-asset-item>
      <a-asset-item id="diamond" src="assets/diamond_001.glb"></a-asset-item>
      <a-asset-item id="startfloor" src="assets/sci-fi_floor_panel.glb"></a-asset-item>
      <img id="metalcell" :src="`assets/metal_grate_rusty_disp_4k.png`"></img>
      <img id="skidfloor" :src="`assets/anti_skid_tiles_diff_4k.jpg`"></img>
    </a-assets>

    <template v-if="allAssetsLoaded">

       <!-- Single unified nav-mesh -->
      <a-entity data-role="nav-mesh">
        <!-- Start room mesh -->
        <a-entity
          geometry="primitive: plane; height: 2.5; width: 2.5"
          rotation="-90 0 0"
          position="0 0 0"
          visible="false"
        ></a-entity>
        
        <!-- Corridor mesh -->
        <a-entity
          geometry="primitive: plane; height: 10; width: 2"
          rotation="-90 0 0"
          position="0 0 -6.25"
          visible="false"
        ></a-entity>
        
        <!-- Goal room mesh -->
        <a-entity
          geometry="primitive: plane; height: 3; width: 3"
          rotation="-90 0 0"
          position="0 0 -12.25"
          visible="false"
        ></a-entity>
      </a-entity>

      <!-- Audio SFX & Music -->
      <a-entity 
        id="bg-music"
        sound="src: #playing; loop: true; volume: 0.2; positional: false"></a-entity>

        <a-entity 
        id="fail-music"
        sound="src: #fail; volume: 0.7;"></a-entity>

      <TheStartRoom />

      <a-entity
        light="type: directional; intensity: 1; color: #fff;"
        position="0 0.5 0"
      ></a-entity>

      <!-- Corridor -->

      <TheCorridor :hit="laserHit" />
    
      <TheLasers :laser-on="laserOn" @laser-hit="handleCol"/>

      <!-- Goal room -->

      <TheGoalRoom @diamond-grabbed="handleWin" />
      
    </template>

    <TheCameraRig />
  </a-scene>
</template>
