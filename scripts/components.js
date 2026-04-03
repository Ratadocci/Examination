AFRAME.registerComponent('water-animation', {
    schema: { speedX: {type: 'number', default: 0.0005}, speedY: {type: 'number', default: 0.0005} },
    tick: function (time, timeDelta) {
        let mesh = this.el.getObject3D('mesh');
        if (mesh && mesh.material && mesh.material.map) {
            mesh.material.map.offset.x += this.data.speedX * (timeDelta/16);
            mesh.material.map.offset.y += this.data.speedY * (timeDelta/16);
        }
    }
});

AFRAME.registerComponent('rotate-fan', {
    schema: { speed: {type: 'number', default: 5} },
    tick: function (time, timeDelta) {
        let rotation = this.el.getAttribute('rotation');
        rotation.y -= this.data.speed * (timeDelta/16);
        this.el.setAttribute('rotation', rotation);
    }
});
