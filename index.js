import * as THREE from "three"
import { OrbitControls } from "jsm/controls/OrbitControls.js"

// Step 1: Set up the renderer
const w = window.innerWidth
const h = window.innerHeight

const renderer = new THREE.WebGLRenderer({ antialias: true })

renderer.setSize(w, h)
document.body.appendChild(renderer.domElement)

// Step 2: Set up the camera

const fov = 75
const aspect = w / h
const near = 0.1
const far = 10

const camera = new THREE.PerspectiveCamera(fov, aspect, near, far)

camera.position.z = 2

// Step 3: Set up the scene

const scene = new THREE.Scene()

const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.03

const geo = new THREE.IcosahedronGeometry(1.0, 10)
const mat = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  flatShading: true,
})
const mesh = new THREE.Mesh(geo, mat)
scene.add(mesh)

const wireMat = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  wireframe: true,
})

const wireMesh = new THREE.Mesh(geo, wireMat)
wireMesh.scale.setScalar(1.001)
mesh.add(wireMesh)

const hemiLight = new THREE.HemisphereLight(0x0099ff, 0xaa5500)
scene.add(hemiLight)

// Create animation
function animate(t = 0) {
  requestAnimationFrame(animate)
  //   mesh.rotation.y = 1 * 0.0001 * t
  //   mesh.rotation.x = 1 * 0.0001 * t
  renderer.render(scene, camera)
  controls.update()
}

animate()
