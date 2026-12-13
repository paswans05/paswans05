"use client";

import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { APP_INFO, ApplicationDock, ApplicationLauncher, DesktopIcons, MenuBar, Spotlight } from "@/components/desktop/DesktopChrome";
import ApplicationWindow from "@/components/desktop/ApplicationWindow";
import type {
  AppId,
  DesktopSettings,
  DesktopNotification,
  DesktopWindowState,
} from "@/components/desktop/types";

const AboutApp = dynamic(() => import("@/components/desktop/apps/AboutApp"), { loading: () => <AppLoading /> });
const FilesApp = dynamic(() => import("@/components/desktop/apps/FilesApp"), { loading: () => <AppLoading /> });
const TerminalApp = dynamic(() => import("@/components/desktop/apps/TerminalApp"), { loading: () => <AppLoading /> });
const FirefoxApp = dynamic(() => import("@/components/desktop/apps/FirefoxApp"), { loading: () => <AppLoading /> });
const CodeApp = dynamic(() => import("@/components/desktop/apps/CodeApp"), { loading: () => <AppLoading /> });
const GitHubApp = dynamic(() => import("@/components/desktop/apps/GitHubApp"), { loading: () => <AppLoading /> });
const ResumeApp = dynamic(() => import("@/components/desktop/apps/ResumeApp"), { loading: () => <AppLoading /> });
const SoftwareApp = dynamic(() => import("@/components/desktop/apps/SoftwareApp"), { loading: () => <AppLoading /> });
const SettingsApp = dynamic(() => import("@/components/desktop/apps/SettingsApp"), { loading: () => <AppLoading /> });
const MailApp = dynamic(() => import("@/components/desktop/apps/MailApp"), { loading: () => <AppLoading /> });
const TrashApp = dynamic(() => import("@/components/desktop/apps/TrashApp"), { loading: () => <AppLoading /> });

const STORAGE_KEY = "sanjay-desktop-settings";
const DEFAULT_SETTINGS: DesktopSettings = {
  theme: "system",
  accent: "blue",
  wallpaper: "golden-gate",
  glassStyle: "clear",
  dockVisible: true,
  dockSize: "medium",
  dockMagnification: true,
  transparency: true,
  notificationsEnabled: true,
  focusMode: false,
  animations: true,
};

function AppLoading() {
  return <div className="app-loading"><span className="loading-indicator" /> Opening application…</div>;
}

function readSettings(): DesktopSettings {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return {
      ...DEFAULT_SETTINGS,
    };
  }
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch (error) {
    console.error("Could not parse saved desktop settings.", error);
    return DEFAULT_SETTINGS;
  }
  if (!value || typeof value !== "object") return DEFAULT_SETTINGS;
  const saved = value as Omit<Partial<DesktopSettings>, "wallpaper"> & { wallpaper?: string };
  return {
    theme: saved.theme === "light" || saved.theme === "dark" ? saved.theme : "system",
    accent: saved.accent === "orange" || saved.accent === "purple" ? saved.accent : "blue",
    wallpaper: saved.wallpaper === "paper"
      ? "paper"
      : saved.wallpaper === "midnight" || saved.wallpaper === "aubergine"
        ? "midnight"
        : "golden-gate",
    glassStyle: saved.glassStyle === "tinted" ? "tinted" : "clear",
    dockVisible: saved.dockVisible !== false,
    dockSize: saved.dockSize === "small" || saved.dockSize === "large" ? saved.dockSize : "medium",
    dockMagnification: saved.dockMagnification !== false,
    transparency: saved.transparency !== false,
    notificationsEnabled: saved.notificationsEnabled !== false,
    focusMode: saved.focusMode === true,
    animations: saved.animations !== false,
  };
}

