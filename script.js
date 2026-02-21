// //    import * as THREE from 'three';
// // import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
// // import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// // import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

// // // --- FIREBASE ---
// // import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
// // import { getDatabase, ref, onValue, onDisconnect, update as fbUpdate, push, set, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// // const firebaseConfig = {   
// //     apiKey: "AIzaSyAkd34R17_n5k5Q38sqWJPiHV8Y4sJ0apc",
// //     authDomain: "fantasy-game-35d71.firebaseapp.com",
// //     databaseURL: "https://fantasy-game-35d71-default-rtdb.asia-southeast1.firebasedatabase.app",
// //     projectId: "fantasy-game-35d71",
// //     storageBucket: "fantasy-game-35d71.firebasestorage.app",
// //     messagingSenderId: "770469251556",
// //     appId: "1:770469251556:web:71a9b8c8abc0ed51855ff1",
// //     measurementId: "G-60HYLY5L19"
// // };

// // const app = initializeApp(firebaseConfig);
// // const db = getDatabase(app);
// // const myId = "ID_" + Math.floor(Math.random() * 1000000);
// // const myUsername = "Player_" + Math.floor(Math.random() * 999);

// // let scene, camera, renderer, labelRenderer, playerGroup, character, controls;
// // let worldMeshes = [];
// // let otherPlayers = new Map();
// // let isStarted = false;
// // let isPaused = false;
// // const keys = { w: false, a: false, s: false, d: false, space: false };

// // let velocityY = 0;
// // const gravity = -0.012;
// // const jumpForce = 0.25;
// // let isGrounded = false;
// // const moveSpeed = 0.15; // Increased speed for better movement feel

// // // --- INPUT LISTENERS ---
// // window.addEventListener('keydown', (e) => {
// //     if (e.key === "Escape" && isStarted) { togglePause(); return; }
// //     if (e.key.toLowerCase() === 't' && document.activeElement.tagName !== 'INPUT' && isStarted && !isPaused) {
// //         e.preventDefault();
// //         document.getElementById('chat-input').focus();
// //         return;
// //     }
// //     const key = e.key.toLowerCase();
// //     if (key in keys) keys[key] = true;
// //     if (e.code === 'Space') keys.space = true;
// // });

// // window.addEventListener('keyup', (e) => {
// //     const key = e.key.toLowerCase();
// //     if (key in keys) keys[key] = false;
// //     if (e.code === 'Space') keys.space = false;
// // });

// // function init() {
// //     scene = new THREE.Scene();
// //     scene.background = new THREE.Color(0xaaccff);

// //     camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 2000);
// //     camera.position.set(0, 5, 8);

// //     renderer = new THREE.WebGLRenderer({ antialias: true });
// //     renderer.setSize(window.innerWidth, window.innerHeight);
// //     renderer.setPixelRatio(window.devicePixelRatio);
// //     document.body.appendChild(renderer.domElement);

// //     labelRenderer = new CSS2DRenderer();
// //     labelRenderer.setSize(window.innerWidth, window.innerHeight);
// //     labelRenderer.domElement.style.position = 'absolute';
// //     labelRenderer.domElement.style.top = '0px';
// //     labelRenderer.domElement.style.pointerEvents = 'none';
// //     document.body.appendChild(labelRenderer.domElement);

// //     controls = new OrbitControls(camera, renderer.domElement);
// //     controls.enableDamping = true;
// //     controls.minDistance = 3;
// //     controls.maxDistance = 20;

// //     scene.add(new THREE.AmbientLight(0xffffff, 0.8));
// //     const sun = new THREE.DirectionalLight(0xffffff, 1.2);
// //     sun.position.set(50, 100, 50);
// //     scene.add(sun);

// //     playerGroup = new THREE.Group();
// //     playerGroup.position.set(0, 30, 0); // Spawn higher to avoid world sticking
// //     scene.add(playerGroup);

