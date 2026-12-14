import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Pipeline3DCanvasProps {
  onError?: () => void;
  variant?: 'hero' | 'compact';
  mode?: 'medallion' | 'streaming' | 'vision';
}

export const Pipeline3DCanvas: React.FC<Pipeline3DCanvasProps> = ({
  onError,
  variant = 'hero',
  mode = 'medallion',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId: number | null = null;
    let isVisible = true;
    let isTabActive = !document.hidden;

    const disposables: Array<{ dispose: () => void }> = [];

    try {
      const width = Math.max(container.clientWidth, 260);
      const height = Math.max(container.clientHeight, 240);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(0, variant === 'compact' ? 1.55 : 1.75, variant === 'compact' ? 6.4 : 7.0);
      camera.lookAt(0, 0, 0);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Red Noir palette: dark obsidian slabs, zinc/white edges, crimson #ef233c active core
      const tierColors = [0x52525b, 0xa1a1aa, 0xef233c];
      const crimson = 0xef233c;

      const slabGeo = new THREE.BoxGeometry(2.55, 0.12, 2.55);
      const slabEdgesGeo = new THREE.EdgesGeometry(slabGeo);
      disposables.push(slabGeo, slabEdgesGeo);

      const yOffsets = [-1.12, 0, 1.12];

      yOffsets.forEach((yPos, idx) => {
        const tierGroup = new THREE.Group();
        tierGroup.position.y = yPos;

        const fillMat = new THREE.MeshBasicMaterial({
          color: idx === 2 ? crimson : 0x18181b,
          transparent: true,
          opacity: idx === 2 ? 0.14 : 0.35,
        });
        const edgeMat = new THREE.LineBasicMaterial({
          color: tierColors[idx],
          transparent: true,
          opacity: idx === 2 ? 0.92 : idx === 1 ? 0.6 : 0.45,
        });
        disposables.push(fillMat, edgeMat);

        const slabMesh = new THREE.Mesh(slabGeo, fillMat);
        const edgeLines = new THREE.LineSegments(slabEdgesGeo, edgeMat);
        tierGroup.add(slabMesh, edgeLines);

        const gridPoints: THREE.Vector3[] = [];
        for (let g = -0.85; g <= 0.86; g += 0.85) {
          gridPoints.push(new THREE.Vector3(g, 0.065, -1.2), new THREE.Vector3(g, 0.065, 1.2));
          gridPoints.push(new THREE.Vector3(-1.2, 0.065, g), new THREE.Vector3(1.2, 0.065, g));
        }
        const gridGeo = new THREE.BufferGeometry().setFromPoints(gridPoints);
        const gridMat = new THREE.LineBasicMaterial({
          color: tierColors[idx],
          transparent: true,
          opacity: 0.18,
        });
        disposables.push(gridGeo, gridMat);
        tierGroup.add(new THREE.LineSegments(gridGeo, gridMat));

        rootGroup.add(tierGroup);
      });

      // Central Crimson Data Cube core
      const centerCubeGeo = new THREE.BoxGeometry(0.54, 0.54, 0.54);
      const centerCubeEdges = new THREE.EdgesGeometry(centerCubeGeo);
      const nodeGeo = new THREE.OctahedronGeometry(0.1, 0);
      disposables.push(centerCubeGeo, centerCubeEdges, nodeGeo);

      const centerMat = new THREE.MeshBasicMaterial({
        color: crimson,
        transparent: true,
        opacity: 0.16,
      });
      const centerEdgeMat = new THREE.LineBasicMaterial({
        color: crimson,
        transparent: true,
        opacity: 0.95,
      });
      disposables.push(centerMat, centerEdgeMat);

      const coreGroup = new THREE.Group();
      coreGroup.add(
        new THREE.Mesh(centerCubeGeo, centerMat),
        new THREE.LineSegments(centerCubeEdges, centerEdgeMat)
      );
      rootGroup.add(coreGroup);

      const anchorCoords: Array<[number, number, number]> =
        mode === 'streaming'
          ? [
              [-0.85, -1.0, -0.85],
              [0.85, -1.0, 0.85],
              [-0.85, 0.1, 0],
              [0.85, 0.1, 0],
              [0, 0.1, -0.85],
              [0, 0.1, 0.85],
              [0, 1.22, 0],
            ]
          : [
              [-0.85, -1.0, -0.85],
              [0.85, -1.0, -0.85],
              [-0.85, -1.0, 0.85],
              [0.85, -1.0, 0.85],
              [-0.85, 0.1, 0],
              [0.85, 0.1, 0],
              [-0.55, 1.22, -0.55],
              [0.55, 1.22, 0.55],
              [0, 1.22, 0],
            ];

      const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const crimsonMat = new THREE.MeshBasicMaterial({ color: crimson });
      disposables.push(whiteMat, crimsonMat);

      anchorCoords.forEach(([x, y, z], i) => {
        const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? crimsonMat : whiteMat);
        node.position.set(x, y, z);
        rootGroup.add(node);
      });

      const conduitSegments: THREE.Vector3[] = [
        new THREE.Vector3(-0.85, -1.0, -0.85),
        new THREE.Vector3(-0.85, 0.1, 0),
        new THREE.Vector3(-0.85, 0.1, 0),
        new THREE.Vector3(-0.55, 1.22, -0.55),

        new THREE.Vector3(0.85, -1.0, 0.85),
        new THREE.Vector3(0.85, 0.1, 0),
        new THREE.Vector3(0.85, 0.1, 0),
        new THREE.Vector3(0, 1.22, 0),

        new THREE.Vector3(0, -1.12, 0),
        new THREE.Vector3(0, 1.22, 0),
      ];
      const conduitGeo = new THREE.BufferGeometry().setFromPoints(conduitSegments);
      const conduitMat = new THREE.LineBasicMaterial({
        color: crimson,
        transparent: true,
        opacity: 0.48,
      });
      disposables.push(conduitGeo, conduitMat);
      rootGroup.add(new THREE.LineSegments(conduitGeo, conduitMat));

      const packetGeo = new THREE.BoxGeometry(0.065, 0.065, 0.065);
      const packetMat = new THREE.MeshBasicMaterial({ color: crimson });
      disposables.push(packetGeo, packetMat);

      interface Packet {
        mesh: THREE.Mesh;
        x: number;
        z: number;
        speed: number;
        phase: number;
      }

      const packetTracks: Array<[number, number]> = [
        [-0.85, -0.35],
        [0.85, 0.35],
        [0, 0],
        [-0.45, 0.6],
        [0.45, -0.6],
      ];

      const packets: Packet[] = packetTracks.map(([x, z], idx) => {
        const mesh = new THREE.Mesh(packetGeo, packetMat);
        rootGroup.add(mesh);
        return {
          mesh,
          x,
          z,
          speed: 0.32 + idx * 0.055,
          phase: idx / packetTracks.length,
        };
      });

      let targetRotX = 0.22;
      let targetRotY = -0.42;

      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotX = 0.22 + ny * 0.22;
        targetRotY = -0.42 + nx * 0.32;
      };

      container.addEventListener('pointermove', handlePointerMove, { passive: true });

      const resizeObserver = new ResizeObserver((entries) => {
        if (!renderer) return;
        for (const entry of entries) {
          const w = Math.max(entry.contentRect.width, 200);
          const h = Math.max(entry.contentRect.height, 200);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      });
      resizeObserver.observe(container);

      const clock = new THREE.Clock();
      let elapsed = 0;

      const tick = () => {
        if (!isVisible || !isTabActive || !renderer) {
          frameId = null;
          return;
        }
        const delta = Math.min(clock.getDelta(), 0.05);
        elapsed += delta;

        rootGroup.rotation.y += (targetRotY + elapsed * 0.15 - rootGroup.rotation.y) * 0.06;
        rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.06;

        coreGroup.rotation.y = elapsed * 0.5;
        coreGroup.rotation.x = Math.sin(elapsed * 0.45) * 0.18;

        packets.forEach((p) => {
          const progress = (elapsed * p.speed + p.phase) % 1;
          p.mesh.position.set(p.x, -1.12 + progress * 2.34, p.z);
          const scale = Math.sin(progress * Math.PI);
          p.mesh.scale.setScalar(Math.max(0.25, scale));
        });

        renderer.render(scene, camera);
        frameId = window.requestAnimationFrame(tick);
      };

      const startLoop = () => {
        if (frameId === null && isVisible && isTabActive) {
          clock.getDelta();
          frameId = window.requestAnimationFrame(tick);
        }
      };

      const stopLoop = () => {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
          frameId = null;
        }
      };

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries.some((entry) => entry.isIntersecting);
          if (isVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(container);

      const handleVisibilityChange = () => {
        isTabActive = !document.hidden;
        if (isTabActive) {
          startLoop();
        } else {
          stopLoop();
        }
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);

      startLoop();

      return () => {
        stopLoop();
        intersectionObserver.disconnect();
        resizeObserver.disconnect();
        container.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('visibilitychange', handleVisibilityChange);

        disposables.forEach((item) => item.dispose());
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      if (renderer) {
        renderer.dispose();
      }
      onError?.();
    }
  }, [onError, variant, mode]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-hidden="true"
    />
  );
};

export default Pipeline3DCanvas;
