import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ORIGIN_INDIA, TRADE_DESTINATIONS, type TradeRoute } from '../../data/tradeRoutes';
import { Globe, MapPin, Compass, ShieldCheck } from 'lucide-react';

export const InteractiveGlobe: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeGroupRef = useRef<THREE.Group | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<TradeRoute | null>(TRADE_DESTINATIONS[0]);
  const [isRotating, setIsRotating] = useState(false);
  const [webGLError, setWebGLError] = useState(false);

  const handleCenterGujarat = () => {
    setIsRotating(false);
    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.x = 0.40;
      globeGroupRef.current.rotation.y = -2.788;
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Detect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsRotating(false);
    }

    let width = container.clientWidth;
    let height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 240;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);
    } catch {
      setWebGLError(true);
      return;
    }

    // Globe Group
    const globeGroup = new THREE.Group();
    // Center directly on Gujarat, India
    globeGroup.rotation.x = 0.40;
    globeGroup.rotation.y = -2.788;
    globeGroupRef.current = globeGroup;
    scene.add(globeGroup);

    const GLOBE_RADIUS = 75;

    // 1. Base Sphere (Deep Navy)
    const sphereGeometry = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const sphereMaterial = new THREE.MeshPhongMaterial({
      color: 0x102a43,
      emissive: 0x071524,
      shininess: 25,
      specular: 0x244260,
      transparent: true,
      opacity: 0.95,
    });
    const baseSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    globeGroup.add(baseSphere);

    // 2. Wireframe / Latitude-Longitude Grid
    const wireframeGeometry = new THREE.SphereGeometry(GLOBE_RADIUS + 0.5, 24, 24);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x224970,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const wireframeSphere = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    globeGroup.add(wireframeSphere);

    // Helper: Lat/Lng to 3D Cartesian coordinates
    const latLngToVector3 = (lat: number, lng: number, radius: number): THREE.Vector3 => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    // 3. India Origin Marker (Gold & Pulsing)
    const originPos = latLngToVector3(ORIGIN_INDIA.lat, ORIGIN_INDIA.lng, GLOBE_RADIUS);
    const originMarkerGeo = new THREE.SphereGeometry(2.5, 16, 16);
    const originMarkerMat = new THREE.MeshBasicMaterial({ color: 0xd6a65d });
    const originMesh = new THREE.Mesh(originMarkerGeo, originMarkerMat);
    originMesh.position.copy(originPos);
    globeGroup.add(originMesh);

    // Outer glow ring for India
    const originRingGeo = new THREE.RingGeometry(3, 4.5, 32);
    const originRingMat = new THREE.MeshBasicMaterial({
      color: 0xd6a65d,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
    });
    const originRing = new THREE.Mesh(originRingGeo, originRingMat);
    originRing.position.copy(originPos.clone().multiplyScalar(1.02));
    originRing.lookAt(originPos.clone().multiplyScalar(2));
    globeGroup.add(originRing);

    // 4. Destination Markers & Arcs
    const destinationMeshes: THREE.Mesh[] = [];
    TRADE_DESTINATIONS.forEach((route) => {
      const destPos = latLngToVector3(route.lat, route.lng, GLOBE_RADIUS);

      // Marker
      const destGeo = new THREE.SphereGeometry(1.6, 16, 16);
      const destMat = new THREE.MeshBasicMaterial({ color: 0x356859 });
      const destMesh = new THREE.Mesh(destGeo, destMat);
      destMesh.position.copy(destPos);
      destMesh.userData = { route };
      globeGroup.add(destMesh);
      destinationMeshes.push(destMesh);

      // Curved Arc from India to Destination
      const midPoint = new THREE.Vector3()
        .addVectors(originPos, destPos)
        .multiplyScalar(0.5);
      // Lift the midpoint higher than the surface for a parabolic ballistic trajectory
      const distance = originPos.distanceTo(destPos);
      midPoint.setLength(GLOBE_RADIUS + distance * 0.35);

      const curve = new THREE.QuadraticBezierCurve3(originPos, midPoint, destPos);
      const points = curve.getPoints(50);
      const arcGeometry = new THREE.BufferGeometry().setFromPoints(points);
      const arcMaterial = new THREE.LineBasicMaterial({
        color: 0xd6a65d,
        transparent: true,
        opacity: 0.65,
        linewidth: 2,
      });
      const arcLine = new THREE.Line(arcGeometry, arcMaterial);
      globeGroup.add(arcLine);
    });

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0xd6a65d, 1.2);
    directionalLight1.position.set(150, 100, 100);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0x224970, 0.9);
    directionalLight2.position.set(-150, -100, -100);
    scene.add(directionalLight2);

    // Mouse Interaction for Drag Rotation
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const deltaX = clientX - previousMousePosition.x;
      const deltaY = clientY - previousMousePosition.y;

      globeGroup.rotation.y += deltaX * 0.005;
      globeGroup.rotation.x += deltaY * 0.005;
      globeGroup.rotation.x = Math.max(-1, Math.min(1, globeGroup.rotation.x));

      previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onPointerDown);
    domElement.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    domElement.addEventListener('touchstart', onPointerDown, { passive: true });
    domElement.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // Animation Loop
    let animationFrameId: number;
    let pulseScale = 1;
    let pulseForward = true;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Pulse India origin marker ring
      if (pulseForward) {
        pulseScale += 0.008;
        if (pulseScale > 1.3) pulseForward = false;
      } else {
        pulseScale -= 0.008;
        if (pulseScale < 1.0) pulseForward = true;
      }
      originRing.scale.set(pulseScale, pulseScale, 1);

      // Auto-rotate globe if not dragging and not disabled
      if (isRotating && !isDragging && !prefersReducedMotion) {
        globeGroup.rotation.y += 0.0018;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', onPointerDown);
      domElement.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      domElement.removeEventListener('touchstart', onPointerDown);
      domElement.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);

      // Dispose Three.js objects
      sphereGeometry.dispose();
      sphereMaterial.dispose();
      wireframeGeometry.dispose();
      wireframeMaterial.dispose();
      originMarkerGeo.dispose();
      originMarkerMat.dispose();
      renderer.dispose();
      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }
    };
  }, [isRotating]);

  return (
    <div className="relative w-full bg-[#102A43] text-white rounded-3xl overflow-hidden shadow-2xl border border-[#1e3a5f]">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#1b3d5f,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
        {/* Globe Visualization Canvas */}
        <div className="lg:col-span-7 relative flex flex-col justify-between p-6 sm:p-8 min-h-[420px] lg:min-h-[560px]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-[#D6A65D]">
              <Globe className="w-3.5 h-3.5 text-[#D6A65D] animate-spin-slow" />
              Interactive 3D Earth Visualization
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCenterGujarat}
                className="inline-flex items-center gap-1.5 text-xs text-[#D6A65D] hover:text-white px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-[#D6A65D]/30 transition-colors cursor-pointer"
                title="Center directly on Gujarat"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D6A65D]" />
                Center Gujarat
              </button>

              <button
                onClick={() => setIsRotating(!isRotating)}
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                title="Toggle auto-rotation"
              >
                <Compass className="w-3.5 h-3.5" />
                {isRotating ? 'Pause Rotation' : 'Auto Rotate'}
              </button>
            </div>
          </div>

          {/* 3D Canvas Container */}
          <div
            ref={containerRef}
            className="w-full h-[340px] sm:h-[420px] my-auto cursor-grab active:cursor-grabbing flex items-center justify-center relative"
          >
            {/* Gujarat Center Pin Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-16 pointer-events-none z-10 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#102A43]/90 backdrop-blur-md border border-[#D6A65D] text-[11px] font-bold text-[#D6A65D] shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6A65D] animate-ping" />
              Gujarat Origin (Mundra & Kandla)
            </div>
            {webGLError && (
              <div className="text-center p-6 bg-white/5 rounded-2xl border border-white/10">
                <Globe className="w-12 h-12 text-[#D6A65D] mx-auto mb-3" />
                <p className="text-sm text-slate-300 font-medium">Interactive 3D fallback active</p>
                <p className="text-xs text-slate-400 mt-1">WebGL is disabled or unsupported in this view.</p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 border-t border-white/10 pt-3">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D6A65D] animate-pulse" />
              Origin: Gujarat, India (Mundra & Kandla Ports)
            </span>
            <span className="hidden sm:inline">Click & drag to rotate globe</span>
          </div>
        </div>

        {/* Trade Route & Hub Information Card */}
        <div className="lg:col-span-5 bg-[#0a1c2e] p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D6A65D] mb-2">
              <MapPin className="w-4 h-4 text-[#D6A65D]" />
              Strategic Corridors
            </div>
            <h3 className="text-2xl font-bold font-['Manrope'] text-white mb-2">
              Global Shipping Routes
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
              Trueway Exports connects verified Indian agricultural clusters and mineral mines directly to major transshipment ports across continents.
            </p>

            {/* Hub Selector Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {TRADE_DESTINATIONS.map((route) => (
                <button
                  key={route.id}
                  onClick={() => setSelectedRoute(route)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    selectedRoute?.id === route.id
                      ? 'bg-[#D6A65D] text-[#102A43] font-bold shadow-md shadow-[#D6A65D]/20 scale-105'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {route.destination.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Selected Route Detailed Card */}
            {selectedRoute && (
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-3.5">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-semibold tracking-wider text-[#D6A65D] uppercase">
                      {selectedRoute.region}
                    </span>
                    <h4 className="text-lg font-bold text-white mt-0.5">
                      {selectedRoute.destination}
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#356859]/40 text-emerald-300 border border-emerald-500/30">
                    {selectedRoute.status}
                  </span>
                </div>

                <div className="text-xs text-slate-300">
                  <span className="text-slate-400 block text-[11px] uppercase font-semibold">Key Ports of Call:</span>
                  <span className="font-medium text-white">{selectedRoute.portsOfCall}</span>
                </div>

                <div className="text-xs text-slate-300">
                  <span className="text-slate-400 block text-[11px] uppercase font-semibold">Primary Cargo Handled:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {selectedRoute.tradeTypes.map((item, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-white/10 text-slate-200 text-[11px]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-300 italic">
                  &ldquo;{selectedRoute.notes}&rdquo;
                </div>
              </div>
            )}
          </div>

          <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#D6A65D]" />
              Customs & Bill of Lading Assistance
            </span>
            <a
              href="#quote"
              className="font-semibold text-[#D6A65D] hover:underline"
            >
              Request Route Quote &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