// //     const loader = new GLTFLoader();
// //     loader.load('world.glb', (gltf) => {
// //         gltf.scene.scale.setScalar(20);
// //         scene.add(gltf.scene);
// //         gltf.scene.traverse(c => { if(c.isMesh) worldMeshes.push(c); });
// //     });

// //     loader.load('character.glb', (gltf) => {
// //         character = gltf.scene;
// //         playerGroup.add(character);
// //     });

// //     setupMultiplayer();
// //     setupChat();
// // }

// // function createNameTag(name) {
// //     const div = document.createElement('div');
// //     div.className = 'name-tag';
// //     div.textContent = name;
// //     return new CSS2DObject(div);
// // }

// // function setupMultiplayer() {
// //     onDisconnect(ref(db, 'players/' + myId)).remove();

// //     onValue(ref(db, 'players/'), (snapshot) => {
// //         const data = snapshot.val() || {};
// //         Object.keys(data).forEach(id => {
// //             if (id === myId) return;
// //             const p = data[id];
// //             if (!otherPlayers.has(id)) {
// //                 const ghost = new THREE.Group();
// //                 const tag = createNameTag(p.username || "Guest");
// //                 tag.position.set(0, 1.8, 0);
// //                 ghost.add(tag);
// //                 scene.add(ghost);
// //                 otherPlayers.set(id, ghost);
// //                 new GLTFLoader().load('character.glb', (gltf) => ghost.add(gltf.scene));
// //             } else {
// //                 const ghost = otherPlayers.get(id);
// //                 ghost.position.lerp(new THREE.Vector3(p.x, p.y, p.z), 0.2);
// //                 ghost.rotation.y = p.ry;
// //             }
// //         });
// //         otherPlayers.forEach((mesh, id) => { if(!data[id]) { scene.remove(mesh); otherPlayers.delete(id); }});
// //     });
// // }

// // function setupChat() {
// //     const input = document.getElementById('chat-input');
// //     const display = document.getElementById('chat-display');
// //     document.getElementById('chat-container').style.display = 'block';

// //     // CLEAR CHAT ON REFRESH
// //     set(ref(db, 'chat'), null);

// //     input.addEventListener('keydown', (e) => {
// //         if (e.key === 'Enter' && input.value.trim() !== "") {
// //             push(ref(db, 'chat'), { user: myUsername, text: input.value, time: serverTimestamp() });
// //             input.value = "";
// //             input.blur();
// //         }
// //     });

// //     onValue(ref(db, 'chat'), (snapshot) => {
// //         display.innerHTML = "";
// //         const data = snapshot.val() || {};
// //         Object.values(data).slice(-10).forEach(msg => {
// //             const m = document.createElement('div');
// //             m.className = 'chat-msg';
// //             m.innerHTML = `<b>${msg.user}:</b> ${msg.text}`;
// //             display.appendChild(m);
// //         });
// //         display.scrollTop = display.scrollHeight;
// //     });
// // }

// // function togglePause() {
// //     isPaused = !isPaused;
// //     document.getElementById('pause-overlay').style.display = isPaused ? 'flex' : 'none';
// //     controls.enabled = !isPaused;
// // }

// // const ray = new THREE.Raycaster();

// // function update() {
// //     if (!isStarted || isPaused || !playerGroup) return;

// //     const oldPos = playerGroup.position.clone();
    
// //     // Movement Logic
// //     const camDir = new THREE.Vector3();
// //     camera.getWorldDirection(camDir);
// //     camDir.y = 0; camDir.normalize();
// //     const camRight = new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0), camDir);

// //     let moveDir = new THREE.Vector3(0,0,0);
// //     if (document.activeElement.tagName !== 'INPUT') {
// //         if (keys.w) moveDir.add(camDir);
// //         if (keys.s) moveDir.sub(camDir);
// //         if (keys.a) moveDir.add(camRight);
// //         if (keys.d) moveDir.sub(camRight);
// //     }

// //     if (moveDir.length() > 0) {
// //         moveDir.normalize();
        
