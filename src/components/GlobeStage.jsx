import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import Globe from "globe.gl";
import { GLOBE_HUBS, pickVietnamEvent } from "../data/travelData.js";
import { VIETNAM_BORDER_PATHS, VIETNAM_LABELS } from "../data/vietnamBorder.js";

const CORNER_TARGETS = [
  { slot: 0, rx: 0.16, ry: 0.16 }, // Top-left
  { slot: 1, rx: 0.84, ry: 0.18 }, // Top-right
  { slot: 2, rx: 0.16, ry: 0.80 }, // Bottom-left
  { slot: 3, rx: 0.84, ry: 0.80 }  // Bottom-right
];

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
  const ringRef = useRef(null);
  const worldRef = useRef(null);
  const eventsRef = useRef(events);
  const activeEventIdRef = useRef(activeEventId);
  const slotMapRef = useRef({});
  const lastLayoutKeyRef = useRef("");
  const cardRefs = useRef({});
  const groupRefs = useRef({});
  const lineRefs = useRef({});
  const pinRingRefs = useRef({});
  const pinDotRefs = useRef({});

  const [activeHubId, setActiveHubId] = useState("vietnam-hanoi");
  const [tooltip, setTooltip] = useState(null);
  const [visibleCards, setVisibleCards] = useState([]);

  eventsRef.current = events;
  activeEventIdRef.current = activeEventId;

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
    controls.autoRotateSpeed = 0.22;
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

    let calloutRaf = 0;
    const syncCallouts = () => {
      if (disposed) return;
      calloutRaf = requestAnimationFrame(syncCallouts);

      const stageEl = stageRef.current;
      const ringEl = ringRef.current;
      if (!stageEl || !ringEl || ringEl.offsetParent === null) return;

      const stageW = stageEl.clientWidth;
      const stageH = stageEl.clientHeight;
      if (stageW <= 0 || stageH <= 0) return;

      const camPos = world.camera().position;
      const camDist = camPos.length();
      const globeR = world.getGlobeRadius();
      if (!camDist || !globeR) return;

      const horizonCos = globeR / camDist;
      const enterFacing = horizonCos + 0.065;
      const exitFacing = horizonCos + 0.015;
      const prevSlotMap = slotMapRef.current;

      const eraList = eventsRef.current || [];
      const vnEvent = pickVietnamEvent(eraList) || eraList[0] || null;
      const selectedEvent = eraList.find((ev) => ev.id === activeEventIdRef.current) || null;

      // Prioritize 1 Vietnam event per era, plus the user-selected event (if different)
      const tracked = [];
      if (selectedEvent && selectedEvent.id !== vnEvent?.id) {
        tracked.push(selectedEvent);
      }
      if (vnEvent) {
        tracked.push(vnEvent);
      }

      const candidates = [];
      for (const ev of tracked) {
        if (typeof ev.lat !== "number" || typeof ev.lon !== "number") continue;
        const pos3 = world.getCoords(ev.lat, ev.lon, 0.009);
        const posLen = Math.hypot(pos3.x, pos3.y, pos3.z);
        if (!posLen) continue;

        const facing =
          (pos3.x * camPos.x + pos3.y * camPos.y + pos3.z * camPos.z) / (posLen * camDist);
        const wasVisible = prevSlotMap[ev.id] !== undefined;
        if (facing < (wasVisible ? exitFacing : enterFacing)) continue;

        const screen = world.getScreenCoords(ev.lat, ev.lon, 0.009);
        if (!screen || !Number.isFinite(screen.x) || !Number.isFinite(screen.y)) continue;

        candidates.push({ ev, facing, sx: screen.x, sy: screen.y });
      }

      const selected = candidates;

      const usedSlots = new Set();
      const nextSlotMap = {};
      const nextCards = [];
      const unassigned = [];

      // First pass: keep events stably in a matching side/slot to prevent jitter
      for (const item of selected) {
        const prevSlot = prevSlotMap[item.ev.id];
        if (prevSlot !== undefined && !usedSlots.has(prevSlot)) {
          const wasLeft = prevSlot === 0 || prevSlot === 2;
          const crossedCenter = wasLeft
            ? item.sx > stageW * 0.5 + 42
            : item.sx < stageW * 0.5 - 42;
          if (!crossedCenter) {
            usedSlots.add(prevSlot);
            nextSlotMap[item.ev.id] = prevSlot;
            nextCards.push({ ...item, slot: prevSlot });
            continue;
          }
        }
        unassigned.push(item);
      }

      // Second pass: assign newly entered or side-crossed events to nearest free corner
      for (const item of unassigned) {
        let bestSlot = 0;
        let bestDist = Infinity;
        for (const corner of CORNER_TARGETS) {
          if (usedSlots.has(corner.slot)) continue;
          const dist = Math.hypot(item.sx - corner.rx * stageW, item.sy - corner.ry * stageH);
          if (dist < bestDist) {
            bestDist = dist;
            bestSlot = corner.slot;
          }
        }
        usedSlots.add(bestSlot);
        nextSlotMap[item.ev.id] = bestSlot;
        nextCards.push({ ...item, slot: bestSlot });
      }

      nextCards.sort((a, b) => a.slot - b.slot);
      slotMapRef.current = nextSlotMap;

      const layoutKey = nextCards.map((c) => `${c.slot}:${c.ev.id}`).join("|");
      if (layoutKey !== lastLayoutKeyRef.current) {
        lastLayoutKeyRef.current = layoutKey;
        setVisibleCards(nextCards.map(({ ev, slot }) => ({ ev, slot })));
      }

      // 60fps direct SVG leader-line & pin sync (no React re-renders)
      for (const item of nextCards) {
        const { ev, slot, sx, sy, facing } = item;
        const cardEl = cardRefs.current[ev.id];
        const groupEl = groupRefs.current[slot];
        const lineEl = lineRefs.current[slot];
        const pinRingEl = pinRingRefs.current[slot];
        const pinDotEl = pinDotRefs.current[slot];
        if (!cardEl || !groupEl || !lineEl || !pinRingEl || !pinDotEl) continue;

        const isLeft = slot === 0 || slot === 2;
        const ax = isLeft ? cardEl.offsetLeft + cardEl.offsetWidth : cardEl.offsetLeft;
        const ay = cardEl.offsetTop + cardEl.offsetHeight / 2;
        const elbowX = ax + (isLeft ? 18 : -18);

        lineEl.setAttribute(
          "points",
          `${ax.toFixed(1)},${ay.toFixed(1)} ${elbowX.toFixed(1)},${ay.toFixed(1)} ${sx.toFixed(1)},${sy.toFixed(1)}`
        );
        pinRingEl.setAttribute("cx", sx.toFixed(1));
        pinRingEl.setAttribute("cy", sy.toFixed(1));
        pinDotEl.setAttribute("cx", sx.toFixed(1));
        pinDotEl.setAttribute("cy", sy.toFixed(1));

        const fade = Math.min(1, Math.max(0.2, (facing - exitFacing) / 0.12));
        groupEl.style.opacity = fade.toFixed(2);
        cardEl.style.opacity = fade.toFixed(2);
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
    if (resizeObserver) {
      resizeObserver.observe(stage);
    }
    requestAnimationFrame(handleResize);
    calloutRaf = requestAnimationFrame(syncCallouts);
    window.addEventListener("resize", handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(cloudsRaf);
      cancelAnimationFrame(calloutRaf);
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
    slotMapRef.current = {};
    lastLayoutKeyRef.current = "";
  }, [events]);

  useEffect(() => {
    if (!focusTarget || !worldRef.current) return;
    setActiveHubId(focusTarget.destinationId || focusTarget.id);
    const targetLon = focusTarget.lon ?? 96;
    worldRef.current.pointOfView({ lat: 21.028, lng: targetLon, altitude: 1.92 }, 750);
  }, [focusTarget]);

  const handleEventHover = (ev) => {
    setActiveHubId(ev.destinationId);
  };

  return (
    <div className="globe-stage" id="globe-stage" ref={stageRef}>
      <div
        id="globe-viz"
        ref={containerRef}
        aria-label="Quả địa cầu 3D tương tác với lớp mây thực tế"
      />

      {/* Dynamic visible event cards around the globe with leader lines to exact coordinates */}
      <div className="globe-events-ring" ref={ringRef} aria-label="Sự kiện nổi bật quanh địa cầu">
        <svg className="globe-callouts-svg" aria-hidden="true">
          {visibleCards.map(({ ev, slot }) => {
            const isActive = ev.id === activeEventId || ev.destinationId === activeHubId;
            return (
              <g
                key={`line-${slot}-${ev.id}`}
                ref={(el) => {
                  groupRefs.current[slot] = el;
                }}
                className={`globe-callout${isActive ? " is-active" : ""}`}
              >
                <polyline
                  ref={(el) => {
                    lineRefs.current[slot] = el;
                  }}
                  className="globe-callout__line"
                />
                <circle
                  ref={(el) => {
                    pinRingRefs.current[slot] = el;
                  }}
                  className="globe-callout__ring"
                  cx="-999"
                  cy="-999"
                  r={isActive ? 6 : 4.5}
                />
                <circle
                  ref={(el) => {
                    pinDotRefs.current[slot] = el;
                  }}
                  className="globe-callout__dot"
                  cx="-999"
                  cy="-999"
                  r={isActive ? 2.8 : 2.2}
                />
              </g>
            );
          })}
        </svg>

        {visibleCards.map(({ ev, slot }) => {
          const isActive = ev.id === activeEventId || ev.destinationId === activeHubId;
          return (
            <button
              key={ev.id}
              ref={(el) => {
                cardRefs.current[ev.id] = el;
              }}
              type="button"
              className={`globe-event-outer globe-event-outer--${slot}${isActive ? " is-active" : ""}`}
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
