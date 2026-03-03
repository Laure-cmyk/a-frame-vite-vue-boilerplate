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

const allAssetsLoaded = ref(false);
const laserHit = ref(false);
const laserOn = ref(true);

function startAudio() {
  const music = document.getElementById("bg-music");
  if (music && music.components.sound) {
    music.components.sound.playSound();
  }
}

function handleCol(){
    console.log("collision detected !");
    laserHit.value = true;
    laserOn.value = false;
    document.getElementById("camera-rig").setAttribute("camera-tween", "enabled", false);
    document.getElementById("bg-music").components.sound.pauseSound();
        /* document.getElementById("gameover-text").setAttribute("visible", true); */

    setTimeout(() => {
      window.location.reload();
    }, 4000)
  }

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
      <audio id="playing" src="assets/dpatterson_composer-retro-arcade-gamer-acid-26-465385.mp3"></audio>
      <a-asset-item id="trim" src="assets/trimsheet_01.glb"></a-asset-item>
      <a-asset-item id="diamond" src="assets/diamond_001.glb"></a-asset-item>
      <a-asset-item id="startfloor" src="assets/sci-fi_floor_panel.glb"></a-asset-item>
      <img id="metalcell" src="`/assets/metal_grate_rusty_disp_4k.png`"></img>
      <img id="skidfloor" src="`/assets/anti_skid_tiles_diff_4k.jpg`"></img>
    </a-assets>

    <template v-if="allAssetsLoaded">

       <!-- Single unified nav-mesh -->
      <a-entity data-role="nav-mesh">
        <!-- Start room floor -->
        <a-entity
          geometry="primitive: plane; height: 2.5; width: 2.5"
          rotation="-90 0 0"
          position="0 0 0"
          visible="false"
        ></a-entity>
        
        <!-- Corridor floor -->
        <a-entity
          geometry="primitive: plane; height: 10; width: 2"
          rotation="-90 0 0"
          position="0 0 -6.25"
          visible="false"
        ></a-entity>
        
        <!-- Goal room floor -->
        <a-entity
          geometry="primitive: plane; height: 3; width: 3"
          rotation="-90 0 0"
          position="0 0 -12.75"
          visible="false"
        ></a-entity>
      </a-entity>

      <!-- Audio SFX & Music -->

      <a-entity 
        id="bg-music"
        sound="src: #playing; loop: true; volume: 0.2; positional: false"></a-entity>

      <TheStartRoom />

      <a-entity
        light="type: directional; intensity: 1; color: #fff;"
        position="0 0.5 0"
      ></a-entity>

      <!-- Corridor -->
      <TheCorridor :hit="laserHit" />

      <!-- For Hard Level, scale down gap between lasers -->
      <!-- Lasers 1st row -->
      <a-cylinder
        position="0 1.2 -1.5"
        rotation="90 90 0"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>
      

      <!-- Lasers 2nd row -->
      <a-cylinder
        position="0 1 -3"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0.3 1 -3"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <!-- Lasers 3rd row -->

      <a-cylinder
        position="0.6 1 -5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0.8 1 -5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0.4 1 -5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="-0.6 1 -5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="-0.8 1 -5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <!-- Laser 4th row -->

      <a-cylinder
        position="0 1 -6.5"
        rotation="0 0 70"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="3"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <!-- Row 5 -->

      <a-cylinder
        position="0.1 1 -6.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0.2 1 -6.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0.3 1 -6.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0 1 -6.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="-0.1 1 -6.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="-0.2 1 -6.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="-0.3 1 -6.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <!-- 6th row -->

      <a-cylinder
        position="0 1 -8"
        rotation="0 0 60"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="3"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0 1 -8"
        rotation="0 0 -60"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="3"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <!-- 7th -->

      <a-cylinder
        position="0 1 -9.5"
        rotation="90 90 0"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0 1.2 -9.5"
        rotation="90 90 0"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0 1.4 -9.5"
        rotation="90 90 0"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0 1.6 -9.5"
        rotation="90 90 0"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0.8 1 -9.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0.4 1 -9.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0.2 1 -9.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="0 1 -9.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <a-cylinder
        position="-0.2 1 -9.5"
        material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
        radius="0.005"
        height="2"
        obb-collider-load
        @obbcollisionstarted="handleCol()"
        :visible="laserOn"
      ></a-cylinder>

      <!-- Goal room -->

      <a-entity
        light="type: point; intensity: 0.2; color: #fff"
        position="0 1.7 -6.5"
      ></a-entity>

      <TheGoalRoom />

      

      <!--   <a-entity data-role="nav-mesh">
        <a-entity
          position="0 -.5 -6.5"
          duplicate="gltf: #hill-glb; entropy: 1; gap: 0; rows: 5; cols: 5;"
          gltf-model="#hill-glb"
          scale="0.35 0.35 0.35"
        ></a-entity>

      <my-hexagon-tessellation
          position="0 -0.1 0"
          radius="4"
          height="0.5"
          color-entropy="0.5"
        ></my-hexagon-tessellation>

        <a-box
          position="7 -0.1 0"
          duplicate="rows: 6; cols: 6; gap: 0.01; entropyHeight: 0.2;"
        ></a-box>
      </a-entity> -->
    </template>

    <TheCameraRig />
  </a-scene>
</template>
