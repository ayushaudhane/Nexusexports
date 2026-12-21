'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Globe2, Award, HeartHandshake } from 'lucide-react';
import * as THREE from 'three';

// ── Destination Coordinates for 3D Globe (India Hub -> Destinations) ──
const exportDestinations = [
  { name: 'UAE',          lat: 25.2048,  lng: 55.2708  },
  { name: 'Iran',         lat: 35.6892,  lng: 51.3890  },
  { name: 'Saudi Arabia', lat: 24.7136,  lng: 46.6753  },
  { name: 'Oman',         lat: 23.5880,  lng: 58.3829  },
  { name: 'Kenya',        lat: -4.0435,  lng: 39.6682  },
  { name: 'South Africa', lat: -25.7479, lng: 28.2293  },
  { name: 'Nigeria',      lat: 6.5244,   lng: 3.3792   },
  { name: 'UK',           lat: 51.5074,  lng: -0.1278  },
  { name: 'USA',          lat: 40.7128,  lng: -74.0060 },
  { name: 'Canada',       lat: 49.2827,  lng: -123.1207},
  { name: 'Sri Lanka',    lat: 6.9271,   lng: 79.8612  },
  { name: 'Bhutan',       lat: 27.5142,  lng: 90.4336  },
  { name: 'China',        lat: 31.2304,  lng: 121.4737 },
  { name: 'Vietnam',      lat: 10.8231,  lng: 106.6297 },
];

const indiaHubPos = { lat: 19.0760, lng: 72.8777 };

function calcPos(lat, lng, radius = 2) {
  const phi   = (90 - lat)  * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
     radius * Math.cos(phi),
     radius * Math.sin(phi) * Math.sin(theta),
  );
}

