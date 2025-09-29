import { useEffect, useRef } from 'react';
import { useThree } from '@/hooks/use-three';

export default function ThreeHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { initScene } = useThree();

  useEffect(() => {
    if (!canvasRef.current) return;

    const cleanup = initScene(canvasRef.current);
    
    return cleanup;
  }, [initScene]);

  return (
    <canvas 
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full -z-10"
      data-testid="hero-canvas"
    />
  );
}
