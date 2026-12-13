"use client";

import {
  BatteryFull,
  Bell,
  CalendarDays,
  ChevronDown,
  Code2,
  CodeXml,
  FileText,
  Files,
  FolderOpen,
  Globe,
  Grid2X2,
  House,
  Moon,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { projects } from "@/data/portfolio";
import type {
  AppId,
  DesktopSettings,
  DesktopWindowState,
} from "@/components/desktop/types";

export const APP_INFO: Record<AppId, { title: string; subtitle: string; icon: LucideIcon; group: string }> = {
  home: { title: "Home", subtitle: "About Sanjay", icon: House, group: "Personal" },
  files: { title: "Files", subtitle: "Projects & experience", icon: Files, group: "Productivity" },
  terminal: { title: "Terminal", subtitle: "Portfolio command line", icon: Terminal, group: "Development" },
  firefox: { title: "Firefox", subtitle: "Portfolio bookmarks", icon: Globe, group: "Internet" },
  vscode: { title: "Visual Studio Code", subtitle: "Skills & technologies", icon: Code2, group: "Development" },
  github: { title: "GitHub", subtitle: "Public repositories", icon: CodeXml, group: "Development" },
  resume: { title: "Document Viewer", subtitle: "Sanjay Paswan résumé", icon: FileText, group: "Office" },
  software: { title: "Software", subtitle: "Selected projects", icon: ShoppingBag, group: "Development" },
  settings: { title: "Settings", subtitle: "Desktop appearance", icon: Settings, group: "System" },
  trash: { title: "Trash", subtitle: "A few old ideas", icon: Sparkles, group: "System" },
};

export const DOCK_APPS: AppId[] = [
  "home",
  "files",
  "terminal",
  "firefox",
  "vscode",
  "github",
  "resume",
  "software",
  "settings",
];

export function AppIcon({ id, size = 21 }: { id: AppId; size?: number }) {
  const Icon = APP_INFO[id].icon;
  return <span className={`app-icon app-icon--${id}`} aria-hidden="true"><Icon size={size} strokeWidth={1.7} /></span>;
}

export function DesktopIcons({ onLaunch }: { onLaunch: (id: AppId) => void }) {
  const icons: { id: AppId; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "files", label: "Projects" },
    { id: "resume", label: "Résumé" },
  ];
  return (
    <div className="desktop-icons" aria-label="Desktop shortcuts">
      {icons.map(({ id, label }) => (
        <button className="desktop-shortcut" key={id} onClick={() => onLaunch(id)}>
          <AppIcon id={id} size={27} /><span>{label}</span>
        </button>
      ))}
    </div>
  );
}

export function ApplicationDock({
  windows,
  activeId,
  onLaunch,
  onOpenLauncher,
  settings,
}: {
  windows: DesktopWindowState[];
  activeId: AppId | null;
  onLaunch: (id: AppId) => void;
  onOpenLauncher: () => void;
  settings: DesktopSettings;
}) {
  const dockedApps = [
    ...DOCK_APPS,
    "trash" as const,
  ];
  return (
    <nav
      className={`ubuntu-dock dock-bottom${settings.dockVisible ? "" : " dock-hidden"}`}
      aria-label="Application dock"
    >
      {dockedApps.map((id) => {
        const info = APP_INFO[id];
        const appWindow = windows.find((item) => item.id === id);
        const running = Boolean(appWindow && !appWindow.minimized);
        return (
          <button
            type="button"
            className={`dock-item${running ? " is-running" : ""}${activeId === id && running ? " is-active" : ""}${id === "trash" ? " dock-trash" : ""}`}
            key={id}
            data-tooltip={info.title}
            onClick={() => onLaunch(id)}
            aria-label={`Open ${info.title}`}
            aria-pressed={activeId === id && running}
          >
            <AppIcon id={id} size={23} />
            {running && <span className="dock-running-dot" />}
          </button>
        );
      })}
      <button className="dock-launcher" type="button" onClick={onOpenLauncher} aria-label="Show applications" data-tooltip="Show Applications">
        <Grid2X2 size={17} />
      </button>
    </nav>
  );
}

