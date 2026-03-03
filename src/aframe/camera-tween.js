AFRAME.registerComponent('camera-tween', {
  schema: {
    speed: { type: 'number', default: 0.2 },
    startZ: { type: 'number', default: -2.5 },
    endZ: { type: 'number', default: -10.5 },
    triggerZ: { type: 'number', default: -1.5 },
    corridorStartZ: { type: 'number', default: -1.25 },
    corridorEndZ: { type: 'number', default: -11.25 },
    resetZ: { type: 'number', default: -0.5 },
    enabled: { type: 'boolean', default: true }
  },

  init: function () {
    this.isMoving = false;
    this.completed = false;
    this.bodyCollider = document.querySelector('#head a-box[obb-collider]');
    this.camera = document.querySelector('#head');
    
    // Force spawn at start position on init
    this.el.object3D.position.set(0, 0, 0);
  },

  tick: function (time, deltaTime) {
    if (!this.data.enabled) return;
    const rigPosition = this.el.object3D.position;
    const cameraWorldPos = new THREE.Vector3();
    this.camera.object3D.getWorldPosition(cameraWorldPos);
    
    const bodyFrontZ = cameraWorldPos.z - 0.1;
    
    if (this.completed && bodyFrontZ >= this.data.resetZ) {
      this.completed = false;
      console.log("Camera tween reset - player returned to start");
    }
    
    const inCorridor = bodyFrontZ <= this.data.corridorStartZ && bodyFrontZ >= this.data.corridorEndZ;
    
    if (!this.isMoving && !this.completed && bodyFrontZ <= this.data.triggerZ && inCorridor) {
      this.isMoving = true;
      console.log("Starting corridor camera tween - body entered corridor");
    }

    if (this.isMoving && rigPosition.z <= this.data.endZ) {
      console.log("Corridor camera tween complete - reached end");
      this.isMoving = false;
      this.completed = true;
    }

    if (this.isMoving && rigPosition.z > this.data.endZ) {
      const movement = (this.data.speed * deltaTime) / 1000;
      rigPosition.z = Math.max(rigPosition.z - movement, this.data.endZ);
    }
  }
});