// //         // FIXED ROTATION MATH
// //         const targetRot = Math.atan2(moveDir.x, moveDir.z);
// //         playerGroup.rotation.y = THREE.MathUtils.lerp(playerGroup.rotation.y, targetRot, 0.15);
        
// //         playerGroup.position.addScaledVector(moveDir, moveSpeed);
// //     }

// //     // Jump & Gravity
// //     if (keys.space && isGrounded && document.activeElement.tagName !== 'INPUT') { 
// //         velocityY = jumpForce; 
// //         isGrounded = false; 
// //     }
    
// //     velocityY += gravity;
// //     playerGroup.position.y += velocityY;

// //     // Ground Collision Detection
// //     ray.set(new THREE.Vector3(playerGroup.position.x, playerGroup.position.y + 1, playerGroup.position.z), new THREE.Vector3(0,-1,0));
// //     const hits = ray.intersectObjects(worldMeshes);
// //     if (hits.length > 0) {
// //         const gY = hits[0].point.y;
// //         if (playerGroup.position.y <= gY && gY < oldPos.y + 1.2) {
// //             playerGroup.position.y = gY; 
// //             velocityY = 0; 
// //             isGrounded = true;
// //         }
// //     } else {
// //         isGrounded = false;
// //     }

// //     // Firebase Update
// //     fbUpdate(ref(db, 'players/' + myId), {
// //         x: playerGroup.position.x, y: playerGroup.position.y, z: playerGroup.position.z,
// //         ry: playerGroup.rotation.y, username: myUsername
// //     });

// //     // Camera & Controls follow
// // const camOffset = new THREE.Vector3(0, 30, 80); // height 3, distance 6 behind player
// // const camPos = playerGroup.position.clone().add(camOffset.applyEuler(playerGroup.rotation));
// // camera.position.lerp(camPos, 0.1); // smooth follow
// // camera.lookAt(playerGroup.position.clone().add(new THREE.Vector3(0,1.5,0)));


    
// //     // Fix for Camera Sticking
// //     const deltaMove = playerGroup.position.clone().sub(oldPos);
// //     camera.position.add(deltaMove);
    
// //     controls.update();
// // }

// // function animate() {
// //     requestAnimationFrame(animate);
// //     update();
// //     renderer.render(scene, camera);
// //     if (labelRenderer) labelRenderer.render(scene, camera);
// // }

// // document.getElementById('start-btn').onclick = () => {
// //     isStarted = true;
// //     document.getElementById('overlay').style.display = 'none';
// //     init();
// //     animate();
// //     // Final check to make sure WASD is active
// //     setTimeout(() => { renderer.domElement.focus(); }, 100);
// // };

// // document.getElementById('resume-btn').onclick = togglePause;

// import * as THREE from 'three';
// import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
// import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

// // --- FIREBASE ---
// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
// import { getDatabase, ref, onValue, onDisconnect, update as fbUpdate, push, set, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// const firebaseConfig = {   
//     apiKey: "AIzaSyAkd34R17_n5k5Q38sqWJPiHV8Y4sJ0apc",
//     authDomain: "fantasy-game-35d71.firebaseapp.com",
//     databaseURL: "https://fantasy-game-35d71-default-rtdb.asia-southeast1.firebasedatabase.app",
//     projectId: "fantasy-game-35d71",
//     storageBucket: "fantasy-game-35d71.firebasestorage.app",
//     messagingSenderId: "770469251556",
//     appId: "1:770469251556:web:71a9b8c8abc0ed51855ff1",
//     measurementId: "G-60HYLY5L19"
// };

// const app = initializeApp(firebaseConfig);
// const db = getDatabase(app);
// const myId = "ID_" + Math.floor(Math.random() * 1000000);
// const myUsername = "Player_" + Math.floor(Math.random() * 999);

// let scene, camera, renderer, labelRenderer, playerGroup, character, controls;
// let worldMeshes = [];
// let otherPlayers = new Map();
// let isStarted = false;
// let isPaused = false;
// const keys = { w: false, a: false, s: false, d: false, space: false };

