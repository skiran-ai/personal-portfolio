import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const DAY_PLATE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_151305_25ef1f45-0886-491c-a7a8-81e296402d5a.png&w=2400&q=85';
const POND_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261104_160514_d8369d6e-d8ba-4532-9751-b32e0c8aaf75.mp4';
const NIGHT_PLATE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_151304_3b7ab857-b4c2-4f5a-8d7f-e1ec429185a5.png&w=2400&q=85';
const KOI_GLB_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261104_151843_47d87652-1c40-465c-b0d6-cd94c22a9d3e.glb';

const VIDEO_ASPECT = 1276 / 720;

const smoothstep = (edge0, edge1, x) => {
  const denom = edge1 - edge0;
  if (Math.abs(denom) < 1e-5) return x >= edge1 ? 1 : 0;
  const t = Math.max(0, Math.min(1, (x - edge0) / denom));
  return t * t * (3 - 2 * t);
};

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const DESKTOP_POSES = [
  { id: 'hero', x: 0.16, y: 0.06, s: 0.62, yaw: 0.22, pitch: -0.92, roll: 0.05 },
  { id: 'about', x: -0.66, y: -0.6, s: 0.42, yaw: 0.5, pitch: 0.2, roll: -0.1 },
  { id: 'skills', x: 0.5, y: -0.5, s: 0.46, yaw: -0.35, pitch: 0.32, roll: 0.1 },
  { id: 'projects', x: 0.4, y: -0.78, s: 0.5, yaw: 0.55, pitch: -0.05, roll: 0.08 },
  { id: 'contact', x: -0.42, y: -0.42, s: 0.6, yaw: 3.0, pitch: 0.12, roll: -0.06 },
  { id: 'end', x: -0.7, y: 0.56, s: 0.48, yaw: 0.3, pitch: -0.14, roll: 0.05 },
];

const PHONE_OVERRIDES = {
  hero: { x: 0.38, y: -0.74, s: 0.34 },
  about: { x: 0.42, y: -0.72, s: 0.3 },
  skills: { x: -0.35, y: -0.74, s: 0.3 },
  projects: { x: 0.38, y: -0.74, s: 0.3 },
  contact: { x: -0.3, y: -0.76, s: 0.32 },
  end: { x: 0.3, y: -0.74, s: 0.32 },
};