export default function CompanyIntroSection() {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);

  // ── Three.js Interactive 3D Globe ──
  useEffect(() => {
    if (!canvasRef.current) return;

    const el = canvasRef.current;
    const W  = el.clientWidth  || 500;
    const H  = el.clientHeight || 460;

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, W / Math.max(1, H), 0.1, 1000);
    camera.position.set(0, 0.5, 5.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    } catch (e) { return; }

    const R = 2;

    // Earth Sphere
    const earthMat = new THREE.MeshPhongMaterial({
      color: 0x053d30,
      emissive: 0x021f18,
      shininess: 12,
    });
    const earth = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 64), earthMat);
    scene.add(earth);

    // Wireframe grid
    const gridLines = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.SphereGeometry(R + 0.005, 32, 32)),
      new THREE.LineBasicMaterial({ color: 0x108b6e, opacity: 0.12, transparent: true })
    );
    scene.add(gridLines);

    // Atmosphere Glow
    const atmos = new THREE.Mesh(
      new THREE.SphereGeometry(R + 0.15, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0x108b6e, transparent: true, opacity: 0.1, side: THREE.BackSide })
    );
    scene.add(atmos);

    // Land surface particle dots
    const dotGroup = new THREE.Group();
    const dotGeo   = new THREE.CircleGeometry(0.014, 6);
    for (let i = 0; i < 2200; i++) {
      const lat = (Math.random() - 0.5) * 160;
      const lng = (Math.random() - 0.5) * 360;
      const dot = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: 0x2cd9b0, side: THREE.DoubleSide }));
      dot.position.copy(calcPos(lat, lng, R + 0.012));
      dot.lookAt(0, 0, 0);
      dotGroup.add(dot);
    }
    scene.add(dotGroup);

    // India origin node (Glowing Green Hub)
    const indiaVec = calcPos(indiaHubPos.lat, indiaHubPos.lng, R + 0.025);
    const hubMesh  = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x2cd9b0 })
    );
    hubMesh.position.copy(indiaVec);
    scene.add(hubMesh);

    // Pulsing India Ring
    const hubRing = new THREE.Mesh(
      new THREE.RingGeometry(0.075, 0.14, 32),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    hubRing.position.copy(indiaVec);
    hubRing.lookAt(0, 0, 0);
    scene.add(hubRing);

    // Connecting Arcs & Destination Pins
    const arcGroup  = new THREE.Group();
    const particles = [];

    exportDestinations.forEach((dest) => {
      const destVec = calcPos(dest.lat, dest.lng, R + 0.025);

      // Amber destination node
      const pin = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b })
      );
      pin.position.copy(destVec);
      arcGroup.add(pin);

      // Outer ring for destination node
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.055, 0.085, 24),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide, transparent: true, opacity: 0.6 })
      );
      ring.position.copy(destVec);
      ring.lookAt(0, 0, 0);
      arcGroup.add(ring);

      // Quadratic Bezier export trade arc from India
      const mid = new THREE.Vector3().addVectors(indiaVec, destVec).multiplyScalar(0.5);
      const dist = indiaVec.distanceTo(destVec);
      mid.normalize().multiplyScalar(R + Math.max(0.45, dist * 0.45));

      const curve = new THREE.QuadraticBezierCurve3(indiaVec, mid, destVec);
      const pts   = curve.getPoints(50);
      const arc   = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0x2cd9b0, transparent: true, opacity: 0.65 })
      );
      arcGroup.add(arc);

      // Traveling light particle along arc
      const pMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.028, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      arcGroup.add(pMesh);
      particles.push({ mesh: pMesh, curve, progress: Math.random(), speed: 0.003 + Math.random() * 0.003 });
    });

    scene.add(arcGroup);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const dLight = new THREE.DirectionalLight(0x2cd9b0, 2.5);
    dLight.position.set(5, 4, 5);
    scene.add(dLight);

    // Drag Interaction
    let dragging = false, prevMouse = { x: 0, y: 0 }, rotY = 0.4, rotX = 0.15;
    const onDown = (e) => { dragging = true; prevMouse = { x: e.clientX, y: e.clientY }; };
    const onMove = (e) => {
      if (!dragging) return;
      rotY += (e.clientX - prevMouse.x) * 0.005;
      rotX += (e.clientY - prevMouse.y) * 0.004;
      rotX  = Math.max(-0.8, Math.min(0.8, rotX));
      prevMouse = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => { dragging = false; };

    el.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    // Animation Loop
    const rotObjs = [earth, gridLines, dotGroup, hubMesh, hubRing, arcGroup];
    const animate = () => {
      animRef.current = requestAnimationFrame(animate);
      if (!dragging) rotY += 0.0018;

      rotObjs.forEach((o) => { o.rotation.y = rotY; o.rotation.x = rotX; });

      const t = Date.now() * 0.003;
      hubRing.scale.setScalar(1 + Math.sin(t) * 0.25);

      particles.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) p.progress = 0;
        p.mesh.position.copy(p.curve.getPoint(p.progress));
      });

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!canvasRef.current) return;
      const w = canvasRef.current.clientWidth, h = canvasRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      el.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  const features = [
    {
      title: 'Global Supply Chain',
      desc: 'Direct access to farm procurement & freight logistics.',
    },
    {
      title: 'Premium Quality',
      desc: '100% sortex-cleaned, graded grains & authentic spices.',
    },
    {
      title: 'Dependable Execution',
      desc: 'Guaranteed vessel schedules & container loading.',
    },
    {
      title: 'Certified Products',
      desc: 'APEDA, FSSAI, IEC, and GST compliant.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: 3D Interactive Globe Container */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[440px] sm:h-[500px] w-full rounded-3xl overflow-hidden bg-[#063B2F] shadow-2xl border-4 border-slate-100 flex flex-col justify-between">
              
              {/* Top Bar Label */}
              <div className="p-4 sm:p-5 flex items-center justify-between bg-black/30 backdrop-blur-md border-b border-white/10 z-10">
                <div className="flex items-center space-x-2 text-[#2CD9B0] font-extrabold text-xs uppercase tracking-wider">
                  <Globe2 className="w-4 h-4 animate-spin-slow" />
                  <span>3D Export Corridor Visualizer</span>
                </div>
                <span className="text-[10px] text-amber-300 font-bold bg-amber-400/20 px-2.5 py-1 rounded-full border border-amber-400/40">
                  🇮🇳 Origin: India Hub
                </span>
              </div>

              {/* Interactive Three.js Canvas */}
              <div className="relative flex-1 w-full cursor-grab active:cursor-grabbing bg-[#03231B]">
                <canvas ref={canvasRef} className="w-full h-full block" />
              </div>

              {/* Bottom Caption */}
              <div className="p-4 sm:p-5 bg-black/40 backdrop-blur-md border-t border-white/10 z-10 flex items-center justify-between text-xs text-slate-200">
                <span>Connecting India to Key Global Destinations</span>
                <span className="text-[#2CD9B0] font-bold">Rotate 3D Globe ↗</span>
              </div>
            </div>

            {/* Floating Quality Assurance Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-4 sm:right-6 bg-[#108B6E] text-white p-4 sm:p-5 rounded-2xl shadow-xl border border-white/30 flex items-center space-x-4"
            >
              <div className="w-12 h-12 rounded-xl bg-white/20 text-white flex items-center justify-center font-bold text-xl">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-white">100%</div>
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Quality Guaranteed
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Copy & Core Values */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#108B6E] uppercase tracking-widest bg-[#108B6E]/10 px-3 py-1 rounded-full mb-3">
                <Globe2 className="w-3.5 h-3.5" />
                <span>About Nexus Exports</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-slate-900">
                Professional export partner you can trust
              </h2>
            </div>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
              Nexus International Exports is a premier Indian export enterprise specializing in premium agro-commodities including Basmati & Non-Basmati Rice, unpolished Pulses, and pure Spices. We bridge the gap between Indian agricultural producers and worldwide commercial buyers.
            </p>

            {/* Core Value Banner */}
            <div className="p-5 rounded-2xl bg-[#108B6E]/10 border border-[#108B6E]/30 flex items-start space-x-3 text-slate-900 shadow-sm">
              <HeartHandshake className="w-6 h-6 text-[#108B6E] flex-shrink-0 mt-0.5" />
              <p className="text-sm font-extrabold leading-relaxed text-slate-900">
                We believe in long term relationships with international buyers, total transparency, and honesty.
              </p>
            </div>

            {/* Feature Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {features.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-sm hover:border-[#108B6E]/40 transition-colors"
                >
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-[#108B6E] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
