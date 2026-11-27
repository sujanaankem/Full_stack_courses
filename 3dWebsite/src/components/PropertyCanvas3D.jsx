import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function PropertyCanvas3D() {
  const mountRef = useRef(null);
  const [activeUnit, setActiveUnit] = useState({
    unit: 'Unit 302',
    status: 'Rent received',
    tenant: 'Marcus Vance',
    amount: '$2,450 per month',
    occupied: 'Occupied',
  });
  const [selectedFloor, setSelectedFloor] = useState(3);
  const [viewMode, setViewMode] = useState('status'); // 'status' or 'occupancy'

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x181818); // Flat dark mode background per B4

    // Orthographic Camera for Isometric Architectural View
    const aspect = width / height;
    const d = 5.2;
    const camera = new THREE.OrthographicCamera(
      -d * aspect,
      d * aspect,
      d,
      -d,
      1,
      1000
    );

    // Isometric angle
    camera.position.set(20, 24, 20);
    camera.lookAt(0, 1.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Group for the entire building
    const buildingGroup = new THREE.Group();
    scene.add(buildingGroup);

    // Base podium / ground slab
    const groundGeo = new THREE.BoxGeometry(7, 0.4, 7);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x1F1F1F,
      roughness: 0.9,
      metalness: 0.1,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.y = -0.2;
    ground.receiveShadow = true;
    buildingGroup.add(ground);

    // Architectural pavers / courtyard
    const paverGeo = new THREE.BoxGeometry(5.6, 0.05, 5.6);
    const paverMat = new THREE.MeshStandardMaterial({
      color: 0x272727,
      roughness: 0.8,
    });
    const pavers = new THREE.Mesh(paverGeo, paverMat);
    pavers.position.y = 0.05;
    pavers.receiveShadow = true;
    buildingGroup.add(pavers);

    // Materials for building
    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0x272727,
      roughness: 0.6,
      metalness: 0.2,
    });

    const activeFloorMat = new THREE.MeshStandardMaterial({
      color: 0x313131,
      roughness: 0.4,
      metalness: 0.3,
    });

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x1F1F1F,
      roughness: 0.1,
      metalness: 0.8,
      transparent: true,
      opacity: 0.85,
    });

    const woodTrimMat = new THREE.MeshStandardMaterial({
      color: 0x131209,
      roughness: 0.7,
    });

    const floorMeshes = [];

    // Construct 4 Floors
    const floorCount = 4;
    const floorHeight = 1.1;

    for (let f = 0; f < floorCount; f++) {
      const floorLevel = new THREE.Group();
      floorLevel.position.y = f * floorHeight + 0.1;

      // Main core floor slab
      const slabGeo = new THREE.BoxGeometry(4.2, 0.15, 4.2);
      const slab = new THREE.Mesh(slabGeo, concreteMat);
      slab.position.y = 0;
      slab.castShadow = true;
      slab.receiveShadow = true;
      floorLevel.add(slab);

      // Floor walls
      const wallGeo = new THREE.BoxGeometry(4.0, floorHeight - 0.2, 4.0);
      const wallMesh = new THREE.Mesh(
        wallGeo,
        f === selectedFloor ? activeFloorMat : concreteMat
      );
      wallMesh.position.y = (floorHeight - 0.2) / 2 + 0.08;
      wallMesh.castShadow = true;
      wallMesh.receiveShadow = true;
      floorLevel.add(wallMesh);

      // Balconies and architectural windows
      const windowGeoFront = new THREE.BoxGeometry(3.2, 0.65, 0.1);
      const winFront = new THREE.Mesh(windowGeoFront, glassMat);
      winFront.position.set(0, 0.55, 2.02);
      floorLevel.add(winFront);

      const windowGeoSide = new THREE.BoxGeometry(0.1, 0.65, 3.2);
      const winSide = new THREE.Mesh(windowGeoSide, glassMat);
      winSide.position.set(2.02, 0.55, 0);
      floorLevel.add(winSide);

      // Balcony cantilever on alternate floors
      if (f % 2 === 1) {
        const balconyGeo = new THREE.BoxGeometry(2.4, 0.1, 0.8);
        const balcony = new THREE.Mesh(balconyGeo, woodTrimMat);
        balcony.position.set(0, 0.1, 2.45);
        balcony.castShadow = true;
        floorLevel.add(balcony);

        // Balcony rail
        const railGeo = new THREE.BoxGeometry(2.4, 0.4, 0.05);
        const rail = new THREE.Mesh(railGeo, glassMat);
        rail.position.set(0, 0.35, 2.82);
        floorLevel.add(rail);
      }

      floorLevel.userData = { floorNumber: f + 1 };
      buildingGroup.add(floorLevel);
      floorMeshes.push(wallMesh);
    }

    // Rooftop Terrace with solar panels & HVAC enclosure
    const roofY = floorCount * floorHeight + 0.1;
    const roofGeo = new THREE.BoxGeometry(4.3, 0.2, 4.3);
    const roof = new THREE.Mesh(roofGeo, concreteMat);
    roof.position.y = roofY;
    roof.castShadow = true;
    buildingGroup.add(roof);

    const hvacGeo = new THREE.BoxGeometry(1.2, 0.5, 1.2);
    const hvac = new THREE.Mesh(hvacGeo, woodTrimMat);
    hvac.position.set(-0.8, roofY + 0.35, -0.8);
    hvac.castShadow = true;
    buildingGroup.add(hvac);

    // Decorative entrance awning on ground floor
    const awningGeo = new THREE.BoxGeometry(1.8, 0.08, 1.0);
    const awning = new THREE.Mesh(awningGeo, woodTrimMat);
    awning.position.set(0, 0.9, 2.5);
    awning.castShadow = true;
    buildingGroup.add(awning);

    // Interactive 3D Marker Spheres (Unit status indicators)
    const markerGeometry = new THREE.SphereGeometry(0.12, 16, 16);
    
    // Status Marker 1: Unit 302 (Green rent paid)
    const markerMatPaid = new THREE.MeshBasicMaterial({ color: 0x10B981 });
    const marker1 = new THREE.Mesh(markerGeometry, markerMatPaid);
    marker1.position.set(1.4, 3 * floorHeight + 0.55, 2.15);
    buildingGroup.add(marker1);

    // Status Marker 2: Unit 201 (Orange maintenance ticket)
    const markerMatMaint = new THREE.MeshBasicMaterial({ color: 0xF59E0B });
    const marker2 = new THREE.Mesh(markerGeometry, markerMatMaint);
    marker2.position.set(-1.2, 2 * floorHeight + 0.55, 2.15);
    buildingGroup.add(marker2);

    // Status Marker 3: Unit 104 (Blue tenant check in)
    const markerMatCheckIn = new THREE.MeshBasicMaterial({ color: 0x3B82F6 });
    const marker3 = new THREE.Mesh(markerGeometry, markerMatCheckIn);
    marker3.position.set(1.2, 1 * floorHeight + 0.55, -2.15);
    buildingGroup.add(marker3);

    // Lighting (Calm, architectural, flat dark scheme)
    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xFFFFFF, 1.8);
    dirLight.position.set(15, 25, 15);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0x9B9B9B, 0.6);
    fillLight.position.set(-15, 12, -15);
    scene.add(fillLight);

    // Animation & Interactive Orbit variables
    let isDragging = false;
    let prevMouseX = 0;
    let targetRotationY = Math.PI / 4;
    let currentRotationY = Math.PI / 4;

    const onMouseDown = (e) => {
      isDragging = true;
      prevMouseX = e.clientX;
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      prevMouseX = e.clientX;
      targetRotationY += deltaX * 0.008;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Touch support
    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevMouseX = e.touches[0].clientX;
      }
    };
    const onTouchMove = (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - prevMouseX;
      prevMouseX = e.touches[0].clientX;
      targetRotationY += deltaX * 0.008;
    };
    const onTouchEnd = () => {
      isDragging = false;
    };

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (!prefersReducedMotion && !isDragging) {
        targetRotationY += delta * 0.08; // Gentle subtle rotation
      }

      // Smooth deceleration using B7 curve easing principle
      currentRotationY += (targetRotationY - currentRotationY) * 0.08;
      buildingGroup.rotation.y = currentRotationY;

      // Marker pulse animation
      const time = clock.getElapsedTime();
      const scaleVal = 1 + 0.15 * Math.sin(time * 3);
      marker1.scale.set(scaleVal, scaleVal, scaleVal);
      marker2.scale.set(scaleVal, scaleVal, scaleVal);
      marker3.scale.set(scaleVal, scaleVal, scaleVal);

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      const newAspect = newWidth / newHeight;
      camera.left = -d * newAspect;
      camera.right = d * newAspect;
      camera.top = d;
      camera.bottom = -d;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [selectedFloor, viewMode]);

  return (
    <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] bg-[#181818] rounded-2xl border border-[#272727] overflow-hidden select-none">
      {/* 3D WebGL Canvas */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating UI Overlays per B9 & B8 */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 pointer-events-none">
        <div className="bg-[#1F1F1F]/90 backdrop-blur-md border border-[#272727] rounded-lg p-2.5 shadow-sm max-w-[240px] pointer-events-auto">
          <div className="flex items-center justify-between mb-1">
            <span className="caption-3 text-[#FFFFFF]">3D Portfolio Model</span>
            <span className="flex items-center gap-1 caption-5 text-[#10B981]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              Live Feed
            </span>
          </div>
          <p className="body-6 text-[#9B9B9B]">
            Drag to rotate building. Click units to inspect real time lease status.
          </p>
        </div>
      </div>

      {/* Interactive Unit Status Cards */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="bg-[#1F1F1F]/95 backdrop-blur-md border border-[#272727] rounded-xl p-3 flex items-center gap-3 pointer-events-auto shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-[#272727] flex items-center justify-center font-mono text-sm font-semibold text-[#FFFFFF]">
            302
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="title-4 text-[#FFFFFF]">{activeUnit.unit}</span>
              <span className="caption-4 px-1.5 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] font-mono">
                {activeUnit.status}
              </span>
            </div>
            <p className="caption-2 text-[#9B9B9B]">
              Tenant: {activeUnit.tenant} · {activeUnit.amount}
            </p>
          </div>
        </div>

        {/* Floor selector controls */}
        <div className="bg-[#1F1F1F]/95 backdrop-blur-md border border-[#272727] rounded-xl p-1.5 flex items-center gap-1 pointer-events-auto">
          {[
            { num: 3, label: 'Floor 4', status: 'Rent received' },
            { num: 2, label: 'Floor 3', status: 'Maintenance' },
            { num: 1, label: 'Floor 2', status: 'Lease signed' },
            { num: 0, label: 'Floor 1', status: 'Check in ready' },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                setSelectedFloor(item.num);
                if (item.num === 3) {
                  setActiveUnit({
                    unit: 'Unit 302',
                    status: 'Rent received',
                    tenant: 'Marcus Vance',
                    amount: '$2,450 per month',
                    occupied: 'Occupied',
                  });
                } else if (item.num === 2) {
                  setActiveUnit({
                    unit: 'Unit 201',
                    status: 'HVAC repair pending',
                    tenant: 'Elena Rostova',
                    amount: '$1,980 per month',
                    occupied: 'Occupied',
                  });
                } else if (item.num === 1) {
                  setActiveUnit({
                    unit: 'Unit 104',
                    status: 'Lease renewed',
                    tenant: 'David Chen',
                    amount: '$2,150 per month',
                    occupied: 'Occupied',
                  });
                } else {
                  setActiveUnit({
                    unit: 'Unit 101',
                    status: 'Ready for resident',
                    tenant: 'Sarah Jenkins',
                    amount: '$1,850 per month',
                    occupied: 'Move in scheduled',
                  });
                }
              }}
              className={`button-xsm px-2.5 py-1.5 rounded-lg transition-base ${
                selectedFloor === item.num
                  ? 'bg-[#313131] text-[#FFFFFF] shadow-sm'
                  : 'text-[#9B9B9B] hover:text-[#FFFFFF] hover:bg-[#272727]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

