<script setup>
  import { ref } from 'vue';
  import '../aframe/clickable.js';

  import TheCameraRig from './TheCameraRig.vue';

  import '../aframe/my-hexagon-tessellation.js';
  import '../aframe/bloom.js';
  import '../aframe/duplicate.js';

  const allAssetsLoaded = ref(false);
</script>

<template>
  <a-scene
  background="color: #a3d0ed"
  bloom
  >

    <a-assets @loaded="allAssetsLoaded = true">
      <img id="sky-texture" :src="`assets/citrus_orchard_road_puresky.jpg`">
      <a-asset-item id="hill-glb" src="assets/mini_hill_1.glb"></a-asset-item>
      <a-asset-item id="trim" src="assets/trimsheet_01.glb"></a-asset-item>
      <a-asset-item id="door" src="assets/sci-fi_door_prob.glb"></a-asset-item>
    </a-assets>

    <template v-if="allAssetsLoaded">
      <!-- <a-entity
      geometry="primitive: plane"
      rotation="0 -90 0"
      position="-1 0 0"
      material="color: grey; metalness: 1; roughness: 0.2; fog: none; metalnessMap: fibers"
      id="wall"
      height="2"
      width="0.5"
      ></a-entity> -->
      <!-- <a-box
      duplicate="rows: 3; cols: 1; gap: 3"
      position="0 0 -10"></a-box> -->
     
      <a-entity 
      light="type: point; intensity: 2; color: #41096D" 
      position="0 1.8 4"></a-entity>

      <a-entity 
      light="type: point; intensity: 2; color: #41096D" 
      position="0 1.8 0"></a-entity>

      <a-entity 
      light="type: point; intensity: 2; color: #41096D;" 
      position="0 1.8 -4"></a-entity>

      <a-entity light="type: directional; intensity: 1; color: #fff;" position="0 0.5 0"></a-entity>
     
    <a-entity data-role="nav-mesh">
      <a-entity
      geometry="primitive: plane; height: 10; width: 2"
      rotation="-90 0 0"
      position="0 0 0"
      material="color: grey; metalness: 1;"
      id="floor"
      ></a-entity></a-entity>

      <a-entity
      geometry="primitive: plane; height: 10; width: 2"
      rotation="90 0 0"
      position="0 2 0"
      material="color: grey;"
      id="floor"
      ></a-entity>

      <a-entity
      geometry="primitive: plane; height: 2; width: 10;"
      rotation="0 90 0"
      position="-1 1 0"
      material="color: grey;"
      id="wall"
      ></a-entity>

      <a-entity
      geometry="primitive: plane; height: 2; width: 10;"
      rotation="0 -90 0"
      position="1 1 0"
      material="color: grey;"
      id="wall2"
      ></a-entity>

      <a-entity
      duplicate="gltf: #trim; gap: 190; rows: 1; cols: 18;"
      gltf-model="#trim"
      position="0.997 1.7177 0"
      rotation="0 90 0"
      scale="0.003 0.003 0.003"></a-entity>

      <a-entity
      gltf-model="#door"
      position="0 1 0"
      scale="0.8 0.8 0.8"
    
      </a-entity>

      <a-cylinder
      position="0 1 -2"
      material="color: #970C23; emissive: #DB1233; strenght: 0.4; emissiveIntensity: 7.34; radius: 0.1"
      radius="0.005"
      height="2"
      id="laser"></a-cylinder>
      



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