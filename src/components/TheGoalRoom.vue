<script setup></script>

<template>
  <a-entity
    geometry="primitive: plane; height: 3; width: 3"
    rotation="-90 0 0"
    position="0 0 -12.75"
    material="color: #454545; metalness: 1;"
    id="floor"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 3; width: 3"
    rotation="90 0 0"
    position="0 2 -12.75"
    material="src: #metalcell; repeat: 20 2; side: double"
    id="celling"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 3;"
    rotation="0 90 0"
    position="-1.5 1 -12.75"
    material="color: #454545;"
    id="wall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 3;"
    rotation="0 -90 0"
    position="1.5 1 -12.75"
    material="color: #454545;"
    id="wall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 3;"
    rotation="0 0 0"
    position="0 1 -14.25"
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

  <a-box
    height="1"
    width="0.5"
    depth="0.5"
    position="0 0.5 -13"
    material="color: #969898; emissive: #625f63; emissiveIntensity: 0; metalness: 1; roughness: 0.3"
  ></a-box>

  <a-entity
    simple-grab
    clickable
    gltf-model="#diamond"
    position="0 1.2 -13"
    scale="0.2 0.2 0.2"
    material="emissiveIntensity: 3.34;"
  ></a-entity>

  <a-entity
    light="type: point; intensity: 0.5; color: #e38d46"
    position="0 1.2 -13"
  ></a-entity>
</template>
