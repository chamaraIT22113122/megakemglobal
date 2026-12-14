import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D Molecular & Architectural Structural Lattice (Three.js)
 * Represents Megakem's polymer-modified construction chemistry & structural engineering.
 * Uses refs & passive listeners for 60fps with zero React re-renders.
 */
export default function HeroCanvas3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    camera.position.z = 36;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Floating structural wireframe icosahedron (architectural core)
    const coreGeo = new THREE.IcosahedronGeometry(11.5, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(11, 1, -4);
    group.add(coreMesh);

    // Inner lime-accent structural ring
    const ringGeo = new THREE.TorusGeometry(14.5, 0.06, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xbdd630,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(11, 1, -4);
    ringMesh.rotation.x = Math.PI / 3;
    ringMesh.rotation.y = Math.PI / 6;
    group.add(ringMesh);

    // 2. Molecular polymer particle network
    const nodeCount = 72;
    const positions = new Float32Array(nodeCount * 3);
    const colors = new Float32Array(nodeCount * 3);
    const velocities = [];

    const colorBlue = new THREE.Color(0x60a5fa);
    const colorLime = new THREE.Color(0xbdd630);
    const colorWhite = new THREE.Color(0xe2e8f0);

    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.35) * 56;
      const y = (Math.random() - 0.5) * 32;
      const z = (Math.random() - 0.5) * 24;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      velocities.push({
        x: (Math.random() - 0.5) * 0.018,
        y: (Math.random() - 0.5) * 0.018,
        z: (Math.random() - 0.5) * 0.012,
      });

      const pick = i % 5 === 0 ? colorLime : i % 3 === 0 ? colorWhite : colorBlue;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.42,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    group.add(points);

    // Dynamic bond lines between nearby molecules
    const maxSegments = nodeCount * 6;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lines);

    // Subtle pointer parallax
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      if (!prefersReducedMotion) {
        coreMesh.rotation.y += 0.0022;
        coreMesh.rotation.x += 0.0011;
        ringMesh.rotation.z -= 0.0018;

        const posArr = pointsGeo.attributes.position.array;
        for (let i = 0; i < nodeCount; i++) {
          posArr[i * 3] += velocities[i].x;
          posArr[i * 3 + 1] += velocities[i].y;
          posArr[i * 3 + 2] += velocities[i].z;

          if (posArr[i * 3] > 32 || posArr[i * 3] < -24) velocities[i].x *= -1;
          if (posArr[i * 3 + 1] > 18 || posArr[i * 3 + 1] < -18) velocities[i].y *= -1;
          if (posArr[i * 3 + 2] > 14 || posArr[i * 3 + 2] < -14) velocities[i].z *= -1;
        }
        pointsGeo.attributes.position.needsUpdate = true;

        // Recompute molecular bonds
        let ptr = 0;
        const maxDistSq = 9.5 * 9.5;
        for (let i = 0; i < nodeCount; i++) {
          for (let j = i + 1; j < nodeCount; j++) {
            const dx = posArr[i * 3] - posArr[j * 3];
            const dy = posArr[i * 3 + 1] - posArr[j * 3 + 1];
            const dz = posArr[i * 3 + 2] - posArr[j * 3 + 2];
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < maxDistSq && ptr < maxSegments * 6 - 6) {
              linePositions[ptr++] = posArr[i * 3];
              linePositions[ptr++] = posArr[i * 3 + 1];
              linePositions[ptr++] = posArr[i * 3 + 2];
              linePositions[ptr++] = posArr[j * 3];
              linePositions[ptr++] = posArr[j * 3 + 1];
              linePositions[ptr++] = posArr[j * 3 + 2];
            }
          }
        }
        lineGeo.setDrawRange(0, ptr / 3);
        lineGeo.attributes.position.needsUpdate = true;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;
      group.rotation.y = pointer.x * 0.14;
      group.rotation.x = pointer.y * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
