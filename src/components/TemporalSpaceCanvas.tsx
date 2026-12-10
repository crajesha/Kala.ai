import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _vec3 = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _mat4 = new THREE.Matrix4();
const _scale = new THREE.Vector3(1, 1, 1);

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const TemporalSpaceCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06070a, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 11.5);

    // Mandatory studio environment reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Warm key light + cool hemisphere fill
    const hemiLight = new THREE.HemisphereLight(0x9ec5ff, 0x090c14, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.35);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 0.9);
    rimLight.position.set(-7, -4, -6);
    scene.add(rimLight);

    // Composite 3D temporal gyroscope architecture
    const temporalRig = new THREE.Group();
    scene.add(temporalRig);

    const darkTitaniumMat = new THREE.MeshStandardMaterial({
      color: 0x162235,
      metalness: 0.85,
      roughness: 0.28,
    });

    const cyanAccentMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0891b2,
      emissiveIntensity: 0.45,
      metalness: 0.4,
      roughness: 0.3,
    });

    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0x785d12,
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.22,
    });

    // Outer 24-hour ecliptic torus
    const outerRingGeo = new THREE.TorusGeometry(4.4, 0.018, 12, 120);
    const outerRing = new THREE.Mesh(outerRingGeo, darkTitaniumMat);
    outerRing.rotation.x = Math.PI * 0.38;
    outerRing.rotation.y = Math.PI * 0.08;
    temporalRig.add(outerRing);

    // Mid meridian torus
    const midRingGeo = new THREE.TorusGeometry(3.45, 0.014, 12, 100);
    const midRing = new THREE.Mesh(midRingGeo, cyanAccentMat);
    midRing.rotation.x = -Math.PI * 0.28;
    midRing.rotation.z = Math.PI * 0.14;
    temporalRig.add(midRing);

    // Inner precision calibration ring
    const innerRingGeo = new THREE.TorusGeometry(2.35, 0.012, 10, 80);
    const innerRing = new THREE.Mesh(innerRingGeo, goldAccentMat);
    innerRing.rotation.y = Math.PI * 0.24;
    innerRing.rotation.x = Math.PI * 0.16;
    temporalRig.add(innerRing);

    // 24 Instanced temporal nodes around outer orbital horizon
    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
    const hourNodes = new THREE.InstancedMesh(nodeGeo, cyanAccentMat, 24);
    hourNodes.frustumCulled = false;
    for (let i = 0; i < 24; i++) {
      const theta = (i / 24) * Math.PI * 2;
      _vec3.set(Math.cos(theta) * 4.4, Math.sin(theta) * 4.4, 0);
      _quat.identity();
      _mat4.compose(_vec3, _quat, _scale);
      hourNodes.setMatrixAt(i, _mat4);
    }
    hourNodes.instanceMatrix.needsUpdate = true;
    hourNodes.computeBoundingSphere();
    outerRing.add(hourNodes);

    // Subtle field of distant temporal coordinates (InstancedMesh > 20 items)
    const starCount = 140;
    const starGeo = new THREE.SphereGeometry(0.022, 6, 6);
    const starMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      emissive: 0x1e293b,
      emissiveIntensity: 0.4,
      roughness: 0.6,
      metalness: 0.2,
    });
    const starField = new THREE.InstancedMesh(starGeo, starMat, starCount);
    starField.frustumCulled = false;

    for (let i = 0; i < starCount; i++) {
      const r = 5.2 + ((i * 37) % 45) * 0.14;
      const phi = (i * 2.39996) % (Math.PI * 2);
      const y = (((i * 19) % 100) / 100 - 0.5) * 7.5;
      const s = 0.6 + ((i * 13) % 10) * 0.08;
      _vec3.set(Math.cos(phi) * r, y, Math.sin(phi) * r - 2.5);
      _quat.identity();
      const tmpScale = new THREE.Vector3(s, s, s);
      _mat4.compose(_vec3, _quat, tmpScale);
      starField.setMatrixAt(i, _mat4);
    }
    starField.instanceMatrix.needsUpdate = true;
    starField.computeBoundingSphere();
    scene.add(starField);

    // Pre-compile shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let contextLost = false;
    const clock = new THREE.Clock();

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
    };

    const handleContextRestored = () => {
      contextLost = false;
      tick();
    };

    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const afterDraw = (cb: () => void) => {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (typeof gl.fenceSync === 'function') {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed || contextLost) return;
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 80);
            }
          };
          frameId = window.setTimeout(poll, 5);
          return;
        }
      } catch {
        // fallback below
      }
      frameId = window.setTimeout(cb, 80);
    };

    const renderFrame = (delta: number) => {
      if (!prefersReducedMotion) {
        outerRing.rotation.z += delta * 0.035;
        midRing.rotation.y += delta * 0.045;
        innerRing.rotation.z -= delta * 0.06;
        starField.rotation.y += delta * 0.012;
      }
      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed || contextLost) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      renderFrame(delta);

      if (prefersReducedMotion) return; // Render once cleanly for reduced motion
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    const handleResize = () => {
      if (!mount || disposed) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      outerRingGeo.dispose();
      midRingGeo.dispose();
      innerRingGeo.dispose();
      nodeGeo.dispose();
      starGeo.dispose();
      darkTitaniumMat.dispose();
      cyanAccentMat.dispose();
      goldAccentMat.dispose();
      starMat.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.08),transparent_60%)]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-75"
    />
  );
};
