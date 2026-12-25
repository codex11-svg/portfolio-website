import { useEffect, useRef } from "react";
import * as THREE from "three";

const GRID_VERTEX = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  varying float vDist;
  varying float vWave;

  void main() {
    vec3 pos = position;
    float dist = length(pos.xz);
    float wave1 = sin(pos.x * 0.28 + uTime * 0.8 + uScroll * 1.4) * 0.42;
    float wave2 = cos(pos.z * 0.22 - uTime * 0.65) * 0.35;
    float mousePull = exp(-length(pos.xz - uMouse * 8.0) * 0.16) * 0.9;
    pos.y += wave1 + wave2 + mousePull;

    vDist = dist;
    vWave = pos.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const GRID_FRAGMENT = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vDist;
  varying float vWave;

  void main() {
    float alpha = smoothstep(32.0, 6.0, vDist) * 0.42;
    float mixAmt = smoothstep(-0.6, 1.2, vWave);
    vec3 col = mix(uColorA, uColorB, mixAmt);
    gl_FragColor = vec4(col, alpha);
  }
`;

export default function ThreeBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: hasFinePointer,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, hasFinePointer ? 2 : 1.5));
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x141838, 0.032);

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 5.2, 14);
    camera.lookAt(0, -1.2, 0);

    // Lower segment count on touch devices for smooth 60fps on iOS/Android
    const segsX = hasFinePointer ? 52 : 28;
    const segsZ = hasFinePointer ? 42 : 22;
    const floorGeo = new THREE.PlaneGeometry(56, 44, segsX, segsZ);
    floorGeo.rotateX(-Math.PI / 2);

    const gridUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color("#6f7ba9") },
      uColorB: { value: new THREE.Color("#F596A8") },
    };

    const floorMat = new THREE.ShaderMaterial({
      vertexShader: GRID_VERTEX,
      fragmentShader: GRID_FRAGMENT,
      uniforms: gridUniforms,
      wireframe: true,
      transparent: true,
      depthWrite: false,
    });

    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = -4.2;
    scene.add(floorMesh);

    const ceilMesh = new THREE.Mesh(floorGeo, floorMat);
    ceilMesh.position.y = 10.5;
    ceilMesh.rotation.z = Math.PI;
    scene.add(ceilMesh);

    const particleCount = hasFinePointer ? 160 : 70;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 38;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 14 + 1;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 28 - 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf596a8,
      size: 0.14,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    const icoGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0xf596a8,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const icoLeft = new THREE.Mesh(icoGeo, icoMat);
    icoLeft.position.set(-11, 2.2, -5);
    scene.add(icoLeft);

    const torusGeo = new THREE.TorusKnotGeometry(1.5, 0.42, 64, 8);
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0xf9fcf4,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const torusRight = new THREE.Mesh(torusGeo, torusMat);
    torusRight.position.set(11.5, 1.4, -7);
    scene.add(torusRight);

    const targetMouse = new THREE.Vector2(0, 0);
    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, (-rect.top + window.innerHeight) / (rect.height + window.innerHeight))
      );
      gridUniforms.uScroll.value = progress;
    };

    if (hasFinePointer) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Prevent WebGL crash/blank box on iOS Safari memory pressure & Android GPU resets
    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    const ro = new ResizeObserver(() => {
      if (contextLost) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (contextLost || !inView) return;

      const t = prefersReduced ? 0 : clock.getElapsedTime();
      gridUniforms.uTime.value = t;
      gridUniforms.uMouse.value.lerp(targetMouse, 0.05);

      camera.position.x += (targetMouse.x * 1.6 - camera.position.x) * 0.04;
      camera.position.y += (5.2 + targetMouse.y * 0.8 - camera.position.y) * 0.04;
      camera.lookAt(0, -1.0, 0);

      icoLeft.rotation.x = t * 0.22;
      icoLeft.rotation.y = t * 0.3;
      torusRight.rotation.x = -t * 0.18;
      torusRight.rotation.y = t * 0.24;
      points.rotation.y = t * 0.025;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      if (hasFinePointer) {
        window.removeEventListener("mousemove", onMouseMove);
      }
      window.removeEventListener("scroll", onScroll);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      floorGeo.dispose();
      floorMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