function DesktopAppContent({
  windowState,
  settings,
  onLaunch,
  onSettingsChange,
}: {
  windowState: DesktopWindowState;
  settings: DesktopSettings;
  onLaunch: (id: AppId, projectSlug?: string) => void;
  onSettingsChange: (settings: DesktopSettings) => void;
}) {
  switch (windowState.id) {
    case "home": return <AboutApp onLaunch={onLaunch} />;
    case "files": return <FilesApp onLaunch={onLaunch} />;
    case "terminal": return <TerminalApp />;
    case "firefox": return <FirefoxApp />;
    case "vscode": return <CodeApp />;
    case "github": return <GitHubApp />;
    case "resume": return <ResumeApp />;
    case "software": return <SoftwareApp projectSlug={windowState.projectSlug} onLaunch={onLaunch} />;
    case "settings": return <SettingsApp settings={settings} onChange={onSettingsChange} />;
    case "mail": return <MailApp />;
    case "trash": return <TrashApp />;
    default: return null;
  }
}

export default function Desktop() {
  const [settings, setSettings] = useState<DesktopSettings>(DEFAULT_SETTINGS);
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [systemTheme, setSystemTheme] = useState<"light" | "dark">("light");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [windows, setWindows] = useState<DesktopWindowState[]>([{
    id: "home",
    x: 105,
    y: 45,
    width: 820,
    height: 560,
    maximized: false,
    minimized: false,
  }]);
  const [notifications, setNotifications] = useState<DesktopNotification[]>([]);
  const [activeId, setActiveId] = useState<AppId | null>("home");
  const [minimizingWindowId, setMinimizingWindowId] = useState<AppId | null>(null);
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [recent, setRecent] = useState<AppId[]>(["home"]);
  const desktopRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setSettings(readSettings());
      setSystemTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      setSettingsLoaded(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = (event: MediaQueryListEvent) => setSystemTheme(event.matches ? "dark" : "light");
    preference.addEventListener("change", updateSystemTheme);
    return () => preference.removeEventListener("change", updateSystemTheme);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    const frame = window.requestAnimationFrame(() => setPrefersReducedMotion(preference.matches));
    preference.addEventListener("change", updatePreference);
    return () => {
      window.cancelAnimationFrame(frame);
      preference.removeEventListener("change", updatePreference);
    };
  }, []);

  useEffect(() => {
    if (settingsLoaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings, settingsLoaded]);

  const focusApp = useCallback((id: AppId) => {
    setActiveId(id);
    setWindows((current) => {
      const target = current.find((item) => item.id === id);
      if (!target) return current;
      return [...current.filter((item) => item.id !== id), target];
    });
  }, []);

  const launchApp = useCallback((id: AppId, projectSlug?: string) => {
    const mobile = window.innerWidth < 680;
    setWindows((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) {
        const restored = {
          ...existing,
          minimized: false,
          ...(projectSlug ? { projectSlug } : {}),
        };
        return [...current.filter((item) => item.id !== id), restored];
      }
      const openCount = current.filter((item) => !item.minimized).length;
      const defaultSize: Record<AppId, { width: number; height: number }> = {
        home: { width: 820, height: 570 },
        files: { width: 940, height: 630 },
        terminal: { width: 750, height: 480 },
        firefox: { width: 850, height: 600 },
        vscode: { width: 920, height: 610 },
        github: { width: 820, height: 580 },
        resume: { width: 800, height: 650 },
        software: { width: 980, height: 630 },
        settings: { width: 700, height: 650 },
        mail: { width: 640, height: 580 },
        trash: { width: 470, height: 350 },
      };
      const size = defaultSize[id];
      const width = mobile ? window.innerWidth - 20 : Math.min(size.width, window.innerWidth - 104);
      const height = mobile ? window.innerHeight - 112 : Math.min(size.height, window.innerHeight - 102);
      const left = mobile
        ? 10
        : Math.min(104 + openCount * 32, Math.max(82, window.innerWidth - width - 18));
      const top = mobile ? 38 : Math.min(55 + openCount * 27, Math.max(38, window.innerHeight - height - 52));
      return [...current, {
        id,
        x: left,
        y: top,
        width,
        height,
        maximized: false,
        minimized: false,
        projectSlug,
      }];
    });
    setActiveId(id);
    setRecent((current) => [id, ...current.filter((item) => item !== id)].slice(0, 5));
    setMinimizingWindowId(null);
    if (settings.notificationsEnabled && !settings.focusMode) {
      setNotifications((current) => [{
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        appId: id,
        title: APP_INFO[id].title,
        message: "Application opened",
        createdAt: new Date().toISOString(),
      }, ...current].slice(0, 12));
    }
    setLauncherOpen(false);
    setSpotlightOpen(false);
  }, [settings.focusMode, settings.notificationsEnabled]);

  const dockAction = useCallback((id: AppId) => {
    const existing = windows.find((item) => item.id === id);
    if (existing && activeId === id && !existing.minimized) {
      setMinimizingWindowId(id);
      setWindows((current) => current.map((item) => item.id === id ? { ...item, minimized: true } : item));
      const next = windows.filter((item) => item.id !== id && !item.minimized).at(-1);
      setActiveId(next?.id ?? null);
      return;
    }
    launchApp(id);
  }, [activeId, launchApp, windows]);

  const changeWindowPosition = useCallback((id: AppId, x: number, y: number) => {
    setWindows((current) => current.map((item) => item.id === id ? { ...item, x, y } : item));
  }, []);

  const changeWindowSize = useCallback((id: AppId, width: number, height: number) => {
    setWindows((current) => current.map((item) => item.id === id ? { ...item, width, height } : item));
  }, []);

  const closeApp = useCallback((id: AppId) => {
    setWindows((current) => current.filter((item) => item.id !== id));
    setMinimizingWindowId(null);
    setActiveId((current) => current === id
      ? windows.filter((item) => item.id !== id && !item.minimized).at(-1)?.id ?? null
      : current);
  }, [windows]);

  const minimizeApp = useCallback((id: AppId) => {
    setMinimizingWindowId(id);
    setWindows((current) => current.map((item) => item.id === id ? { ...item, minimized: true } : item));
    setActiveId((current) => current === id ? windows.filter((item) => item.id !== id && !item.minimized).at(-1)?.id ?? null : current);
  }, [windows]);

  const maximizeApp = useCallback((id: AppId) => {
    setWindows((current) => current.map((item) => item.id === id ? { ...item, maximized: !item.maximized } : item));
    setActiveId(id);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target?.matches("input, textarea, select, [contenteditable=true]");
      if (event.key === "Escape") {
        if (spotlightOpen) setSpotlightOpen(false);
        else setLauncherOpen(false);
      } else if ((event.metaKey || event.ctrlKey) && event.code === "Space") {
        event.preventDefault();
        setLauncherOpen(false);
        setSpotlightOpen((open) => !open);
      } else if (event.key === "F4" && !typing) {
        event.preventDefault();
        setLauncherOpen((open) => !open);
      } else if ((event.ctrlKey || event.metaKey) && event.altKey && event.key.toLowerCase() === "t") {
        event.preventDefault();
        launchApp("terminal");
      } else if (event.altKey && event.key === "Tab") {
        event.preventDefault();
        const visible = windows.filter((item) => !item.minimized);
        if (visible.length < 2) return;
        const currentIndex = visible.findIndex((item) => item.id === activeId);
        const nextIndex = (currentIndex + 1) % visible.length;
        focusApp(visible[nextIndex].id);
      } else if ((event.ctrlKey || event.metaKey) && event.altKey && /^[1-9]$/.test(event.key)) {
        event.preventDefault();
        const id = ["home", "files", "terminal", "firefox", "vscode", "github", "resume", "software", "settings", "mail"][Number(event.key) - 1] as AppId;
        launchApp(id);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId, focusApp, launchApp, spotlightOpen, windows]);

  const activeWindow = windows.find((item) => item.id === activeId && !item.minimized);
  const currentApp = activeWindow ? APP_INFO[activeWindow.id].title : "Desktop";
  const resolvedTheme = settings.theme === "system" ? systemTheme : settings.theme;
  const animationsEnabled = settings.animations && !prefersReducedMotion;
  const windowSettings = useMemo(
    () => ({ ...settings, animations: animationsEnabled }),
    [animationsEnabled, settings],
  );
  const windowNames = windows.filter((item) => !item.minimized).map((item) => item.id);

  function updateSettings(next: DesktopSettings) {
    setSettings(next);
  }

  return (
    <div
      className="macos-desktop"
      data-theme={resolvedTheme}
      data-theme-preference={settings.theme}
      data-accent={settings.accent}
      data-wallpaper={settings.wallpaper}
      data-glass-style={settings.glassStyle}
      data-dock-visible={settings.dockVisible}
      data-dock-size={settings.dockSize}
      data-dock-magnification={settings.dockMagnification}
      data-transparency={settings.transparency}
      data-animations={animationsEnabled}
    >
      <div className="desktop-wallpaper" aria-hidden="true">
        {settings.wallpaper === "golden-gate" && (
          <svg className="wallpaper-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="gg-base-light" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f5efe6" />
                <stop offset="50%" stopColor="#e5dccb" />
                <stop offset="100%" stopColor="#c9ccd3" />
              </linearGradient>
              <linearGradient id="gg-fold-1-light" x1="0%" y1="10%" x2="90%" y2="90%">
                <stop offset="0%" stopColor="#e8c794" />
                <stop offset="55%" stopColor="#eadbc3" />
                <stop offset="100%" stopColor="#f7f5f0" />
              </linearGradient>
              <linearGradient id="gg-fold-2-light" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#d9b37c" />
                <stop offset="48%" stopColor="#e5d7c1" />
                <stop offset="100%" stopColor="#d5d8de" />
              </linearGradient>
              <linearGradient id="gg-fold-3-light" x1="20%" y1="0%" x2="100%" y2="85%">
                <stop offset="0%" stopColor="#f6f4ef" />
                <stop offset="60%" stopColor="#dcdde2" />
                <stop offset="100%" stopColor="#b8bec8" />
              </linearGradient>
              <linearGradient id="gg-base-dark" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#090b12" />
                <stop offset="50%" stopColor="#161b2e" />
                <stop offset="100%" stopColor="#232942" />
              </linearGradient>
              <linearGradient id="gg-fold-1-dark" x1="0%" y1="10%" x2="90%" y2="90%">
                <stop offset="0%" stopColor="#2a3566" />
                <stop offset="55%" stopColor="#1b213a" />
                <stop offset="100%" stopColor="#0e111c" />
              </linearGradient>
              <linearGradient id="gg-fold-2-dark" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#37437a" />
                <stop offset="50%" stopColor="#20263c" />
                <stop offset="100%" stopColor="#131620" />
              </linearGradient>
              <linearGradient id="gg-fold-3-dark" x1="20%" y1="0%" x2="100%" y2="85%">
                <stop offset="0%" stopColor="#282d3d" />
                <stop offset="60%" stopColor="#191c26" />
                <stop offset="100%" stopColor="#0b0d13" />
              </linearGradient>
              <filter id="gg-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="-18" dy="22" stdDeviation="34" floodColor="#000000" floodOpacity="0.22" />
              </filter>
              <filter id="gg-shadow-dark" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="-18" dy="24" stdDeviation="38" floodColor="#000000" floodOpacity="0.65" />
              </filter>
            </defs>
            <rect width="1920" height="1080" fill={resolvedTheme === "dark" ? "url(#gg-base-dark)" : "url(#gg-base-light)"} />
            <path
              d="M -120 -80 C 420 120, 760 560, 660 1160 L -120 1160 Z"
              fill={resolvedTheme === "dark" ? "url(#gg-fold-1-dark)" : "url(#gg-fold-1-light)"}
              filter={resolvedTheme === "dark" ? "url(#gg-shadow-dark)" : "url(#gg-shadow)"}
            />
            <path
              d="M 280 -100 C 860 80, 1180 540, 960 1180 L 1980 1180 L 1980 -100 Z"
              fill={resolvedTheme === "dark" ? "url(#gg-fold-2-dark)" : "url(#gg-fold-2-light)"}
              filter={resolvedTheme === "dark" ? "url(#gg-shadow-dark)" : "url(#gg-shadow)"}
            />
            <path
              d="M 760 -120 C 1220 180, 1460 640, 1180 1180 L 2040 1180 L 2040 -120 Z"
              fill={resolvedTheme === "dark" ? "url(#gg-fold-3-dark)" : "url(#gg-fold-3-light)"}
              filter={resolvedTheme === "dark" ? "url(#gg-shadow-dark)" : "url(#gg-shadow)"}
            />
            <path
              d="M -80 680 C 420 520, 980 720, 1420 1160 L -80 1160 Z"
              fill={resolvedTheme === "dark" ? "url(#gg-fold-1-dark)" : "url(#gg-fold-1-light)"}
              opacity="0.72"
              filter={resolvedTheme === "dark" ? "url(#gg-shadow-dark)" : "url(#gg-shadow)"}
            />
          </svg>
        )}
      </div>
      <main className="desktop-workspace" ref={desktopRef}>
        <MenuBar
          currentApp={currentApp}
          onOpenLauncher={() => setLauncherOpen(true)}
          onOpenSpotlight={() => setSpotlightOpen(true)}
          notifications={notifications}
          onClearNotifications={() => setNotifications([])}
          settings={settings}
          onSettingsChange={updateSettings}
          onLaunch={launchApp}
          onCloseActive={() => { if (activeId) closeApp(activeId); }}
          onMinimizeActive={() => { if (activeId) minimizeApp(activeId); }}
          onMaximizeActive={() => { if (activeId) maximizeApp(activeId); }}
          resolvedTheme={resolvedTheme}
        />
        <DesktopIcons onLaunch={launchApp} />
        <div className="window-layer" aria-label="Open applications">
          <AnimatePresence mode="sync" custom={minimizingWindowId}>
            {windows.map((windowState, index) => windowState.minimized ? null : (
              <ApplicationWindow
                key={windowState.id}
                windowState={windowState}
                active={activeId === windowState.id}
                zIndex={100 + index * 2 + (activeId === windowState.id ? 1 : 0)}
                settings={windowSettings}
                onFocus={focusApp}
                onMove={changeWindowPosition}
                onResize={changeWindowSize}
                onMinimize={minimizeApp}
                onMaximize={maximizeApp}
                onClose={closeApp}
              >
                <DesktopAppContent
                  key={`${windowState.id}-${windowState.projectSlug ?? ""}`}
                  windowState={windowState}
                  settings={settings}
                  onLaunch={launchApp}
                  onSettingsChange={updateSettings}
                />
              </ApplicationWindow>
            ))}
          </AnimatePresence>
        </div>
        <ApplicationDock
          windows={windows}
          activeId={activeId}
          onLaunch={dockAction}
          settings={settings}
          onOpenLauncher={() => setLauncherOpen(true)}
        />
        <div className="desktop-watermark"><span>Personal portfolio</span><i>Independent portfolio · Sanjay Paswan</i></div>
      </main>
      <ApplicationLauncher
        key={launcherOpen ? "overview-open" : "overview-closed"}
        open={launcherOpen}
        recent={recent}
        onClose={() => setLauncherOpen(false)}
        onLaunch={launchApp}
      />
      <Spotlight key={spotlightOpen ? "spotlight-open" : "spotlight-closed"} open={spotlightOpen} onClose={() => setSpotlightOpen(false)} onLaunch={launchApp} />
      <div className="sr-only" aria-live="polite">{windowNames.length} applications open</div>
    </div>
  );
}
