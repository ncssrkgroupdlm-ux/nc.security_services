import * as THREE from "three";

export function createCube(color: number, opacity: number = 0.6): THREE.Mesh {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshBasicMaterial({
    color,
    wireframe: true,
    transparent: true,
    opacity
  });

  return new THREE.Mesh(geometry, material);
}

export function getRandomPosition(range: number = 20): THREE.Vector3 {
  return new THREE.Vector3(
    (Math.random() - 0.5) * range,
    (Math.random() - 0.5) * range,
    (Math.random() - 0.5) * range
  );
}

export function getRandomRotation(): THREE.Euler {
  return new THREE.Euler(
    Math.random() * 2 * Math.PI,
    Math.random() * 2 * Math.PI,
    Math.random() * 2 * Math.PI
  );
}