export default function ThreeCanvas() {
  const dayLayerRef = useRef(null);
  const violetLayerRef = useRef(null);
  const nightLayerRef = useRef(null);
  const videoRef = useRef(null);
  const pondCanvasRef = useRef(null);
  const koiCanvasRef = useRef(null);

  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  useEffect(() => {
    let disposed = false;
    const isReduced = reducedMotion;

    const dayEl = dayLayerRef.current;
    const violetEl = violetLayerRef.current;
    const nightEl = nightLayerRef.current;
    const video = videoRef.current;
    const pondCanvas = pondCanvasRef.current;
    const koiCanvas = koiCanvasRef.current;

    // Shared pointer state across Pond Ripple Lens & Three.js Koi camera tilt
    const pointer = {
      u: 0.5,
      v: 0.5,
      tx: 0,
      ty: 0,
      inside: false,
    };

    const updatePointer = (e) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const u = Math.max(0, Math.min(1, e.clientX / w));
      const v = Math.max(0, Math.min(1, 1 - e.clientY / h));
      pointer.u = u;
      pointer.v = v;
      pointer.tx = u * 2 - 1;
      pointer.ty = v * 2 - 1;
      pointer.inside = true;
    };

    const leavePointer = () => {
      pointer.inside = false;
      pointer.tx = 0;
      pointer.ty = 0;
    };

    window.addEventListener('pointermove', updatePointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', leavePointer);

    // ------------------------------------------------------------------
    // 1. Scroll-driven Crossfades + Pond Video Optimization
    // ------------------------------------------------------------------
    let scrollY = window.scrollY || window.pageYOffset || 0;
    let lastScrollY = scrollY;
    let lastScrollStamp = performance.now();
    let scrollVelocity = 0;
    let currentToViolet = 0;

    const getScrollStops = () => {
      const h = window.innerHeight || 1;
      const y = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight || h;
      const maxScroll = Math.max(1, docHeight - h);

      const getTop = (id, fallback) => {
        const el = document.getElementById(id);
        if (!el) return fallback;
        return el.getBoundingClientRect().top + y;
      };

      const aboutTop = getTop('about', h * 0.9);
      const skillsEl = document.getElementById('skills');
      const skillsTop = skillsEl ? skillsEl.getBoundingClientRect().top + y : aboutTop + h;
      const projectsTop = getTop('projects', skillsTop + h);
      const contactTop = getTop('contact', projectsTop + h);
      const endEl = document.getElementById('end');
      const endTop = endEl ? endEl.getBoundingClientRect().top + y : maxScroll;

      return {
        h,
        y,
        maxScroll,
        endTop,
        positions: [
          0,
          aboutTop + 0.2 * h,
          skillsTop + 0.3 * h,
          projectsTop + 0.3 * h,
          contactTop + 0.2 * h,
          Math.min(endTop, maxScroll),
        ],
      };
    };

    let stops = getScrollStops();

    const applyCrossfade = () => {
      const { h, endTop, maxScroll } = stops;
      const y = window.scrollY || window.pageYOffset || 0;
      scrollY = y;

      const toViolet = smoothstep(0.15 * h, 1.05 * h, y);
      currentToViolet = toViolet;

      const nightStart = Math.max(0, Math.min(endTop - 1.1 * h, maxScroll - h * 0.85));
      const nightEnd = Math.min(endTop - 0.1 * h, maxScroll);
      const toNight = smoothstep(nightStart, Math.max(nightStart + 1, nightEnd), y);

      if (dayEl) {
        dayEl.style.opacity = String(1 - toViolet);
        dayEl.style.transform = `scale(${(1 + 0.08 * toViolet).toFixed(4)}) translateY(${(-0.06 * y).toFixed(1)}px)`;
      }
      if (violetEl) {
        violetEl.style.opacity = String(toViolet * (1 - toNight));
      }
      if (nightEl) {
        nightEl.style.opacity = String(toNight);
      }

      // Pause video decoding when scrolled past hero crossfade
      if (video && !isReduced) {
        if (toViolet < 0.999) {
          if (video.paused && video.readyState >= 2) {
            video.play().catch(() => {});
          }
        } else if (!video.paused) {
          video.pause();
        }
      }
    };

    // ------------------------------------------------------------------
    // 2. WebGL 1 Pond Hover-Ripple Lens (pondfx canvas)
    // ------------------------------------------------------------------
    let gl = null;
    let pondProgram = null;
    let pondTex = null;
    let pondBuffer = null;
    let pondUniforms = null;
    let pondScale = [1, 1];
    let videoHasPlayed = false;
    let pondReady = false;
    let pondTiltX = 0;
    let pondTiltY = 0;
    let pondPresence = 0;
    let pondTime = 0;

    const computePondScale = () => {
      if (!pondCanvas) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      pondCanvas.width = Math.max(1, Math.round(w * dpr));
      pondCanvas.height = Math.max(1, Math.round(h * dpr));
      if (gl) {
        gl.viewport(0, 0, pondCanvas.width, pondCanvas.height);
      }
      const A = w / h;
      const sx = A > VIDEO_ASPECT ? 1 : A / VIDEO_ASPECT;
      const sy = A > VIDEO_ASPECT ? VIDEO_ASPECT / A : 1;
      pondScale = [sx * 0.975, sy * 0.975];
    };

    if (!isReduced && pondCanvas && video) {
      try {
        gl = pondCanvas.getContext('webgl', { alpha: false, antialias: false }) ||
          pondCanvas.getContext('experimental-webgl', { alpha: false, antialias: false });

        const showFallbackVideo = () => {
          if (video) video.style.opacity = '1';
        };

        if (!gl) {
          showFallbackVideo();
        } else {
          const vsSource = `
            attribute vec2 position;
            varying vec2 vUv;
            void main() {
              vUv = position * 0.5 + 0.5;
              gl_Position = vec4(position, 0.0, 1.0);
            }
          `;
          const fsSource = `
            precision mediump float;
            uniform sampler2D uTex;
            uniform vec2 uScale;
            uniform vec2 uTilt;
            uniform vec2 uMouse;
            uniform float uPresence;
            uniform float uTime;
            varying vec2 vUv;

            vec2 sampleUv(vec2 uv) {
              return (uv - 0.5) * uScale + 0.5 + uTilt;
            }

            void main() {
              float dist = distance(vUv, uMouse);
              float ripple = sin(dist * 20.0 - uTime * 5.0) * 0.006;
              float strength = smoothstep(0.2, 0.0, dist) * uPresence;
              vec2 offset = normalize(vUv - uMouse + 1e-5) * ripple * strength;

              float r = texture2D(uTex, sampleUv(vUv + offset + vec2(0.005, 0.0) * strength)).r;
              float g = texture2D(uTex, sampleUv(vUv + offset)).g;
              float b = texture2D(uTex, sampleUv(vUv + offset - vec2(0.005, 0.0) * strength)).b;

              gl_FragColor = vec4(r, g, b, 1.0);
            }
          `;

          const compile = (type, src) => {
            const sh = gl.createShader(type);
            gl.shaderSource(sh, src);
            gl.compileShader(sh);
            if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
              gl.deleteShader(sh);
              return null;
            }
            return sh;
          };

          const vs = compile(gl.VERTEX_SHADER, vsSource);
          const fs = compile(gl.FRAGMENT_SHADER, fsSource);
          if (vs && fs) {
            pondProgram = gl.createProgram();
            gl.attachShader(pondProgram, vs);
            gl.attachShader(pondProgram, fs);
            gl.linkProgram(pondProgram);

            if (!gl.getProgramParameter(pondProgram, gl.LINK_STATUS)) {
              pondProgram = null;
              showFallbackVideo();
            } else {
              gl.useProgram(pondProgram);
              pondBuffer = gl.createBuffer();
              gl.bindBuffer(gl.ARRAY_BUFFER, pondBuffer);
              gl.bufferData(
                gl.ARRAY_BUFFER,
                new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
                gl.STATIC_DRAW
              );
              const posLoc = gl.getAttribLocation(pondProgram, 'position');
              gl.enableVertexAttribArray(posLoc);
              gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

              pondTex = gl.createTexture();
              gl.bindTexture(gl.TEXTURE_2D, pondTex);
              gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

              pondUniforms = {
                tex: gl.getUniformLocation(pondProgram, 'uTex'),
                scale: gl.getUniformLocation(pondProgram, 'uScale'),
                tilt: gl.getUniformLocation(pondProgram, 'uTilt'),
                mouse: gl.getUniformLocation(pondProgram, 'uMouse'),
                presence: gl.getUniformLocation(pondProgram, 'uPresence'),
                time: gl.getUniformLocation(pondProgram, 'uTime'),
              };
              pondReady = true;
              computePondScale();
            }
          } else {
            showFallbackVideo();
          }
        }
      } catch {
        if (video) video.style.opacity = '1';
      }
    }

    const handleVideoPlaying = () => {
      videoHasPlayed = true;
      if (pondCanvas && pondReady) {
        pondCanvas.style.opacity = '1';
      }
    };

    const handleVideoCanPlay = () => {
      if (!isReduced && currentToViolet < 0.999 && video?.paused) {
        video.play().catch(() => {});
      }
    };

    if (video && !isReduced) {
      video.addEventListener('playing', handleVideoPlaying);
      video.addEventListener('canplay', handleVideoCanPlay);
      video.play().catch(() => {});
    }

    // ------------------------------------------------------------------
    // 3. 3D Crystal Koi Fish (Three.js + GLTFLoader + Swim Shader)
    // ------------------------------------------------------------------
    let koiRenderer = null;
    let koiScene = null;
    let koiCamera = null;
    let koiPMREM = null;
    let koiEnvRT = null;
    let koiRig = null;
    let koiBody = null;
    let koiMaterials = [];
    let koiGeometries = [];
    let fh = 2 * Math.tan((15 * Math.PI) / 180) * 10;
    let fw = fh * ((window.innerWidth || 1) / (window.innerHeight || 1));

    const swimUniforms = {
      uSwimTime: { value: 0 },
      uSwimFreq: { value: 5.2 },
      uSwimSpeed: { value: 6.5 },
      uSwimAmp: { value: 0.075 },
    };

    const currentPose = { ...DESKTOP_POSES[0] };

    const getTargetPose = (yPos) => {
      const w = window.innerWidth || 1;
      const isPhone = w <= 820;
      const poses = DESKTOP_POSES.map((p) =>
        isPhone && PHONE_OVERRIDES[p.id] ? { ...p, ...PHONE_OVERRIDES[p.id] } : p
      );
      const pts = stops.positions;

      if (yPos <= pts[0]) return poses[0];
      const last = poses.length - 1;
      if (yPos >= pts[last]) return poses[last];

      for (let i = 0; i < last; i++) {
        if (yPos >= pts[i] && yPos <= pts[i + 1]) {
          const span = Math.max(1, pts[i + 1] - pts[i]);
          const t = easeInOutCubic((yPos - pts[i]) / span);
          const a = poses[i];
          const b = poses[i + 1];
          return {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t,
            s: a.s + (b.s - a.s) * t,
            yaw: a.yaw + (b.yaw - a.yaw) * t,
            pitch: a.pitch + (b.pitch - a.pitch) * t,
            roll: a.roll + (b.roll - a.roll) * t,
          };
        }
      }
      return poses[0];
    };

    const renderKoiOnce = () => {
      if (!koiRenderer || !koiScene || !koiCamera) return;
      if (koiRig && koiBody) {
        const target = getTargetPose(scrollY);
        currentPose.x = target.x;
        currentPose.y = target.y;
        currentPose.s = target.s;
        currentPose.yaw = target.yaw;
        currentPose.pitch = target.pitch;
        currentPose.roll = target.roll;

        koiRig.position.set(currentPose.x * (fw / 2), currentPose.y * (fh / 2), 0);
        koiRig.rotation.set(currentPose.roll, currentPose.yaw, currentPose.pitch, 'XYZ');
        const scale = currentPose.s * fh;
        koiBody.scale.set(scale, scale, scale);
      }
      koiRenderer.render(koiScene, koiCamera);
    };

    if (koiCanvas) {
      try {
        const w = window.innerWidth || 1;
        const h = window.innerHeight || 1;

        koiRenderer = new THREE.WebGLRenderer({
          canvas: koiCanvas,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
        koiRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        koiRenderer.setSize(w, h, false);
        koiRenderer.outputColorSpace = THREE.SRGBColorSpace;
        koiRenderer.toneMapping = THREE.ACESFilmicToneMapping;
        koiRenderer.toneMappingExposure = 0.95;

        koiScene = new THREE.Scene();
        koiPMREM = new THREE.PMREMGenerator(koiRenderer);
        const roomEnv = new RoomEnvironment();
        koiEnvRT = koiPMREM.fromScene(roomEnv, 0.04);
        koiScene.environment = koiEnvRT.texture;
        roomEnv.dispose();

        const hemi = new THREE.HemisphereLight(0xc6b2ff, 0x2a1c80, 0.7);
        const keyLight = new THREE.DirectionalLight(0xffc8f0, 1.6);
        keyLight.position.set(3, 5, 6);
        const rimLight = new THREE.DirectionalLight(0x8c7bff, 2.8);
        rimLight.position.set(-5, -1, -4);
        koiScene.add(hemi, keyLight, rimLight);

        koiCamera = new THREE.PerspectiveCamera(30, w / h, 0.1, 100);
        koiCamera.position.set(0, 0, 10);
        koiCamera.lookAt(0, 0, 0);

        fh = 2 * Math.tan((15 * Math.PI) / 180) * 10;
        fw = fh * (w / h);

        koiRig = new THREE.Group();
        koiBody = new THREE.Group();
        koiRig.add(koiBody);
        koiScene.add(koiRig);

        const loader = new GLTFLoader();
        loader.setCrossOrigin('anonymous');
        loader.load(
          KOI_GLB_URL,
          (gltf) => {
            if (disposed || !koiBody) return;

            gltf.scene.updateMatrixWorld(true);
            const rawMeshes = [];
            gltf.scene.traverse((obj) => {
              if (obj.isMesh && obj.geometry) {
                rawMeshes.push(obj);
              }
            });

            if (!rawMeshes.length) return;

            // Compute combined bounding box after baking world matrices
            const bakedEntries = rawMeshes.map((m) => {
              const g = m.geometry.clone();
              g.applyMatrix4(m.matrixWorld);
              return { geometry: g, origMat: Array.isArray(m.material) ? m.material[0] : m.material };
            });

            const box = new THREE.Box3();
            bakedEntries.forEach(({ geometry }) => {
              geometry.computeBoundingBox();
              if (geometry.boundingBox) box.union(geometry.boundingBox);
            });

            const size = new THREE.Vector3();
            box.getSize(size);

            // Rotate longest axis to +X, then 180° around Y so nose points +X
            const orientMatrix = new THREE.Matrix4();
            if (size.z >= size.x && size.z >= size.y) {
              orientMatrix.makeRotationY(Math.PI / 2);
            } else if (size.y >= size.x && size.y >= size.z) {
              orientMatrix.makeRotationZ(-Math.PI / 2);
            }
            const flipY = new THREE.Matrix4().makeRotationY(Math.PI);
            orientMatrix.premultiply(flipY);

            const normBox = new THREE.Box3();
            bakedEntries.forEach(({ geometry }) => {
              geometry.applyMatrix4(orientMatrix);
              geometry.computeBoundingBox();
              if (geometry.boundingBox) normBox.union(geometry.boundingBox);
            });

            const center = new THREE.Vector3();
            const normSize = new THREE.Vector3();
            normBox.getCenter(center);
            normBox.getSize(normSize);
            const maxLen = Math.max(normSize.x, normSize.y, normSize.z, 1e-4);
            const invScale = 1 / maxLen;

            bakedEntries.forEach(({ geometry, origMat }) => {
              geometry.translate(-center.x, -center.y, -center.z);
              geometry.scale(invScale, invScale, invScale);
              geometry.computeVertexNormals();
              koiGeometries.push(geometry);

              const baseMap = origMat?.map || null;
              if (baseMap) {
                baseMap.colorSpace = THREE.SRGBColorSpace;
              }

              const crystalMat = new THREE.MeshPhysicalMaterial({
                color: baseMap ? 0xc9b4ff : 0xb8a4ff,
                map: baseMap,
                roughness: 0.18,
                metalness: 0.15,
                clearcoat: 1.0,
                clearcoatRoughness: 0.1,
                iridescence: 0.85,
                iridescenceIOR: 1.4,
                iridescenceThicknessRange: [260, 700],
                emissive: new THREE.Color(0x7a46ff),
                emissiveMap: baseMap,
                emissiveIntensity: 0.55,
                sheen: 0.25,
                sheenColor: new THREE.Color(0xff9ce6),
                transparent: true,
                opacity: 0.95,
                envMapIntensity: 0.75,
                side: THREE.DoubleSide,
              });

              crystalMat.onBeforeCompile = (shader) => {
                shader.uniforms.uSwimTime = swimUniforms.uSwimTime;
                shader.uniforms.uSwimFreq = swimUniforms.uSwimFreq;
                shader.uniforms.uSwimSpeed = swimUniforms.uSwimSpeed;
                shader.uniforms.uSwimAmp = swimUniforms.uSwimAmp;

                shader.vertexShader = shader.vertexShader
                  .replace(
                    '#include <common>',
                    `#include <common>
                    uniform float uSwimTime;
                    uniform float uSwimFreq;
                    uniform float uSwimSpeed;
                    uniform float uSwimAmp;`
                  )
                  .replace(
                    '#include <begin_vertex>',
                    `#include <begin_vertex>
                    float swimTail = clamp((0.32 - transformed.x) / 0.82, 0.0, 1.0);
                    transformed.z += sin(transformed.x * uSwimFreq - uSwimTime * uSwimSpeed) * uSwimAmp * (0.15 + 1.6 * swimTail * swimTail);
                    transformed.y += cos(transformed.x * uSwimFreq * 0.5 - uSwimTime * uSwimSpeed * 0.5) * uSwimAmp * 0.12 * swimTail;`
                  );
              };
              crystalMat.needsUpdate = true;
              koiMaterials.push(crystalMat);

              const mesh = new THREE.Mesh(geometry, crystalMat);
              koiBody.add(mesh);
            });

            if (isReduced) {
              renderKoiOnce();
            }
          },
          undefined,
          () => {
            // Network/CORS failure fallback: background pond & gradient scene remain active
          }
        );
      } catch {
        koiRenderer = null;
      }
    }

    // ------------------------------------------------------------------
    // 4. Resize & Scroll Listeners + Main Animation Loop
    // ------------------------------------------------------------------
    const handleScroll = () => {
      const now = performance.now();
      const y = window.scrollY || window.pageYOffset || 0;
      const dtScroll = Math.max(1, now - lastScrollStamp) / 1000;
      const instantVel = (y - lastScrollY) / dtScroll;
      scrollVelocity += (instantVel - scrollVelocity) * 0.1;
      lastScrollY = y;
      lastScrollStamp = now;

      stops = getScrollStops();
      applyCrossfade();
      if (isReduced) {
        renderKoiOnce();
      }
    };

    const handleResize = () => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      stops = getScrollStops();
      computePondScale();
      applyCrossfade();

      if (koiRenderer && koiCamera) {
        koiCamera.aspect = w / h;
        koiCamera.updateProjectionMatrix();
        koiRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        koiRenderer.setSize(w, h, false);
        fh = 2 * Math.tan((15 * Math.PI) / 180) * 10;
        fw = fh * (w / h);
      }

      if (isReduced) {
        renderKoiOnce();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            stops = getScrollStops();
            applyCrossfade();
          })
        : null;
    if (resizeObserver && document.body) {
      resizeObserver.observe(document.body);
    }

    applyCrossfade();

    let rafId = 0;
    let prevFrameTime = performance.now();
    const startStamp = prevFrameTime;

    const tick = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(tick);
      if (document.hidden) {
        prevFrameTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevFrameTime) / 1000));
      prevFrameTime = now;
      const elapsed = (now - startStamp) / 1000;

      // Decay scroll velocity gently when stationary
      if (now - lastScrollStamp > 80) {
        scrollVelocity *= Math.max(0, 1 - dt * 5);
      }

      // Draw WebGL pond ripple lens when ready and visible
      if (pondReady && gl && pondProgram && video && videoHasPlayed && !video.paused && video.readyState >= 2) {
        pondTime += dt;
        const kPresence = 1 - Math.exp(-6 * dt);
        pondPresence += ((pointer.inside ? 1 : 0) - pondPresence) * kPresence;

        const kTilt = 1 - Math.exp(-dt / 0.1);
        pondTiltX += (pointer.tx - pondTiltX) * kTilt;
        pondTiltY += (pointer.ty - pondTiltY) * kTilt;

        gl.useProgram(pondProgram);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, pondTex);
        try {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
          gl.uniform1i(pondUniforms.tex, 0);
          gl.uniform2f(pondUniforms.scale, pondScale[0], pondScale[1]);
          gl.uniform2f(pondUniforms.tilt, pondTiltX * 0.009 * pondScale[0], pondTiltY * 0.009 * pondScale[1]);
          gl.uniform2f(pondUniforms.mouse, pointer.u, pointer.v);
          gl.uniform1f(pondUniforms.presence, pondPresence);
          gl.uniform1f(pondUniforms.time, pondTime);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        } catch {
          // Ignore transient frame upload issues
        }
      }

      // Animate & render 3D crystal koi
      if (koiRenderer && koiScene && koiCamera) {
        const speedUp = Math.min(Math.abs(scrollVelocity) / 1800, 1.4);
        swimUniforms.uSwimTime.value += dt * (1 + speedUp);
        swimUniforms.uSwimAmp.value = 0.07 + 0.03 * speedUp;

        if (koiRig && koiBody) {
          const target = getTargetPose(scrollY);
          const kPose = 1 - Math.exp(-3.2 * dt);
          currentPose.x += (target.x - currentPose.x) * kPose;
          currentPose.y += (target.y - currentPose.y) * kPose;
          currentPose.s += (target.s - currentPose.s) * kPose;
          currentPose.yaw += (target.yaw - currentPose.yaw) * kPose;
          currentPose.pitch += (target.pitch - currentPose.pitch) * kPose;
          currentPose.roll += (target.roll - currentPose.roll) * kPose;

          const bob = Math.sin(0.9 * elapsed) * 0.018;
          koiRig.position.set(currentPose.x * (fw / 2), (currentPose.y + bob) * (fh / 2), 0);
          koiRig.rotation.set(
            currentPose.roll + Math.sin(0.7 * elapsed) * 0.04,
            currentPose.yaw + Math.sin(0.5 * elapsed) * 0.06,
            currentPose.pitch,
            'XYZ'
          );
          const scale = currentPose.s * fh;
          koiBody.scale.set(scale, scale, scale);
        }

        const kCam = 1 - Math.exp(-dt / 0.1);
        koiCamera.rotation.y += (-pointer.tx * 0.01745 - koiCamera.rotation.y) * kCam;
        koiCamera.rotation.x += (pointer.ty * 0.01745 - koiCamera.rotation.x) * kCam;

        koiRenderer.render(koiScene, koiCamera);
      }
    };

    if (!isReduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', updatePointer);
      document.documentElement.removeEventListener('pointerleave', leavePointer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();

      if (video) {
        video.removeEventListener('playing', handleVideoPlaying);
        video.removeEventListener('canplay', handleVideoCanPlay);
        video.pause();
      }

      if (gl) {
        if (pondTex) gl.deleteTexture(pondTex);
        if (pondBuffer) gl.deleteBuffer(pondBuffer);
        if (pondProgram) gl.deleteProgram(pondProgram);
      }

      koiGeometries.forEach((g) => g.dispose());
      koiMaterials.forEach((m) => m.dispose());
      if (koiEnvRT) koiEnvRT.dispose();
      if (koiPMREM) koiPMREM.dispose();
      if (koiRenderer) koiRenderer.dispose();
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Layer 1: Day Lotus Pond Plate + Hidden Looping Video + WebGL Ripple Lens */}
      <div
        ref={dayLayerRef}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("${DAY_PLATE_URL}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'opacity, transform',
        }}
      >
        <video
          ref={videoRef}
          src={reducedMotion ? undefined : POND_VIDEO_URL}
          muted
          loop
          playsInline
          autoPlay={!reducedMotion}
          preload="auto"
          crossOrigin="anonymous"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0,
            transition: 'opacity 1.2s ease',
          }}
        />
        <canvas
          id="pondfx"
          ref={pondCanvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            display: 'block',
            opacity: 0,
            transition: 'opacity 1.2s ease',
          }}
        />
        {/* Gentle contrast veil on left text zone while preserving lotus pond clarity */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(13, 8, 48, 0.68) 0%, rgba(13, 8, 48, 0.36) 52%, rgba(13, 8, 48, 0.14) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Layer 2: Deep Violet Gradient (Middle Sections) */}
      <div
        ref={violetLayerRef}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #160c40 0%, #0f0832 50%, #0b0626 100%)',
          opacity: 0,
        }}
      />

      {/* Layer 3: Night Lotus Pond Plate (Footer / CTA) */}
      <div
        ref={nightLayerRef}
        className="nl-night-layer"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("${NIGHT_PLATE_URL}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0,
        }}
      />

      {/* Layer 4: 3D Crystal Koi Fish Canvas (Three.js) */}
      <canvas
        ref={koiCanvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
    </div>
  );
}
