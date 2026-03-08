<script setup>

const emit = defineEmits(['diamondGrabbed']);

function handleDiamondGrab (){
  emit('diamondGrabbed');
}</script>

<template>
  <!-- Light -->
   <a-entity
        light="type: point; intensity: 0.2; color: #fff"
        position="0 1.7 -6.5"
      ></a-entity>

  <!-- Floor & walls -->
  <a-entity
    geometry="primitive: plane; height: 2; width: 2.5"
    rotation="-90 0 0"
    position="0 0 -12.25"
    material="color: #454545; metalness: 1;"
    id="floor"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 2.5"
    rotation="90 0 0"
    position="0 2 -12.25"
    material="src: #metalcell; repeat: 20 2; side: double"
    id="celling"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 2;"
    rotation="0 90 0"
    position="-1.25 1 -12.25"
    material="color: #454545;"
    id="wall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 2;"
    rotation="0 -90 0"
    position="1.25 1 -12.25"
    material="color: #454545;"
    id="wall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 3;"
    rotation="0 0 0"
    position="0 1 -13.25"
    material="color: #454545;"
    id="wall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 0.6;"
    rotation="0 0 0"
    position="-1.3 1 -11.25"
    material="color: #454545; side: double"
    id="halfwall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 0.6;"
    rotation="0 0 0"
    position="1.3 1 -11.25"
    material="color: #454545; side: double"
    id="halfwall"
  ></a-entity>

  <!-- Assets -->
   
  <a-box
    id="pedestal"
    height="1"
    width="0.5"
    depth="0.5"
    position="0 0.5 -12.25"
    material="color: #969898; emissive: #625f63; emissiveIntensity: 0; metalness: 1; roughness: 0.3"
  ></a-box>

  <a-entity
    id="diamond"
    simple-grab
    clickable
    gltf-model="#diamond"
    position="0 1.2 -12.25"
    scale="0.2 0.2 0.2"
    material="emissiveIntensity: 3.34;"
    @grab="handleDiamondGrab()"
  ></a-entity>

  <a-entity
    light="type: point; intensity: 0.5; color: #e38d46"
    position="0 1.2 -13"
  ></a-entity>
</template>
