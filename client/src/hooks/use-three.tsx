import { useCallback, useRef } from "react";
import * as THREE from "three";

export function useThree() {
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const cubesRef = useRef<THREE.Mesh[]>([]);
  const animationIdRef = useRef<number | null>(null);

  const initScene = useCallback((canvas: HTMLCanvasElement) => {
    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    rendererRef.current = renderer;

    // Create multiple rotating cubes
    const cubes: THREE.Mesh[] = [];
    const geometry = new THREE.BoxGeometry(1, 1, 1);

    for (let i = 0; i < 15; i++) {
      const material = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xFF4444 : (i % 3 === 1 ? 0x4444FF : 0x44FF44),
        wireframe: true,
        transparent: true,
        opacity: 0.6
      });

      const cube = new THREE.Mesh(geometry, material);
      cube.position.x = (Math.random() - 0.5) * 20;
      cube.position.y = (Math.random() - 0.5) * 20;
      cube.position.z = (Math.random() - 0.5) * 20;

      cube.rotation.x = Math.random() * 2 * Math.PI;
      cube.rotation.y = Math.random() * 2 * Math.PI;

      scene.add(cube);
      cubes.push(cube);
    }
    cubesRef.current = cubes;

    // Handle window resize
    const handleResize = () => {
      if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const animate = useCallback(() => {
    const animateLoop = () => {
      animationIdRef.current = requestAnimationFrame(animateLoop);

      if (cubesRef.current && rendererRef.current && sceneRef.current && cameraRef.current) {
        cubesRef.current.forEach((cube, index) => {
          cube.rotation.x += 0.005 + index * 0.001;
          cube.rotation.y += 0.005 + index * 0.001;

          // Floating movement
          cube.position.y += Math.sin(Date.now() * 0.001 + index) * 0.002;
        });

        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animateLoop();
  }, []);

  const cleanup = useCallback(() => {
    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
    }

    // Cleanup Three.js objects
    if (sceneRef.current) {
      sceneRef.current.clear();
    }
    if (rendererRef.current) {
      rendererRef.current.dispose();
    }
  }, []);

  return { initScene, animate, cleanup };
}
