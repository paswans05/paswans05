"use client";

import { Maximize2, Minus, Square, X } from "lucide-react";
import { motion } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";
import { APP_INFO, AppIcon } from "@/components/desktop/DesktopChrome";
import type { AppId, DesktopSettings, DesktopWindowState } from "@/components/desktop/types";

export default function ApplicationWindow({
  windowState,
  active,
  zIndex,
  settings,
  children,
  onFocus,
  onMove,
  onMinimize,
  onMaximize,
  onClose,
}: {
  windowState: DesktopWindowState;
  active: boolean;
  zIndex: number;
  settings: DesktopSettings;
  children: ReactNode;
  onFocus: (id: AppId) => void;
  onMove: (id: AppId, x: number, y: number) => void;
  onMinimize: (id: AppId) => void;
  onMaximize: (id: AppId) => void;
  onClose: (id: AppId) => void;
}) {
  const dragStart = useRef<{ pointerX: number; pointerY: number; x: number; y: number } | null>(null);
  const info = APP_INFO[windowState.id];

  function startDrag(event: PointerEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (
      event.button !== 0 ||
      target.closest("button, a, input, select") ||
      windowState.maximized ||
      window.innerWidth < 680
    ) return;
    dragStart.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: windowState.x,
      y: windowState.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLElement>) {
    if (!dragStart.current) return;
    const drag = dragStart.current;
    const maxX = window.innerWidth - 80;
    const maxY = window.innerHeight - 70;
    onMove(
      windowState.id,
      Math.max(0, Math.min(drag.x + event.clientX - drag.pointerX, maxX)),
      Math.max(34, Math.min(drag.y + event.clientY - drag.pointerY, maxY)),
    );
  }

  function stopDrag(event: PointerEvent<HTMLElement>) {
    dragStart.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <motion.section
      className={`app-window${active ? " is-focused" : ""}${windowState.maximized ? " is-maximized" : ""}`}
      style={{
        left: windowState.maximized ? undefined : windowState.x,
        top: windowState.maximized ? undefined : windowState.y,
        width: windowState.maximized ? undefined : windowState.width,
        height: windowState.maximized ? undefined : windowState.height,
        zIndex,
      }}
      initial={settings.animations ? { opacity: 0, scale: 0.96, y: 12 } : false}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={settings.animations ? { opacity: 0, scale: 0.97, y: 8 } : { opacity: 0 }}
      transition={settings.animations ? { type: "spring", stiffness: 360, damping: 32 } : { duration: 0 }}
      onPointerDown={() => onFocus(windowState.id)}
      aria-label={`${info.title} window`}
      role="dialog"
      aria-modal="false"
      aria-labelledby={`window-title-${windowState.id}`}
    >
      <header
        className="window-titlebar"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onDoubleClick={(event) => {
          if (!(event.target as HTMLElement).closest("button")) onMaximize(windowState.id);
        }}
      >
        <div className="window-app-title"><AppIcon id={windowState.id} size={16} /><span id={`window-title-${windowState.id}`}>{info.title}</span></div>
        <div className="window-controls">
          <button type="button" className="window-control window-minimize" onClick={() => onMinimize(windowState.id)} aria-label={`Minimize ${info.title}`} title="Minimize"><Minus size={13} /></button>
          <button type="button" className="window-control window-maximize" onClick={() => onMaximize(windowState.id)} aria-label={windowState.maximized ? `Restore ${info.title}` : `Maximize ${info.title}`} title={windowState.maximized ? "Restore" : "Maximize"}>{windowState.maximized ? <Square size={11} /> : <Maximize2 size={12} />}</button>
          <button type="button" className="window-control window-close" onClick={() => onClose(windowState.id)} aria-label={`Close ${info.title}`} title="Close"><X size={14} /></button>
        </div>
      </header>
      <div className="window-body">{children}</div>
    </motion.section>
  );
}
