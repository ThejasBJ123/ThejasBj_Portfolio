import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AmbientCanvasProps {
  darkRoom: boolean;
}

/**
 * Lightweight Three.js WebGL layer that renders subtle 3D floating geometric shapes
 * reacting to mouse movement and Lenis scroll depth.
 */
export function AmbientCanvas({ darkRoom }: AmbientCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const darkRef = useRef(darkRoom);
  darkRef.current = darkRoom;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.z = 11;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle 3D architectural wireframes
    const shapes: { mesh: THREE.LineSegments; speedX: number; speedY: number; baseY: number }[] = [];
    const geometries = [
      new THREE.IcosahedronGeometry(1.15, 0),
      new THREE.OctahedronGeometry(0.85, 0),
      new THREE.TorusGeometry(0.95, 0.22, 8, 20),
    ];

    const material = new THREE.LineBasicMaterial({
      color: darkRef.current ? 0xf2efea : 0x171616,
      transparent: true,
      opacity: darkRef.current ? 0.08 : 0.06,
    });

    const placements: [number, number, number][] = [
      [-5.2, 2.3, -2],
      [4.8, -1.6, -3],
      [-2.5, -2.9, -4],
    ];

    geometries.forEach((geom, idx) => {
      const edges = new THREE.EdgesGeometry(geom);
      const line = new THREE.LineSegments(edges, material);
      const [x, y, z] = placements[idx];
      line.position.set(x, y, z);
      group.add(line);
      shapes.push({
        mesh: line,
        speedX: 0.0018 + idx * 0.0007,
        speedY: 0.0024 + idx * 0.0005,
        baseY: y,
      });
      geom.dispose();
    });

    // Floating dust particles
    const particleCount = 48;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: darkRef.current ? 0xf2efea : 0x171616,
      size: 0.045,
      transparent: true,
      opacity: 0.16,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    group.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const scrollRatio = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);

      material.color.setHex(darkRef.current ? 0xf2efea : 0x171616);
      material.opacity = darkRef.current ? 0.075 : 0.055;
      particleMat.color.setHex(darkRef.current ? 0xf2efea : 0x171616);

      group.rotation.y += (pointerX * 0.25 - group.rotation.y) * 0.04;
      group.rotation.x += (-pointerY * 0.2 - group.rotation.x) * 0.04;
      group.position.y = -scrollRatio * 1.4;

      shapes.forEach((item, i) => {
        item.mesh.rotation.x += item.speedX;
        item.mesh.rotation.y += item.speedY;
        item.mesh.position.y = item.baseY + Math.sin(elapsed * 0.6 + i * 1.4) * 0.25;
      });

      particles.rotation.y = elapsed * 0.025;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      material.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
