<script setup>
import { ref, watch, computed } from "vue";

const props = defineProps({
  hit: { type: Boolean, default: false },
});

const lightColor = computed(() => (props.hit ? "#FF0000" : "#41096D"));
const lightVisible = ref(true);

let blinkInterval = null;

watch(
  () => props.hit,
  (newVal) => {
    if (newVal) {
      blinkInterval = setInterval(() => {
        lightVisible.value = !lightVisible.value;
      }, 300);
    } else {
      clearInterval(blinkInterval);
      lightVisible.value = true;
    }
  },
);
</script>

<template>
  <!-- Lights -->
  <a-entity
    :light="`type: point; intensity: 2; color: ${lightColor}`"
    :visible="lightVisible"
    position="0 1.8 -2"
  ></a-entity>

  <a-entity
    :light="`type: point; intensity: 2; color: ${lightColor}`"
    :visible="lightVisible"
    position="0 1.8 -4"
  ></a-entity>

  <a-entity
    :light="`type: point; intensity: 2; color: ${lightColor}`"
    :visible="lightVisible"
    position="0 1.8 -6"
  ></a-entity>
  
  <a-entity
    :light="`type: point; intensity: 2; color: ${lightColor}`"
    :visible="lightVisible"
    position="0 1.8 -8"
  ></a-entity>

  <!-- Floor & walls -->
  <a-entity
    geometry="primitive: plane; height: 10; width: 2"
    rotation="-90 0 0"
    position="0 0 -6.25"
    material="color: #212121; metalness: 1;"
    id="floor"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 10; width: 2"
    rotation="90 0 0"
    position="0 2 -6.25"
    material="src: #metalcell; repeat: 20 2; side: double"
    id="floor"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 10;"
    rotation="0 90 0"
    position="-1 1 -6.25"
    material="color: grey;"
    id="wall"
  ></a-entity>

  <a-entity
    geometry="primitive: plane; height: 2; width: 10;"
    rotation="0 -90 0"
    position="1 1 -6.25"
    material="color: grey;"
    id="wall2"
  ></a-entity>

  <!-- Assets -->

  <a-triangle
    position="0 0.1 -1.5"
    rotation="-90 0 0"
    scale="0.5 0.3 0.3"
    height="1"
    material="color: #b85906; emissive: #ed5215; emissiveIntensity: 4.34;"
    animation="property: position; to: 0 0.1 -10; dur: 3600; easing: easeInOutSine; loop: true"
  >
  </a-triangle>

  <a-entity
    duplicate="gltf: #trim; gap: 195; rows: 1; cols: 34;"
    gltf-model="#trim"
    position="0.997 1.7177 -6.25"
    rotation="0 90 0"
    scale="0.0015 0.003 0.003"
  ></a-entity>

  <a-entity
    duplicate="gltf: #trim; gap: 195; rows: 1; cols: 34;"
    gltf-model="#trim"
    position="-0.997 1.7177 -6.25"
    rotation="0 -90 0"
    scale="0.0015 0.003 0.003"
  ></a-entity>
</template>
