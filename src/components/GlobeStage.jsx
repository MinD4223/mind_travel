import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import Globe from "globe.gl";
import { GLOBE_HUBS } from "../data/travelData.js";
import { VIETNAM_BORDER_PATHS, VIETNAM_LABELS } from "../data/vietnamBorder.js";

export default function GlobeStage({
  events,
  activeEventId,
  autoRotate = true,
  focusTarget,
  onSelectHub,
  onSelectEvent
}) {
  const stageRef = useRef(null);
  const containerRef = useRef(null);
  const worldRef = useRef(null);

  const [activeHubId, setActiveHubId] = useState("vietnam-hanoi");
  const [tooltip, setTooltip] = useState(null);

  const ringEvents = useMemo(() => events.slice(0, 4), [events]);

  // Initialize clean Globe.gl + Clouds (unchanged core globe & horizontal rotation)
  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return undefined;

    let disposed = false;
    let cloudsRaf = 0;
    container.innerHTML = "";

    const initialW = stage.clientWidth || 640;
    const initialH = stage.clientHeight || 580;

    const world = new Globe(container, { animateIn: false })
      .width(initialW)
      .height(initialH)
      .backgroundColor("rgba(0,0,0,0)")
      .globeImageUrl("https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg")
      .bumpImageUrl("https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png")
      .atmosphereColor("#22d3ee")
      .atmosphereAltitude(0.18)
      .pathsData(VIETNAM_BORDER_PATHS)
      .pathPoints((d) => d.points)
      .pathPointLat((p) => p[1])
      .pathPointLng((p) => p[0])
      .pathPointAlt(0.006)
      .pathResolution(0.5)
      .pathStroke((d) => d.stroke)
      .pathColor((d) => d.color)
      .pathTransitionDuration(0)
      .labelsData(VIETNAM_LABELS)
      .labelLat((d) => d.lat)
      .labelLng((d) => d.lon)
      .labelText((d) => d.text)
      .labelSize((d) => d.size)
      .labelDotRadius((d) => d.dotRadius)
      .labelColor(() => "#fef08a")
      .labelAltitude(0.007)
      .labelResolution(2)
      .pointsData(GLOBE_HUBS)
      .pointLat("lat")
      .pointLng("lon")
      .pointColor((d) => (d.id === activeHubId ? "#ffffff" : "#67e8f9"))
      .pointAltitude(0.009)
      .pointRadius((d) => (d.id === activeHubId ? 0.45 : 0.3))
      .onPointHover((hub) => {
        if (disposed) return;
        if (!hub) {
          setTooltip(null);
          container.style.cursor = "grab";
          return;
        }
        container.style.cursor = "pointer";
        const pos = world.getScreenCoords(hub.lat, hub.lon, 0.02);
        if (pos) {
          setTooltip({ hub, x: pos.x, y: pos.y });
        }
      })
      .onPointClick((hub) => {
        if (!hub || disposed) return;
        setActiveHubId(hub.id);
        if (onSelectHub && !hub.isTransitOnly) {
          onSelectHub(hub.id);
        }
      });

    worldRef.current = world;

    const controls = world.controls();
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.35;
    controls.enableZoom = false;
    controls.enablePan = false;

    world.pointOfView({ lat: 21.028, lng: 96, altitude: 1.92 }, 0);
    controls.update();

    // Lock vertical tilt (polar angle) so globe rotates horizontally left <-> right
    const lockedPolar = controls.getPolarAngle();
    controls.minPolarAngle = lockedPolar;
    controls.maxPolarAngle = lockedPolar;

    // Rotating Clouds Layer
    const CLOUDS_IMG_URL = "https://cdn.jsdelivr.net/gh/vasturiano/globe.gl@master/example/clouds/clouds.png";
    const CLOUDS_ALT = 0.004;
    const CLOUDS_ROTATION_SPEED = -0.006;

    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    textureLoader.load(CLOUDS_IMG_URL, (cloudsTexture) => {
      if (disposed) return;
      const clouds = new THREE.Mesh(
        new THREE.SphereGeometry(world.getGlobeRadius() * (1 + CLOUDS_ALT), 75, 75),
        new THREE.MeshPhongMaterial({
          map: cloudsTexture,
          transparent: true,
          depthWrite: false
        })
      );
      world.scene().add(clouds);

      const rotateClouds = () => {
        if (disposed) return;
        clouds.rotation.y += (CLOUDS_ROTATION_SPEED * Math.PI) / 180;
        cloudsRaf = requestAnimationFrame(rotateClouds);
      };
      rotateClouds();
    });

    function handleResize() {
      if (!stageRef.current || disposed) return;
      const rect = stageRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        world.width(rect.width).height(rect.height);
      }
    }

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
    if (resizeObserver) {
      resizeObserver.observe(stage);
    }
    requestAnimationFrame(handleResize);
    window.addEventListener("resize", handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(cloudsRaf);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleResize);
      if (typeof world._destructor === "function") {
        world._destructor();
      }
      container.innerHTML = "";
      worldRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (worldRef.current) {
      worldRef.current.controls().autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;
    world
      .pointColor((d) => (d.id === activeHubId ? "#ffffff" : "#67e8f9"))
      .pointRadius((d) => (d.id === activeHubId ? 0.45 : 0.3));
  }, [activeHubId]);

  useEffect(() => {
    if (!focusTarget || !worldRef.current) return;
    setActiveHubId(focusTarget.destinationId || focusTarget.id);
    const targetLon = focusTarget.lon ?? 96;
    worldRef.current.pointOfView({ lat: 21.028, lng: targetLon, altitude: 1.92 }, 750);
  }, [focusTarget]);

  const handleEventHover = (ev) => {
    setActiveHubId(ev.destinationId);
    if (worldRef.current) {
      worldRef.current.pointOfView({ lat: 21.028, lng: ev.lon, altitude: 1.92 }, 700);
    }
  };

  return (
    <div className="globe-stage" id="globe-stage" ref={stageRef}>
      <div
        id="globe-viz"
        ref={containerRef}
        aria-label="Quả địa cầu 3D tương tác với lớp mây thực tế"
      />

      {/* 4 clean basic event cards around the globe (matching wireframe) */}
      <div className="globe-events-ring" aria-label="Sự kiện nổi bật quanh địa cầu">
        {ringEvents.map((ev, idx) => {
          const isActive = ev.id === activeEventId || ev.destinationId === activeHubId;
          return (
            <button
              key={ev.id}
              type="button"
              className={`globe-event-outer globe-event-outer--${idx}${isActive ? " is-active" : ""}`}
              title={`${ev.title} (${ev.location})`}
              onMouseEnter={() => handleEventHover(ev)}
              onClick={() => onSelectEvent(ev)}
            >
              <span
                className="wf-mini-thumb"
                style={{ backgroundColor: ev.thumbColor || "#1e293b" }}
                aria-hidden="true"
              >
                {ev.thumbCode || "EV"}
              </span>
              <span className="wf-mini-body">
                <span className="wf-mini-top">
                  <span className="wf-mini-date">{ev.date}</span>
                  <span className="wf-mini-cat">{ev.category}</span>
                </span>
                <span className="wf-mini-title">{ev.title}</span>
                <span className="wf-mini-loc">{ev.location}</span>
              </span>
            </button>
          );
        })}
      </div>

      {tooltip && (
        <div
          className="globe-tooltip"
          style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
        >
          <div className="globe-tooltip__region">{tooltip.hub.region}</div>
          <div className="globe-tooltip__name">{tooltip.hub.city}</div>
          <div className="globe-tooltip__meta">{tooltip.hub.coordLabel}</div>
          <span className="globe-tooltip__cta">Nhấp để xem chi tiết →</span>
        </div>
      )}

      <div className="globe-hint">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="6" y="3" width="12" height="18" rx="6" />
          <path d="M12 7v4" />
        </svg>
        <span>Kéo để xoay địa cầu</span>
      </div>
    </div>
  );
}