// let velocityY = 0;
// const gravity = -0.012;
// const jumpForce = 0.25;
// let isGrounded = false;
// const moveSpeed = 0.15;

// // --- INPUT LISTENERS ---
// window.addEventListener('keydown', (e) => {
//     if (e.key === "Escape" && isStarted) { togglePause(); return; }
//     if (e.key.toLowerCase() === 't' && document.activeElement.tagName !== 'INPUT' && isStarted && !isPaused) {
//         e.preventDefault();
//         document.getElementById('chat-input').focus();
//         return;
//     }
//     const key = e.key.toLowerCase();
//     if (key in keys) keys[key] = true;
//     if (e.code === 'Space') keys.space = true;
// });

// window.addEventListener('keyup', (e) => {
//     const key = e.key.toLowerCase();
//     if (key in keys) keys[key] = false;
//     if (e.code === 'Space') keys.space = false;
// });

// function init() {
//     scene = new THREE.Scene();
//     scene.background = new THREE.Color(0xaaccff);

//     camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 2000);
//     camera.position.set(0, 5, 10);

//     renderer = new THREE.WebGLRenderer({ antialias: true });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     renderer.setPixelRatio(window.devicePixelRatio);
//     document.body.appendChild(renderer.domElement);

//     labelRenderer = new CSS2DRenderer();
//     labelRenderer.setSize(window.innerWidth, window.innerHeight);
//     labelRenderer.domElement.style.position = 'absolute';
//     labelRenderer.domElement.style.top = '0px';
//     labelRenderer.domElement.style.pointerEvents = 'none';
//     document.body.appendChild(labelRenderer.domElement);

//     controls = new OrbitControls(camera, renderer.domElement);
//     controls.enableDamping = true;
//     controls.minDistance = 3;
//     controls.maxDistance = 30;
//     controls.enablePan = false;
//     controls.enableZoom = false;

//     scene.add(new THREE.AmbientLight(0xffffff, 0.8));
//     const sun = new THREE.DirectionalLight(0xffffff, 1.2);
//     sun.position.set(50, 100, 50);
//     scene.add(sun);

//     playerGroup = new THREE.Group();
//     playerGroup.position.set(0, 5, 0); // spawn height
//     scene.add(playerGroup);

//     const loader = new GLTFLoader();

//     // --- WORLD ---
//     loader.load('world.glb', (gltf) => {
//         gltf.scene.scale.setScalar(30); // island bigger
//         scene.add(gltf.scene);
//         gltf.scene.traverse(c => { if(c.isMesh) worldMeshes.push(c); });
//     });

//     // --- PLAYER ---
//     loader.load('character.glb', (gltf) => {
//         character = gltf.scene;
//         character.scale.setScalar(0.2); // player smaller
//         playerGroup.add(character);
//     });

//     setupMultiplayer();
//     setupChat();
// }

// function createNameTag(name) {
//     const div = document.createElement('div');
//     div.className = 'name-tag';
//     div.textContent = name;
//     return new CSS2DObject(div);
// }

// function setupMultiplayer() {
//     onDisconnect(ref(db, 'players/' + myId)).remove();

//     onValue(ref(db, 'players/'), (snapshot) => {
//         const data = snapshot.val() || {};
//         Object.keys(data).forEach(id => {
//             if (id === myId) return;
//             const p = data[id];
//             if (!otherPlayers.has(id)) {
//                 const ghost = new THREE.Group();
//                 const tag = createNameTag(p.username || "Guest");
//                 tag.position.set(0, 1.8, 0);
//                 ghost.add(tag);
//                 scene.add(ghost);
//                 otherPlayers.set(id, ghost);
//                 new GLTFLoader().load('character.glb', (gltf) => ghost.add(gltf.scene));
//             } else {
//                 const ghost = otherPlayers.get(id);
//                 ghost.position.lerp(new THREE.Vector3(p.x, p.y, p.z), 0.2);
//                 ghost.rotation.y = p.ry;
//             }
//         });
//         otherPlayers.forEach((mesh, id) => { if(!data[id]) { scene.remove(mesh); otherPlayers.delete(id); }});
//     });
// }

