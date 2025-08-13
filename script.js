import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
let noise = new Noise(Math.random());

const canvas = document.getElementById("canvas");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 50, -60);
camera.lookAt(0,0,0)

const renderer = new THREE.WebGLRenderer({canvas});

const width = 1500;
const height =1000;
const segments = 200;
const geometry = new THREE.PlaneGeometry(width, height, segments, segments);

for (let i = 0; i < geometry.attributes.position.count; i++) {
    const y = geometry.attributes.position.getY(i);
    const x = geometry.attributes.position.getX(i);
    // const z = Math.random()*20 ;
    const z = noise.perlin2(x/30,y/30)*20;
    geometry.attributes.position.setZ(i, z);
}

const material = new THREE.MeshStandardMaterial({ color: 0x3344ff, wireframe: true, side: THREE.DoubleSide });

const terrain = new THREE.Mesh(geometry, material);
terrain.rotation.x = -Math.PI / 2;
scene.add(terrain);
const light = new THREE.DirectionalLight(0xffffff, 1);
const light2 = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(0, 100, 100);
// light2.position.set(0, -100, 100);
scene.add(light);
// scene.add(light2);

let offset = 0;
// const controls = new OrbitControls(camera,renderer.domElement)
// function animate() {
//     for (let i = 0; i < geometry.attributes.position.count; i++) {
//         const y = geometry.attributes.position.getY(i);
//         const x = geometry.attributes.position.getX(i);
//         if(i<geometry.attributes.position.count-201){
//             const z = geometry.attributes.position.getZ(i+201);
//             geometry.attributes.position.setZ(i,z);
//         }
//         else{
//             const z = noise.perlin2(x/30,y/30 + offset)*20;
//             geometry.attributes.position.setZ(i,z);
//         }
//     }
//     offset+=0.1;
//     geometry.attributes.position.needsUpdate = true;

//     requestAnimationFrame(animate);
//     renderer.render(scene, camera);
// }


function animate() {
    for (let i = 0; i < geometry.attributes.position.count; i++) {
        const y = geometry.attributes.position.getY(i);
        const x = geometry.attributes.position.getX(i);

        const z = noise.perlin2(x / 30, (y / 30) + offset) * 20;
        geometry.attributes.position.setZ(i, z);
    }

    offset -= 0.05;
    geometry.attributes.position.needsUpdate = true;

    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}


animate();