function CalendarPopover({ onClose }: { onClose: () => void }) {
  const [offset, setOffset] = useState(0);
  const now = new Date();
  const shown = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const firstDay = new Date(shown.getFullYear(), shown.getMonth(), 1).getDay();
  const daysInMonth = new Date(shown.getFullYear(), shown.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: firstDay + daysInMonth }, (_, index) =>
    index < firstDay ? null : index - firstDay + 1,
  );

  return (
    <section className="calendar-popover system-popover" role="dialog" aria-label="Calendar">
      <header className="calendar-header">
        <button type="button" onClick={() => setOffset((value) => value - 1)} aria-label="Previous month">‹</button>
        <strong>{shown.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</strong>
        <button type="button" onClick={() => setOffset((value) => value + 1)} aria-label="Next month">›</button>
        <button type="button" className="popover-close" onClick={onClose} aria-label="Close calendar"><X size={14} /></button>
      </header>
      <div className="calendar-grid calendar-weekdays">{["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => <span key={day}>{day}</span>)}</div>
      <div className="calendar-grid">
        {days.map((day, index) => {
          const today = offset === 0 && day === now.getDate();
          return day ? <span className={today ? "calendar-day is-today" : "calendar-day"} key={index}>{day}</span> : <span className="calendar-empty" key={index} />;
        })}
      </div>
      <footer className="calendar-footer"><CalendarDays size={14} /> {now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</footer>
    </section>
  );
}

function QuickSettingsPopover({
  settings,
  onSettingsChange,
  onClose,
  onLaunchSettings,
}: {
  settings: DesktopSettings;
  onSettingsChange: (settings: DesktopSettings) => void;
  onClose: () => void;
  onLaunchSettings: () => void;
}) {
  const [wifi, setWifi] = useState(true);
  const [volume, setVolume] = useState(66);

  return (
    <section className="quick-popover system-popover" role="dialog" aria-label="Quick settings">
      <div className="quick-top">
        <div><span className="quick-user">SP</span><strong>Sanjay Paswan</strong></div>
        <button className="popover-close" type="button" onClick={onClose} aria-label="Close quick settings"><X size={14} /></button>
      </div>
      <button className="quick-toggle" type="button" onClick={() => setWifi((value) => !value)} aria-pressed={wifi}>
        <span className="quick-toggle-icon"><Wifi size={18} /></span>
        <span><strong>Wi-Fi</strong><small>{wifi ? "Connected" : "Off"}</small></span>
        <span className={`toggle-switch${wifi ? " is-on" : ""}`} />
      </button>
      <div className="quick-slider">
        <Volume2 size={17} /><input type="range" min="0" max="100" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Volume" /><span>{volume}%</span>
      </div>
      <div className="quick-mode">
        <button type="button" onClick={() => onSettingsChange({ ...settings, theme: settings.theme === "light" ? "dark" : "light" })}>
          {settings.theme === "light" ? <Sun size={17} /> : <Moon size={17} />}
          <span>{settings.theme === "light" ? "Light style" : "Dark style"}</span>
          <ChevronDown size={13} />
        </button>
        <div className="quick-battery"><BatteryFull size={17} /><span>Power indicator</span><small>decorative</small></div>
      </div>
      <button className="quick-open-settings" type="button" onClick={onLaunchSettings}><Settings size={15} /> Open Settings <ChevronDown size={14} /></button>
    </section>
  );
}

export function TopPanel({
  currentApp,
  onOpenLauncher,
  settings,
  onSettingsChange,
  onLaunch,
}: {
  currentApp: string;
  onOpenLauncher: () => void;
  settings: DesktopSettings;
  onSettingsChange: (settings: DesktopSettings) => void;
  onLaunch: (id: AppId) => void;
}) {
  const [now, setNow] = useState<Date | null>(null);
  const [popover, setPopover] = useState<"calendar" | "quick" | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!popover) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setPopover(null);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [popover]);

  const clock = now
    ? `${now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}  ${now.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}`
    : "— —";

  function togglePopover(target: "calendar" | "quick") {
    setPopover((current) => current === target ? null : target);
  }

  return (
    <header className="gnome-panel">
      <div className="panel-left">
        <button className="activities-button" type="button" onClick={onOpenLauncher}><span className="ubuntu-symbol" aria-hidden="true"><i /><i /><i /></span><span>Activities</span></button>
        <span className="panel-divider" />
        <span className="panel-app-name">{currentApp}</span>
      </div>
      <button className="panel-clock" type="button" onClick={() => togglePopover("calendar")} aria-expanded={popover === "calendar"} aria-label={`Open calendar. ${clock}`}>
        {clock}
      </button>
      <div className="panel-system">
        <button type="button" aria-label="Network indicator" onClick={() => togglePopover("quick")}><Wifi size={14} /></button>
        <button type="button" aria-label="Volume indicator" onClick={() => togglePopover("quick")}><Volume2 size={14} /></button>
        <span className="panel-battery" aria-label="Decorative system indicator"><BatteryFull size={15} /></span>
        <button type="button" aria-label="Notifications" onClick={() => togglePopover("quick")}><Bell size={13} /></button>
        <button className="panel-system-menu" type="button" onClick={() => togglePopover("quick")} aria-label="Open quick settings" aria-expanded={popover === "quick"}><ChevronDown size={13} /></button>
      </div>
      {popover && <button className="popover-dismiss" onClick={() => setPopover(null)} aria-label="Close popover" />}
      {popover === "calendar" && <CalendarPopover onClose={() => setPopover(null)} />}
      {popover === "quick" && (
        <QuickSettingsPopover
          settings={settings}
          onSettingsChange={onSettingsChange}
          onClose={() => setPopover(null)}
          onLaunchSettings={() => { setPopover(null); onLaunch("settings"); }}
        />
      )}
    </header>
  );
}

export function ApplicationLauncher({
  open,
  recent,
  onClose,
  onLaunch,
}: {
  open: boolean;
  recent: AppId[];
  onClose: () => void;
  onLaunch: (id: AppId, projectSlug?: string) => void;
}) {
  const [query, setQuery] = useState("");
  const filteredApps = useMemo(() => DOCK_APPS.concat("trash").filter((id) => {
    const info = APP_INFO[id];
    return `${info.title} ${info.subtitle} ${info.group}`.toLowerCase().includes(query.toLowerCase());
  }), [query]);
  const filteredProjects = useMemo(() => projects.filter((project) =>
    `${project.name} ${project.description}`.toLowerCase().includes(query.toLowerCase()),
  ), [query]);

  if (!open) return null;

  return (
    <div className="overview-backdrop" role="dialog" aria-modal="true" aria-label="Application overview">
      <div className="overview-top">
        <label className="overview-search"><Search size={18} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Type to search…" aria-label="Search applications and projects" /><span>Esc</span></label>
        <button className="overview-close" type="button" onClick={onClose} aria-label="Close overview"><X size={18} /></button>
      </div>
      {recent.length > 0 && !query && <section className="overview-section"><h2>Recently opened</h2><div className="overview-recent">{recent.slice(0, 4).map((id) => <button key={id} onClick={() => onLaunch(id)}><AppIcon id={id} size={23} /><span>{APP_INFO[id].title}</span></button>)}</div></section>}
      <section className="overview-section">
        <h2>Applications</h2>
        <div className="overview-app-grid">
          {filteredApps.map((id) => <button key={id} className="overview-app" onClick={() => onLaunch(id)}><AppIcon id={id} size={29} /><span>{APP_INFO[id].title}</span></button>)}
          {filteredApps.length === 0 && <p className="overview-empty">No applications match that search.</p>}
        </div>
      </section>
      <section className="overview-section overview-projects">
        <h2>Featured projects <span>{filteredProjects.length}</span></h2>
        <div className="overview-project-list">
          {filteredProjects.map((project) => <button key={project.slug} onClick={() => onLaunch("software", project.slug)}><span className={`overview-project-mark mark-${project.preview}`}>{project.name.slice(0, 2)}</span><span><strong>{project.name}</strong><small>{project.category}</small></span><ChevronDown size={14} /></button>)}
        </div>
      </section>
      <p className="overview-hint"><kbd>Super</kbd> Overview <span>·</span> <kbd>Alt</kbd> + <kbd>Tab</kbd> Switch applications <span>·</span> <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd> Terminal</p>
    </div>
  );
}