// function setupChat() {
//     const input = document.getElementById('chat-input');
//     const display = document.getElementById('chat-display');
//     document.getElementById('chat-container').style.display = 'block';

//     // CLEAR CHAT ON REFRESH
//     set(ref(db, 'chat'), null);

//     input.addEventListener('keydown', (e) => {
//         if (e.key === 'Enter' && input.value.trim() !== "") {
//             push(ref(db, 'chat'), { user: myUsername, text: input.value, time: serverTimestamp() });
//             input.value = "";
//             input.blur();
//         }
//     });

//     onValue(ref(db, 'chat'), (snapshot) => {
//         display.innerHTML = "";
//         const data = snapshot.val() || {};
//         Object.values(data).slice(-10).forEach(msg => {
//             const m = document.createElement('div');
//             m.className = 'chat-msg';
//             m.innerHTML = `<b>${msg.user}:</b> ${msg.text}`;
//             display.appendChild(m);
//         });
//         display.scrollTop = display.scrollHeight;
//     });
// }

// function togglePause() {
//     isPaused = !isPaused;
//     document.getElementById('pause-overlay').style.display = isPaused ? 'flex' : 'none';
//     controls.enabled = !isPaused;
// }

// const ray = new THREE.Raycaster();

// function update() {
//     if (!isStarted || isPaused || !playerGroup) return;

//     const oldPos = playerGroup.position.clone();
    
//     // Movement Logic
//     const camDir = new THREE.Vector3();
//     camera.getWorldDirection(camDir);
//     camDir.y = 0; camDir.normalize();
//     const camRight = new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0), camDir);

//     let moveDir = new THREE.Vector3(0,0,0);
//     if (document.activeElement.tagName !== 'INPUT') {
//         if (keys.w) moveDir.add(camDir);
//         if (keys.s) moveDir.sub(camDir);
//         if (keys.a) moveDir.add(camRight);
//         if (keys.d) moveDir.sub(camRight);
//     }
//     if (moveDir.length() > 0) moveDir.normalize();

//     // --- Smooth Movement ---
//     if(!playerGroup.userData.velocity) playerGroup.userData.velocity = new THREE.Vector3();
//     playerGroup.userData.velocity.lerp(moveDir.multiplyScalar(moveSpeed), 0.2);
//     playerGroup.position.add(playerGroup.userData.velocity);

//     // --- Smooth Rotation ---
//     if(moveDir.length() > 0){
//         const targetRot = Math.atan2(moveDir.x, moveDir.z);
//         playerGroup.rotation.y = THREE.MathUtils.lerp(playerGroup.rotation.y, targetRot, 0.2);
//     }

//     // Jump & Gravity
//     if (keys.space && isGrounded && document.activeElement.tagName !== 'INPUT') { 
//         velocityY = jumpForce; 
//         isGrounded = false; 
//     }
//     velocityY += gravity;
//     playerGroup.position.y += velocityY;

//     // Ground Collision Detection
//     ray.set(playerGroup.position.clone().add(new THREE.Vector3(0,1.5,0)), new THREE.Vector3(0,-1,0));
//     const hits = ray.intersectObjects(worldMeshes);
//     if (hits.length > 0) {
//         const gY = hits[0].point.y;
//         if (playerGroup.position.y <= gY + 0.01) {
//             playerGroup.position.y = gY;
//             velocityY = 0;
//             isGrounded = true;
//         }
//     } else {
//         isGrounded = false;
//     }

//     // Firebase Update (throttle optional)
//     fbUpdate(ref(db, 'players/' + myId), {
//         x: playerGroup.position.x, y: playerGroup.position.y, z: playerGroup.position.z,
//         ry: playerGroup.rotation.y, username: myUsername
//     });

//     // --- Camera Chase ---
//    // Camera position behind and above player
// const camOffset = new THREE.Vector3(0, 3, 6); // height = 3, distance behind = 6
// const desiredPos = playerGroup.position.clone().add(camOffset);
// camera.position.lerp(desiredPos, 0.1);

