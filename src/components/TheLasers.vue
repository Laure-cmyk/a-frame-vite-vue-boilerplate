<script setup>
const props = defineProps({
  laserOn: { type: Boolean, default: true },
});

const emit = defineEmits(["laser-hit"]);

function handleCol() {
  emit("laser-hit");
}
</script>

<template>
  <!-- Change difficulty by uping or lowering the gap inbetween lasers or the speed in TheCameraRig camera-tween attribute -->
  <!-- 1st row -->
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

  <!-- 2nd row -->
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

  <!-- 3rd row -->
  <a-cylinder
    position="0.7 1 -5"
    material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
    radius="0.005"
    height="2"
    obb-collider-load
    @obbcollisionstarted="handleCol()"
    :visible="laserOn"
  ></a-cylinder>

  <a-cylinder
    position="0.9 1 -5"
    material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
    radius="0.005"
    height="2"
    obb-collider-load
    @obbcollisionstarted="handleCol()"
    :visible="laserOn"
  ></a-cylinder>

  <a-cylinder
    position="0.5 1 -5"
    material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
    radius="0.005"
    height="2"
    obb-collider-load
    @obbcollisionstarted="handleCol()"
    :visible="laserOn"
  ></a-cylinder>

  <a-cylinder
    position="-0.7 1 -5"
    material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
    radius="0.005"
    height="2"
    obb-collider-load
    @obbcollisionstarted="handleCol()"
    :visible="laserOn"
  ></a-cylinder>

  <a-cylinder
    position="-0.9 1 -5"
    material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
    radius="0.005"
    height="2"
    obb-collider-load
    @obbcollisionstarted="handleCol()"
    :visible="laserOn"
  ></a-cylinder>

  <!-- 5th row -->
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
    position="0 1.3 -8"
    rotation="0 0 60"
    material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
    radius="0.005"
    height="3"
    obb-collider-load
    @obbcollisionstarted="handleCol()"
    :visible="laserOn"
  ></a-cylinder>

  <a-cylinder
    position="0 1.3 -8"
    rotation="0 0 -60"
    material="color: #970C23; emissive: #DB1233; emissiveIntensity: 7.34;"
    radius="0.005"
    height="3"
    obb-collider-load
    @obbcollisionstarted="handleCol()"
    :visible="laserOn"
  ></a-cylinder>

  <!-- 7th row -->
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
    position="0.6 1 -9.5"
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
</template>
