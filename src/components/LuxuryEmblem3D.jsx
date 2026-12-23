import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * LuxuryEmblem3D — Subtle, GPU-light interactive Three.js sculpture.
 * Unified NIVRITTI showcase switching between:
 * - "gold": Antique-gold temple lotus medallion framed by orbit rings
 * - "diamond": Faceted heirloom diamond octahedron under warm antique lighting
 *
 * Gracefully falls back to a refined 2D crest if WebGL is unavailable.
 */
export default function LuxuryEmblem3D({ variant = 'gold', height = 340 }) {
  const mountRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    let animationId;
    let handleResize;
    let handlePointerMove;

    try {
      const width = container.clientWidth || 340;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.z = 5.4;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const isDiamond = variant === 'diamond';

      // Refined lighting rig
      const ambient = new THREE.AmbientLight(0xfff3d8, 0.95);
      scene.add(ambient);

      const keyLight = new THREE.PointLight(isDiamond ? 0xffffff : 0xffd98a, 3.2, 20);
      keyLight.position.set(3.8, 3.2, 4.5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xc6a15b, 2.2, 18);
      rimLight.position.set(-4.2, -2.5, 2.8);
      scene.add(rimLight);

      if (isDiamond) {
        // Faceted Diamond Octahedron Core
        const coreGeo = new THREE.OctahedronGeometry(1.18, 0);
        const coreMat = new THREE.MeshPhysicalMaterial({
          color: 0xeaf1ff,
          metalness: 0.18,
          roughness: 0.08,
          reflectivity: 1,
          clearcoat: 1,
          clearcoatRoughness: 0.05,
        });
        const core = new THREE.Mesh(coreGeo, coreMat);
        core.scale.set(0.92, 1.18, 0.92);
        group.add(core);

        // Wireframe architectural facets
        const wireGeo = new THREE.EdgesGeometry(coreGeo);
        const wireMat = new THREE.LineBasicMaterial({
          color: 0xc6a15b,
          transparent: true,
          opacity: 0.62,
        });
        const wire = new THREE.LineSegments(wireGeo, wireMat);
        wire.scale.set(0.96, 1.22, 0.96);
        group.add(wire);

        // Two tilted antique gold orbital rings
        const ringMat = new THREE.MeshStandardMaterial({
          color: 0xc6a15b,
          metalness: 0.9,
          roughness: 0.24,
        });
        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.022, 16, 100), ringMat);
        ring1.rotation.x = Math.PI / 3;
        group.add(ring1);

        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.015, 16, 100), ringMat);
        ring2.rotation.y = Math.PI / 4;
        ring2.rotation.x = -Math.PI / 5;
        group.add(ring2);
      } else {
        // Antique Gold Temple Medallion & Lotus Petals
        const goldMat = new THREE.MeshStandardMaterial({
          color: 0xc6a15b,
          metalness: 0.88,
          roughness: 0.28,
        });
        const rubyMat = new THREE.MeshStandardMaterial({
          color: 0x6e142f,
          metalness: 0.35,
          roughness: 0.18,
          emissive: 0x2b0915,
          emissiveIntensity: 0.35,
        });

        // Outer Temple Torus Frame
        const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.055, 18, 96), goldMat);
        group.add(outerRing);

        const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.032, 16, 80), goldMat);
        group.add(innerRing);

        // 12 radial lotus petals
        const petalGeo = new THREE.ConeGeometry(0.19, 0.62, 6);
        for (let i = 0; i < 12; i += 1) {
          const angle = (i / 12) * Math.PI * 2;
          const petal = new THREE.Mesh(petalGeo, goldMat);
          petal.position.set(Math.cos(angle) * 1.15, Math.sin(angle) * 1.15, 0);
          petal.rotation.z = angle - Math.PI / 2;
          group.add(petal);
        }

        // Beaded coin border spheres (inspired by Kasula Peru)
        const beadGeo = new THREE.SphereGeometry(0.068, 12, 12);
        for (let i = 0; i < 24; i += 1) {
          const angle = (i / 24) * Math.PI * 2;
          const bead = new THREE.Mesh(beadGeo, goldMat);
          bead.position.set(Math.cos(angle) * 1.52, Math.sin(angle) * 1.52, 0.08);
          group.add(bead);
        }

        // Central kemp ruby cabochon
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 1), rubyMat);
        gem.scale.set(1, 1, 0.55);
        group.add(gem);

        // Delicate outer halo ring
        const halo = new THREE.Mesh(
          new THREE.TorusGeometry(1.92, 0.015, 12, 100),
          new THREE.MeshStandardMaterial({
            color: 0xe3c888,
            metalness: 0.9,
            roughness: 0.25,
          })
        );
        halo.rotation.x = Math.PI / 2.6;
        group.add(halo);
      }

      // Subtle floating dust particles
      const particleCount = 60;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 6.5;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 3.0;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: isDiamond ? 0xfaf5eb : 0xc6a15b,
        size: 0.04,
        transparent: true,
        opacity: 0.65,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      // Gentle pointer-reactive parallax tilt
      let targetX = 0;
      let targetY = 0;
      handlePointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetX = ny * 0.28;
        targetY = nx * 0.36;
      };
      container.addEventListener('pointermove', handlePointerMove);

      handleResize = () => {
        const w = container.clientWidth || 340;
        camera.aspect = w / height;
        camera.updateProjectionMatrix();
        renderer.setSize(w, height);
      };
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      const animate = () => {
        animationId = window.requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        group.rotation.y += (t * 0.32 + targetY - group.rotation.y) * 0.04;
        group.rotation.x += (Math.sin(t * 0.45) * 0.14 + targetX - group.rotation.x) * 0.04;
        group.position.y = Math.sin(t * 0.8) * 0.08;
        particles.rotation.y = t * 0.035;
        renderer.render(scene, camera);
      };
      animate();
    } catch {
      setWebglFailed(true);
    }

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (handlePointerMove && container) {
        container.removeEventListener('pointermove', handlePointerMove);
      }
      if (renderer) {
        renderer.dispose();
      }
    };
  }, [variant, height]);

  if (webglFailed) {
    return (
      <div className={`emblem-fallback ${variant === 'diamond' ? 'diamond' : 'gold'}`} style={{ height }}>
        <div className="fallback-ring" />
        <span>NIVRITTI</span>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="emblem-3d-canvas"
      style={{ height: `${height}px` }}
      aria-label={
        variant === 'diamond'
          ? 'Interactive 3D royal diamond prism showcase'
          : 'Interactive 3D antique gold temple lotus medallion'
      }
    />
  );
}