// // Camera always looks at player's head
// camera.lookAt(playerGroup.position.clone().add(new THREE.Vector3(0,1,0)));

// }

// function animate() {
//     requestAnimationFrame(animate);
//     update();
//     renderer.render(scene, camera);
//     if (labelRenderer) labelRenderer.render(scene, camera);
// }

// document.getElementById('start-btn').onclick = () => {
//     isStarted = true;
//     document.getElementById('overlay').style.display = 'none';
//     init();
//     animate();
//     setTimeout(() => { renderer.domElement.focus(); }, 100);
// };

// document.getElementById('resume-btn').onclick = togglePause;



import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

// --- FIREBASE CONFIG ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, onValue, onDisconnect, update as fbUpdate, push, set, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {   
    apiKey: "AIzaSyAkd34R17_n5k5Q38sqWJPiHV8Y4sJ0apc",
    authDomain: "fantasy-game-35d71.firebaseapp.com",
    databaseURL: "https://fantasy-game-35d71-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "fantasy-game-35d71",
    storageBucket: "fantasy-game-35d71.firebasestorage.app",
    messagingSenderId: "770469251556",
    appId: "1:770469251556:web:71a9b8c8abc0ed51855ff1",
    measurementId: "G-60HYLY5L19"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const myId = "ID_" + Math.floor(Math.random() * 1000000);
const myUsername = "Player_" + Math.floor(Math.random() * 999);

// --- VARIABLES ---
let scene, camera, renderer, labelRenderer, playerGroup, character, controls;
let worldMeshes = [];
let otherPlayers = new Map();
let isStarted = false;
let isPaused = false;

const keys = { w: false, a: false, s: false, d: false, space: false, shift: false };
let velocityY = 0;
const gravity = -0.012;
const jumpForce = 0.25;
let isGrounded = false;

// Speed settings for Open World
const walkSpeed = 0.15;
const runSpeed = 0.35; 

// --- INPUT LISTENERS ---
window.addEventListener('keydown', (e) => {
    if (e.key === "Escape" && isStarted) { togglePause(); return; }
    const key = e.key.toLowerCase();
    if (key in keys) keys[key] = true;
    if (e.shiftKey) keys.shift = true;
    if (e.code === 'Space') keys.space = true;
});

window.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    if (key in keys) keys[key] = false;
    if (!e.shiftKey) keys.shift = false;
    if (e.code === 'Space') keys.space = false;
});

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb); // Sky blue

    camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 5000);
    camera.position.set(0, 15, 25);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true; // Shadows for realism
    document.body.appendChild(renderer.domElement);

    labelRenderer = new CSS2DRenderer();
    labelRenderer.setSize(window.innerWidth, window.innerHeight);
    labelRenderer.domElement.style.position = 'absolute';
    labelRenderer.domElement.style.top = '0px';
    labelRenderer.domElement.style.pointerEvents = 'none';
    document.body.appendChild(labelRenderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 5;
    controls.maxDistance = 40;
    controls.enablePan = false;

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const sun = new THREE.DirectionalLight(0xffffff, 1.0);
    sun.position.set(100, 200, 100);
    sun.castShadow = true;
    scene.add(sun);

    playerGroup = new THREE.Group();
    playerGroup.position.set(0, 10, 0); // Start high
    playerGroup.userData.velocity = new THREE.Vector3();
    scene.add(playerGroup);

    const loader = new GLTFLoader();

    // Load World (Open World Scale)
    loader.load('world.glb', (gltf) => {
        gltf.scene.scale.setScalar(50); // Massive world
        scene.add(gltf.scene);
        gltf.scene.traverse(c => {
            if(c.isMesh) {
                worldMeshes.push(c);
                c.receiveShadow = true;
            }
        });
    });

    loader.load('world.glb', (gltf) => {

    const worldSize = 100; // adjust if needed
    gltf.scene.scale.setScalar(50);

    for (let x = -1; x <= 1; x++) {
        for (let z = -1; z <= 1; z++) {

            const worldClone = gltf.scene.clone(true);
            worldClone.position.set(x * worldSize, 0, z * worldSize);
            scene.add(worldClone);

            worldClone.traverse(c => {
                if (c.isMesh) worldMeshes.push(c);
            });

        }
    }
});


    setupMultiplayer();
}

