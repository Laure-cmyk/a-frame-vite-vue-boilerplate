<script setup>
import "../aframe/disable-in-vr.js";
import "../aframe/hide-in-vr.js";
import "../aframe/simple-navmesh-constraint.js";
import "../aframe/blink-controls.js";
import "../aframe/physx-grab.js";
import "../aframe/camera-tween.js";
</script>

<template>
  <a-entity
    id="camera-rig"
    movement-controls="camera: #head;"
    disable-in-vr="component: movement-controls;"
    camera-tween="speed: 0.4; triggerZ: -1.5"
  >
    <a-entity
      id="head"
      look-controls="pointerLockEnabled: true"
      simple-navmesh-constraint="navmesh: [data-role='nav-mesh']; height: 1.6;"
      disable-in-vr="component: simple-navmesh-constraint;"
      camera
      position="0 1.6 0"
    >
      <a-entity
        id="gameover-text"
        visible="false"
        position="0.25 0 -1"
        text="value: Mission failed...; width: 1.5; wrapCount: 20;"
      ></a-entity>
      <a-entity
        id="success-text"
        visible="false"
        position="0.25 0 -1"
        text="value: Mission success!; width: 1.5; wrapCount: 20;"
      ></a-entity>
      <a-box
        obb-collider
        position="0 -0.8 0"
        height="1.6"
        width="0.2"
        depth="0.2"
      >
        <!-- this.height -->
      </a-box>

      <a-entity
        geometry="primitive: ring; radius-inner: 0.0009; radius-outer: 0.0012"
        material="shader: flat; color: gold;"
        cursor
        raycaster="far: 4; objects: [clickable]; showLine: false;"
        position="0 0 -0.1"
        disable-in-vr="component: raycaster; disableInAR: false;"
        hide-in-vr="hideInAR: false"
      ></a-entity>
      <a-entity
        id="dummy-hand-right"
        position="0.3 -0.4 -0.5"
        obb-collider
      ></a-entity>
      <a-entity
        id="dummy-hand-left"
        position="-0.3 -0.4 -0.5"
        obb-collider
      ></a-entity>
    </a-entity>

    <a-entity
      id="hand-left"
      hand-controls="hand: left"
      blink-controls="
          cameraRig: #camera-rig;
          teleportOrigin: #head;
          collisionEntities: [data-role='nav-mesh'];
          snapTurn: false;
        "
      position="0 1.5 0"
    >
      <a-sphere
        id="hand-left-collider"
        radius="0.02"
        visible="false"
      ></a-sphere>
    </a-entity>

    <a-entity
      id="hand-right"
      hand-controls="hand: right"
      laser-controls="hand: right"
      raycaster="far: 4; objects: [clickable]; showLine: true;"
      position="0 1.5 0"
    >
      <a-sphere
        id="hand-right-collider"
        radius="0.02"
        visible="false"
      ></a-sphere>
    </a-entity>
  </a-entity>
</template>
