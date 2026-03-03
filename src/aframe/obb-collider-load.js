AFRAME.registerComponent('obb-collider-load', {
  schema: {
    trackedObject3D: { type: 'string',  default: '' },
    size:            { type: 'number',  default: 0 },
    centerModel:     { type: 'boolean', default: false },
    delay:           { type: 'number',  default: 500000 },
  },

  init: function () {
    this._ready = false;

    const obbData = {};
    if (this.data.trackedObject3D) obbData.trackedObject3D = this.data.trackedObject3D;
    if (this.data.size)            obbData.size             = this.data.size;
    if (this.data.centerModel)     obbData.centerModel      = this.data.centerModel;

    this.el.setAttribute('obb-collider', obbData);

    const markReady = () => { this._ready = true; };
    if (this.el.sceneEl.hasLoaded) {
      setTimeout(markReady, 100);
    } else {
      this.el.sceneEl.addEventListener('loaded', () => setTimeout(markReady, 100), { once: true });
    }

    this._onCollision = (e) => {
      if (!this._ready) {
        e.stopImmediatePropagation();
      }
    };

    // Capture phase ensures this runs before Vue's handler
    this.el.addEventListener('obbcollisionstarted', this._onCollision, true);
  },

  remove: function () {
    this.el.removeEventListener('obbcollisionstarted', this._onCollision, true);
  },
});