function setupMultiplayer() {
    onDisconnect(ref(db, 'players/' + myId)).remove();
    onValue(ref(db, 'players/'), (snapshot) => {
        const data = snapshot.val() || {};
        Object.keys(data).forEach(id => {
            if (id === myId) return;
            const p = data[id];
            if (!otherPlayers.has(id)) {
                const ghost = new THREE.Group();
                scene.add(ghost);
                otherPlayers.set(id, ghost);
                new GLTFLoader().load('character.glb', (gltf) => {
                    gltf.scene.scale.setScalar(0.2);
                    ghost.add(gltf.scene);
                });
            } else {
                const ghost = otherPlayers.get(id);
                ghost.position.lerp(new THREE.Vector3(p.x, p.y, p.z), 0.2);
                ghost.rotation.y = p.ry;
            }
        });
    });
}

function togglePause() {
    isPaused = !isPaused;
    document.getElementById('pause-overlay').style.display = isPaused ? 'flex' : 'none';
}

const ray = new THREE.Raycaster();


function update() {
    if (!isStarted || isPaused || !playerGroup) return;

    const oldPos = playerGroup.position.clone();
    const currentSpeed = keys.shift ? runSpeed : walkSpeed;
    
    // Movement relative to Camera
    const camDir = new THREE.Vector3();
    camera.getWorldDirection(camDir);
    camDir.y = 0; camDir.normalize();
    const camRight = new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0), camDir);

    let moveDir = new THREE.Vector3(0,0,0);
    if (keys.w) moveDir.add(camDir);
    if (keys.s) moveDir.sub(camDir);
    if (keys.a) moveDir.add(camRight);
    if (keys.d) moveDir.sub(camRight);

    if (moveDir.length() > 0) {
        moveDir.normalize();
        const targetRot = Math.atan2(moveDir.x, moveDir.z);
        playerGroup.rotation.y = THREE.MathUtils.lerp(playerGroup.rotation.y, targetRot, 0.15);
    }

    playerGroup.userData.velocity.lerp(moveDir.multiplyScalar(currentSpeed), 0.1);
    playerGroup.position.add(playerGroup.userData.velocity);

    // Gravity
    if (keys.space && isGrounded) { 
        velocityY = jumpForce; 
        isGrounded = false; 
    }
    velocityY += gravity;
    playerGroup.position.y += velocityY;

    // Ground Detection
    ray.set(playerGroup.position.clone().add(new THREE.Vector3(0, 1, 0)), new THREE.Vector3(0,-1,0));
    const hits = ray.intersectObjects(worldMeshes);
    if (hits.length > 0) {
        const gY = hits[0].point.y;
        if (playerGroup.position.y <= gY + 0.1) {
            playerGroup.position.y = gY;
            velocityY = 0;
            isGrounded = true;
        }
    } else { isGrounded = false; }

    // Smooth Camera Follow
    const deltaMove = playerGroup.position.clone().sub(oldPos);
    camera.position.add(deltaMove);
    controls.target.copy(playerGroup.position.clone().add(new THREE.Vector3(0, 1.5, 0)));
    controls.update();

    // Sync Firebase
    fbUpdate(ref(db, 'players/' + myId), {
        x: playerGroup.position.x, y: playerGroup.position.y, z: playerGroup.position.z,
        ry: playerGroup.rotation.y, username: myUsername
    });
}

function animate() {
    requestAnimationFrame(animate);
    update();
    renderer.render(scene, camera);
}

document.getElementById('start-btn').onclick = () => {
    isStarted = true;
    document.getElementById('overlay').style.display = 'none';
    init();
    animate();
};
