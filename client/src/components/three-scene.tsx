import { useEffect, useRef } from "react";
import { useThree } from "@/hooks/use-three";

export default function ThreeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { initScene, cleanup } = useThree();

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    initScene(canvas);

    return cleanup;
  }, [initScene, cleanup]);

  return (
    <canvas 
      ref={canvasRef}
      id="hero-canvas"
      className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10"
      data-testid="three-canvas"
      style={{ zIndex: -1 }}
    />
  );
}
