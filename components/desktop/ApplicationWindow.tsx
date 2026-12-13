"use client";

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
  onResize,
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
  onResize: (id: AppId, width: number, height: number) => void;
  onMinimize: (id: AppId) => void;
  onMaximize: (id: AppId) => void;
  onClose: (id: AppId) => void;
}) {
  const dragStart = useRef<{ pointerX: number; pointerY: number; x: number; y: number } | null>(null);
  const resizeStart = useRef<{ pointerX: number; pointerY: number; width: number; height: number } | null>(null);
  const info = APP_INFO[windowState.id];
  const variants = {
    initial: settings.animations ? { opacity: 0, scale: 0.96, y: 12 } : { opacity: 1 },
    visible: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: (minimizedId: AppId | null) => {
      if (!settings.animations) return { opacity: 0 };
      if (minimizedId !== windowState.id) return { opacity: 0, scale: 0.97, y: 8 };
      const x = windowState.maximized ? 8 : windowState.x;
      const y = windowState.maximized ? 4 : windowState.y + 30;
      const width = windowState.maximized ? window.innerWidth - 16 : windowState.width;
      const height = windowState.maximized ? window.innerHeight - 110 : windowState.height;
      return {
        opacity: 0,
        scale: 0.08,
        x: window.innerWidth / 2 - (x + width / 2),
        y: window.innerHeight - 45 - (y + height / 2),
      };
    },
  };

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

  function startResize(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || windowState.maximized || window.innerWidth < 680) return;
    event.preventDefault();
    event.stopPropagation();
    resizeStart.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      width: windowState.width,
      height: windowState.height,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveResize(event: PointerEvent<HTMLButtonElement>) {
    if (!resizeStart.current) return;
    const start = resizeStart.current;
    const maxWidth = window.innerWidth - windowState.x - 12;
    const maxHeight = window.innerHeight - windowState.y - 44;
    const minWidth = Math.min(360, maxWidth);
    const minHeight = Math.min(260, maxHeight);
    onResize(
      windowState.id,
      Math.max(minWidth, Math.min(start.width + event.clientX - start.pointerX, maxWidth)),
      Math.max(minHeight, Math.min(start.height + event.clientY - start.pointerY, maxHeight)),
    );
  }

  function stopResize(event: PointerEvent<HTMLButtonElement>) {
    resizeStart.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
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
      variants={variants}
      initial="initial"
      animate="visible"
      exit="exit"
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
        <div className="window-controls">
          <button type="button" className="window-control window-close" onClick={() => onClose(windowState.id)} aria-label={`Close ${info.title}`} title="Close"><span /></button>
          <button type="button" className="window-control window-minimize" onClick={() => onMinimize(windowState.id)} aria-label={`Minimize ${info.title}`} title="Minimize"><span /></button>
          <button type="button" className="window-control window-maximize" onClick={() => onMaximize(windowState.id)} aria-label={windowState.maximized ? `Restore ${info.title}` : `Maximize ${info.title}`} title={windowState.maximized ? "Restore" : "Maximize"}><span /></button>
        </div>
        <div className="window-app-title"><AppIcon id={windowState.id} size={16} /><span id={`window-title-${windowState.id}`}>{info.title}</span></div>
      </header>
      <div className="window-body">{children}</div>
      {!windowState.maximized && <button className="window-resize-handle" type="button" aria-label={`Resize ${info.title} window`} onPointerDown={startResize} onPointerMove={moveResize} onPointerUp={stopResize} onPointerCancel={stopResize} />}
    </motion.section>
  );
}
