<script setup></script>

<template>
  <a-entity
    light="type: point; intensity: 1; color: red"
    position="0 1.9 0"
  ></a-entity>

  <!--   <a-entity
        gltf-model="#startfloor"
        position="0 0 0"
        rotation="0 -90 0"
        scale="0.0126 0.0126 0.0126"
        material="emissiveIntensity: 0"
      ></a-entity> -->

  <a-entity
    geometry="primitive: plane; height: 2.5; width: 2.5"
    rotation="-90 0 0"
    position="0 0 0"
    material="color: #454545; metalness: 1;"
    id="floor"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2.5; width: 2.5"
    rotation="90 0 0"
    position="0 2 0"
    material="src: #metalcell; repeat: 20 2; side: double"
    id="celling"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 2.5;"
    rotation="0 90 0"
    position="-1.25 1 0"
    material="color: #454545;"
    id="wall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 2.5;"
    rotation="0 -90 0"
    position="1.25 1 0"
    material="color: #454545;"
    id="wall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 2.5;"
    rotation="0 0 0"
    position="0 1 1.25"
    material="color: #454545; side: double"
    id="wall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 0.26;"
    rotation="0 0 0"
    position="-1.13 1 -1.25"
    material="color: #454545; side: double"
    id="halfwall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 0.26;"
    rotation="0 0 0"
    position="1.13 1 -1.25"
    material="color: #454545; side: double"
    id="halfwall"
  ></a-entity>
</template>
