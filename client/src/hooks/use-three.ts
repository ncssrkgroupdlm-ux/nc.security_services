import { useCallback, useRef, useEffect } from "react";

export function useThree() {
  const sceneRef = useRef<any>(null);
  const rendererRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);
  const cubesRef = useRef<any[]>([]);
  const animationIdRef = useRef<number | null>(null);
  const isInitializedRef = useRef(false);

  const initScene = useCallback((canvas: HTMLCanvasElement) => {
    if (isInitializedRef.current) return;

    // Load Three.js dynamically if not available
    if (typeof window !== 'undefined' && !(window as any).THREE) {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      script.onload = () => setupThreeScene(canvas);
      document.head.appendChild(script);
      return;
    }

    setupThreeScene(canvas);
  }, []);

  const setupThreeScene = useCallback((canvas: HTMLCanvasElement) => {
    const THREE = (window as any).THREE;
    if (!THREE || isInitializedRef.current) return;

    try {
      // Scene setup
      const scene = new THREE.Scene();
      sceneRef.current = scene;

      // Camera setup
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 15;
      cameraRef.current = camera;

      // Renderer setup
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      rendererRef.current = renderer;

      // Create multiple rotating cubes
      const cubes: any[] = [];
      const geometry = new THREE.BoxGeometry(1, 1, 1);

      // Use colors from the design system
      const colors = [0xe54e2e, 0x3b82f6, 0x10b981]; // Primary, Chart-1, Chart-2 colors

      for (let i = 0; i < 15; i++) {
        const material = new THREE.MeshBasicMaterial({
          color: colors[i % 3],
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

        // Store initial positions for floating animation
        cube.userData = {
          initialY: cube.position.y,
          speed: 0.005 + i * 0.001,
          floatSpeed: 0.001 + i * 0.0002
        };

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
      isInitializedRef.current = true;

      // Start animation
      startAnimation();

      return () => {
        window.removeEventListener('resize', handleResize);
      };
    } catch (error) {
      console.warn('Three.js initialization failed:', error);
    }
  }, []);

  const startAnimation = useCallback(() => {
    if (animationIdRef.current) return;

    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      if (cubesRef.current && rendererRef.current && sceneRef.current && cameraRef.current) {
        cubesRef.current.forEach((cube, index) => {
          if (cube && cube.userData) {
            // Rotation animation
            cube.rotation.x += cube.userData.speed;
            cube.rotation.y += cube.userData.speed;

            // Floating movement
            cube.position.y = cube.userData.initialY + Math.sin(Date.now() * cube.userData.floatSpeed + index) * 2;
          }
        });

        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();
  }, []);

  const cleanup = useCallback(() => {
    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
      animationIdRef.current = null;
    }

    // Cleanup Three.js objects
    if (sceneRef.current) {
      sceneRef.current.clear();
    }
    if (rendererRef.current) {
      rendererRef.current.dispose();
    }

    isInitializedRef.current = false;
  }, []);

  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  return { initScene, cleanup };
}
