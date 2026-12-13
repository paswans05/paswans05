"use client";

import {
  Bluetooth,
  BatteryFull,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  Code2,
  CodeXml,
  Command,
  Compass,
  FileText,
  FolderOpen,
  Grid2X2,
  Mail,
  Moon,
  Search,
  Settings,
  SlidersHorizontal,
  Sun,
  Terminal,
  Trash2,
  UserRound,
  Volume2,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { experience, projects, skillGroups } from "@/data/portfolio";
import type {
  AppId,
  DesktopNotification,
  DesktopSettings,
  DesktopWindowState,
} from "@/components/desktop/types";

export const APP_INFO: Record<AppId, { title: string; subtitle: string; icon: LucideIcon; group: string }> = {
  home: { title: "About Me", subtitle: "Sanjay Paswan", icon: UserRound, group: "Personal" },
  files: { title: "Finder", subtitle: "Projects & files", icon: FolderOpen, group: "Productivity" },
  terminal: { title: "Terminal", subtitle: "Developer command line", icon: Terminal, group: "Development" },
  firefox: { title: "Safari", subtitle: "Portfolio bookmarks", icon: Compass, group: "Internet" },
  vscode: { title: "Visual Studio Code", subtitle: "Skills & technologies", icon: Code2, group: "Development" },
  github: { title: "GitHub", subtitle: "Public repositories", icon: CodeXml, group: "Development" },
  resume: { title: "Preview", subtitle: "Résumé document", icon: FileText, group: "Productivity" },
  software: { title: "Projects", subtitle: "Selected work", icon: BriefcaseBusiness, group: "Development" },
  settings: { title: "System Settings", subtitle: "Desktop preferences", icon: Settings, group: "System" },
  mail: { title: "Mail", subtitle: "Get in touch", icon: Mail, group: "Personal" },
  trash: { title: "Trash", subtitle: "Archived experiments", icon: Trash2, group: "System" },
};

export const DOCK_APPS: AppId[] = [
  "files",
  "firefox",
  "vscode",
  "github",
  "terminal",
  "software",
  "resume",
  "mail",
  "settings",
];

const ALL_APPS = Object.keys(APP_INFO) as AppId[];
const APP_ALIASES: Partial<Record<AppId, string>> = {
  home: "about sanjay profile",
  files: "project explorer folders",
  resume: "resume résumé cv curriculum vitae",
  mail: "contact email linkedin get in touch",
  software: "portfolio projects products experiments",
};

function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function AppIcon({ id, size = 21 }: { id: AppId; size?: number }) {
  const Icon = APP_INFO[id].icon;
  return <span className={`app-icon app-icon--${id}`} aria-hidden="true"><Icon size={size} strokeWidth={1.7} /></span>;
}

export function DesktopIcons({ onLaunch }: { onLaunch: (id: AppId) => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const icons: { id: AppId; label: string }[] = [
    { id: "files", label: "Macintosh HD" },
    { id: "files", label: "My Projects" },
    { id: "github", label: "GitHub" },
    { id: "resume", label: "Resume.pdf" },
    { id: "home", label: "About Me" },
  ];
  return (
    <div className="desktop-icons" aria-label="Desktop shortcuts">
      {icons.map(({ id, label }) => (
        <button
          className={`desktop-shortcut${selected === label ? " is-selected" : ""}`}
          key={label}
          onClick={() => {
            setSelected(label);
            if (window.innerWidth < 680) onLaunch(id);
          }}
          onDoubleClick={() => onLaunch(id)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onLaunch(id);
          }}
        >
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
      className={`mac-dock dock-bottom${settings.dockVisible ? "" : " dock-hidden"}`}
      data-dock-size={settings.dockSize}
      data-magnification={settings.dockMagnification}
      data-transparency={settings.transparency}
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
      <button className="dock-launcher" type="button" onClick={onOpenLauncher} aria-label="Open Launchpad" data-tooltip="Launchpad">
        <Grid2X2 size={19} />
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
  resolvedTheme,
}: {
  settings: DesktopSettings;
  onClose: () => void;
  onLaunchSettings: () => void;
  resolvedTheme: "light" | "dark";
  onSettingsChange: (settings: DesktopSettings) => void;
}) {
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [volume, setVolume] = useState(66);

  return (
    <section className="quick-popover system-popover" role="dialog" aria-label="Control Center">
      <div className="quick-top">
        <div><span className="quick-user">SP</span><strong>Sanjay Paswan</strong></div>
        <button className="popover-close" type="button" onClick={onClose} aria-label="Close Control Center"><X size={14} /></button>
      </div>
      <div className="control-connectivity">
        <button className="quick-toggle" type="button" onClick={() => setWifi((value) => !value)} aria-pressed={wifi}>
          <span className="quick-toggle-icon"><Wifi size={17} /></span>
          <span><strong>Wi-Fi</strong><small>{wifi ? "Connected" : "Off"}</small></span>
          <span className={`toggle-switch${wifi ? " is-on" : ""}`} />
        </button>
        <button className="quick-toggle" type="button" onClick={() => setBluetooth((value) => !value)} aria-pressed={bluetooth}>
          <span className="quick-toggle-icon"><Bluetooth size={17} /></span>
          <span><strong>Bluetooth</strong><small>{bluetooth ? "On" : "Off"}</small></span>
          <span className={`toggle-switch${bluetooth ? " is-on" : ""}`} />
        </button>
      </div>
      <div className="quick-slider">
        <Volume2 size={17} /><input type="range" min="0" max="100" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Volume" /><span>{volume}%</span>
      </div>
      <div className="control-center-tiles">
        <button type="button" onClick={() => onSettingsChange({ ...settings, theme: resolvedTheme === "light" ? "dark" : "light" })}>
          {resolvedTheme === "light" ? <Sun size={17} /> : <Moon size={17} />}
          <span><strong>Appearance</strong><small>{resolvedTheme === "light" ? "Light" : "Dark"}</small></span>
          <ChevronDown size={13} />
        </button>
        <button type="button" className={settings.focusMode ? "is-enabled" : ""} aria-pressed={settings.focusMode} onClick={() => onSettingsChange({ ...settings, focusMode: !settings.focusMode })}>
          <Moon size={17} /><span><strong>Focus</strong><small>{settings.focusMode ? "On" : "Off"}</small></span>
          <span className={`toggle-switch${settings.focusMode ? " is-on" : ""}`} />
        </button>
        <button type="button" className={!settings.notificationsEnabled ? "is-disabled" : ""} aria-pressed={settings.notificationsEnabled} onClick={() => onSettingsChange({ ...settings, notificationsEnabled: !settings.notificationsEnabled })}>
          <Bell size={17} /><span><strong>Notifications</strong><small>{settings.notificationsEnabled ? "On" : "Off"}</small></span>
          <span className={`toggle-switch${settings.notificationsEnabled ? " is-on" : ""}`} />
        </button>
      </div>
      <div className="control-center-wallpapers">
        <strong>Wallpaper</strong>
        <div>{(["golden-gate", "paper", "midnight"] as const).map((wallpaper) => (
          <button type="button" key={wallpaper} aria-label={`Set ${wallpaper} wallpaper`} aria-pressed={settings.wallpaper === wallpaper} className={`control-wallpaper-thumb wallpaper-choice--${wallpaper}${settings.wallpaper === wallpaper ? " is-current" : ""}`} onClick={() => onSettingsChange({ ...settings, wallpaper })} />
        ))}</div>
      </div>
      <button className="quick-open-settings" type="button" onClick={onLaunchSettings}><Settings size={15} /> Open System Settings <ChevronDown size={14} /></button>
      <p className="control-center-note">These are visual portfolio controls, not device settings.</p>
    </section>
  );
}

const MENU_ITEMS: Record<string, string[]> = {
  Apple: ["About This Mac", "System Settings", "Notification Center", "Launchpad", "Search with Spotlight"],
  File: ["New Finder Window", "Open Projects", "Close Window"],
  Edit: ["Find", "Open Mail"],
  View: ["Toggle Dock", "Toggle Dock Magnification", "Launchpad"],
  Window: ["Minimize Window", "Zoom Window"],
  Help: ["Search Portfolio", "About This Mac"],
};

export function MenuBar({
  currentApp,
  onOpenLauncher,
  onOpenSpotlight,
  settings,
  onSettingsChange,
  onLaunch,
  onCloseActive,
  onMinimizeActive,
  onMaximizeActive,
  resolvedTheme,
  notifications,
  onClearNotifications,
}: {
  currentApp: string;
  onOpenLauncher: () => void;
  onOpenSpotlight: () => void;
  settings: DesktopSettings;
  onSettingsChange: (settings: DesktopSettings) => void;
  onLaunch: (id: AppId) => void;
  onCloseActive: () => void;
  onMinimizeActive: () => void;
  onMaximizeActive: () => void;
  resolvedTheme: "light" | "dark";
  notifications: DesktopNotification[];
  onClearNotifications: () => void;
}) {
  const [now, setNow] = useState<Date | null>(null);
  const [popover, setPopover] = useState<"calendar" | "control" | "notifications" | null>(null);
  const [menu, setMenu] = useState<string | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setNow(new Date()));
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!popover && !menu) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPopover(null);
        setMenu(null);
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menu, popover]);

  const clock = now
    ? `${now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}  ${now.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}`
    : "— —";

  function togglePopover(target: "calendar" | "control" | "notifications") {
    setMenu(null);
    setPopover((current) => current === target ? null : target);
  }

  function runMenuItem(item: string) {
    setMenu(null);
    switch (item) {
      case "About This Mac":
        onLaunch("home");
        break;
      case "System Settings":
        onLaunch("settings");
        break;
      case "Notification Center":
        setPopover("notifications");
        break;
      case "Launchpad":
        onOpenLauncher();
        break;
      case "Search with Spotlight":
      case "Find":
      case "Search Portfolio":
        onOpenSpotlight();
        break;
      case "New Finder Window":
        onLaunch("files");
        break;
      case "Open Projects":
        onLaunch("software");
        break;
      case "Open Mail":
        onLaunch("mail");
        break;
      case "Close Window":
        onCloseActive();
        break;
      case "Minimize Window":
        onMinimizeActive();
        break;
      case "Zoom Window":
        onMaximizeActive();
        break;
      case "Toggle Dock":
        onSettingsChange({ ...settings, dockVisible: !settings.dockVisible });
        break;
      case "Toggle Dock Magnification":
        onSettingsChange({ ...settings, dockMagnification: !settings.dockMagnification });
        break;
    }
  }

  return (
    <header className="mac-menu-bar" aria-label="Menu bar">
      <div className="mac-menu-left">
        <button className="mac-system-menu" type="button" aria-label="Apple menu" aria-expanded={menu === "Apple"} onClick={() => { setPopover(null); setMenu((current) => current === "Apple" ? null : "Apple"); }}><Command size={17} /></button>
        <button className="mac-active-app" type="button" onClick={() => setMenu((current) => current === currentApp ? null : currentApp)}>{currentApp}</button>
        {["File", "Edit", "View", "Window", "Help"].map((item) => (
          <button className={`mac-menu-item${menu === item ? " is-open" : ""}`} type="button" key={item} onClick={() => { setPopover(null); setMenu((current) => current === item ? null : item); }}>{item}</button>
        ))}
      </div>
      <div className="mac-menu-right">
        <button type="button" aria-label="Wi-Fi" onClick={() => togglePopover("control")}><Wifi size={14} /></button>
        <button type="button" aria-label="Bluetooth" onClick={() => togglePopover("control")}><Bluetooth size={14} /></button>
        <button type="button" aria-label="Sound" onClick={() => togglePopover("control")}><Volume2 size={14} /></button>
        <span className="mac-battery" aria-label="Battery"><BatteryFull size={15} /></span>
        <button type="button" aria-label={`Open Notification Center${notifications.length ? ` (${notifications.length})` : ""}`} aria-expanded={popover === "notifications"} onClick={() => togglePopover("notifications")}><Bell size={14} /></button>
        <button type="button" aria-label="Open Control Center" aria-expanded={popover === "control"} onClick={() => togglePopover("control")}><SlidersHorizontal size={14} /></button>
        <button className="mac-clock" type="button" onClick={() => togglePopover("calendar")} aria-expanded={popover === "calendar"} aria-label={`Open calendar. ${clock}`}>{clock}</button>
      </div>
      {(popover || menu) && <button className="popover-dismiss" onClick={() => { setPopover(null); setMenu(null); }} aria-label="Close menu or popover" />}
      {menu && (
        <div className="mac-menu-dropdown" role="menu" aria-label={`${menu} menu`}>
          {(MENU_ITEMS[menu] ?? ["About This Mac", "Open System Settings"]).map((item) => (
            <button type="button" role="menuitem" key={item} onClick={() => runMenuItem(item)}>{item}</button>
          ))}
        </div>
      )}
      {popover === "calendar" && <CalendarPopover onClose={() => setPopover(null)} />}
      {popover === "control" && (
        <QuickSettingsPopover
          settings={settings}
          onClose={() => setPopover(null)}
          onLaunchSettings={() => { setPopover(null); onLaunch("settings"); }}
          resolvedTheme={resolvedTheme}
          onSettingsChange={onSettingsChange}
        />
      )}
      {popover === "notifications" && (
        <NotificationCenter
          open
          notifications={notifications}
          enabled={settings.notificationsEnabled}
          focusMode={settings.focusMode}
          onClose={() => setPopover(null)}
          onClear={onClearNotifications}
          onLaunch={onLaunch}
        />
      )}
    </header>
  );
}

export function NotificationCenter({
  open,
  notifications,
  enabled,
  focusMode,
  onClose,
  onClear,
  onLaunch,
}: {
  open: boolean;
  notifications: DesktopNotification[];
  enabled: boolean;
  focusMode: boolean;
  onClose: () => void;
  onClear: () => void;
  onLaunch: (id: AppId) => void;
}) {
  if (!open) return null;
  const stateMessage = focusMode
    ? "Focus is on. Notifications are paused."
    : !enabled
      ? "Notifications are turned off in preferences."
      : "No recent notifications.";

  return (
    <section className="notification-center system-popover" role="dialog" aria-label="Notification Center">
      <header className="notification-center-header">
        <div><p>NOTIFICATIONS</p><h2>Notification Center</h2></div>
        <div>
          {notifications.length > 0 && enabled && !focusMode && <button type="button" onClick={onClear}>Clear all</button>}
          <button type="button" className="popover-close" onClick={onClose} aria-label="Close Notification Center"><X size={14} /></button>
        </div>
      </header>
      {enabled && !focusMode && notifications.length > 0 ? (
        <div className="notification-list">
          {notifications.map((notification) => (
            <button type="button" className="notification-item" key={notification.id} onClick={() => { onClose(); onLaunch(notification.appId); }}>
              <AppIcon id={notification.appId} size={20} />
              <span><strong>{notification.title}</strong><small>{notification.message}</small></span>
              <time dateTime={notification.createdAt}>{new Date(notification.createdAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</time>
            </button>
          ))}
        </div>
      ) : <p className="notification-empty">{stateMessage}</p>}
      <footer className="notification-center-footer"><Bell size={14} /><span>Preferences are managed in System Settings.</span></footer>
    </section>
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
  const [category, setCategory] = useState("All");
  const searchTerm = normalizeSearch(query);
  const filteredApps = useMemo(() => ALL_APPS.filter((id) => {
    const info = APP_INFO[id];
    return (category === "All" || info.group === category)
      && normalizeSearch(`${info.title} ${info.subtitle} ${info.group} ${APP_ALIASES[id] ?? ""}`).includes(searchTerm);
  }), [category, searchTerm]);
  const categories = useMemo(() => ["All", ...new Set(ALL_APPS.map((id) => APP_INFO[id].group))], []);
  const filteredProjects = useMemo(() => projects.filter((project) =>
    normalizeSearch(`${project.name} ${project.description} ${project.category} ${project.stack.join(" ")}`).includes(searchTerm),
  ), [searchTerm]);

  if (!open) return null;

  return (
    <div className="overview-backdrop launchpad-backdrop" role="dialog" aria-modal="true" aria-label="Launchpad">
      <div className="overview-top">
        <label className="overview-search"><Search size={18} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search apps and projects" aria-label="Search applications and projects" /><span>Esc</span></label>
        <button className="overview-close" type="button" onClick={onClose} aria-label="Close Launchpad"><X size={18} /></button>
      </div>
      {recent.length > 0 && !query && <section className="overview-section"><h2>Recently opened</h2><div className="overview-recent">{recent.slice(0, 4).map((id) => <button key={id} onClick={() => onLaunch(id)}><AppIcon id={id} size={23} /><span>{APP_INFO[id].title}</span></button>)}</div></section>}
      <section className="overview-section">
        <h2>Applications <span>{filteredApps.length}</span></h2>
        <div className="launchpad-categories" role="group" aria-label="Filter applications by category">
          {categories.map((item) => <button type="button" className={category === item ? "is-current" : ""} key={item} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
        </div>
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
      <p className="overview-hint"><kbd>Command</kbd> + <kbd>Space</kbd> Spotlight <span>·</span> <kbd>Alt</kbd> + <kbd>Tab</kbd> Switch apps</p>
    </div>
  );
}

type SpotlightResult = {
  key: string;
  title: string;
  detail: string;
  iconId: AppId;
  projectSlug?: string;
};

export function Spotlight({
  open,
  onClose,
  onLaunch,
}: {
  open: boolean;
  onClose: () => void;
  onLaunch: (id: AppId, projectSlug?: string) => void;
}) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const term = normalizeSearch(query.trim());
    if (!term) return [];
    const appResults: SpotlightResult[] = ALL_APPS.filter((id) => {
      const { title, subtitle, group } = APP_INFO[id];
      return normalizeSearch(`${title} ${subtitle} ${group} ${APP_ALIASES[id] ?? ""}`).includes(term);
    }).map((id) => ({
      key: `app-${id}`,
      title: APP_INFO[id].title,
      detail: `Application · ${APP_INFO[id].group}`,
      iconId: id,
    }));
    const projectResults: SpotlightResult[] = projects.filter((project) =>
      normalizeSearch(`${project.name} ${project.description} ${project.category} ${project.stack.join(" ")}`).includes(term),
    ).map((project) => ({
      key: `project-${project.slug}`,
      title: project.name,
      detail: `Project · ${project.category}`,
      iconId: "software" as AppId,
      projectSlug: project.slug,
    }));
    const skills: SpotlightResult[] = skillGroups.flatMap((group) => group.skills.map((skill) => ({
      key: `skill-${skill}`,
      title: skill,
      detail: `Skill · ${group.name}`,
      iconId: "vscode" as AppId,
    }))).filter((result) => normalizeSearch(`${result.title} ${result.detail}`).includes(term));
    const experienceResults: SpotlightResult[] = normalizeSearch(`${experience.company} ${experience.title} ${experience.description} experience career`).includes(term)
      ? [{ key: "experience", title: experience.company, detail: `${experience.title} · ${experience.start} – ${experience.end}`, iconId: "home" as AppId }]
      : [];
    return [...projectResults, ...appResults, ...skills, ...experienceResults].slice(0, 8);
  }, [query]);

  if (!open) return null;

  return (
    <div className="spotlight-backdrop" role="dialog" aria-modal="true" aria-label="Spotlight search" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="spotlight-panel">
        <label className="spotlight-input"><Search size={21} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && results[0]) { onLaunch(results[0].iconId, results[0].projectSlug); onClose(); } }} placeholder="Spotlight Search" aria-label="Search apps, projects, skills, and experience" /><kbd>Esc</kbd></label>
        {query.trim() && (
          <div className="spotlight-results" role="listbox" aria-label="Search results">
            {results.map((result) => (
              <button type="button" role="option" aria-selected="false" className="spotlight-result" key={result.key} onClick={() => { onLaunch(result.iconId, result.projectSlug); onClose(); }}>
                <AppIcon id={result.iconId} size={23} />
                <span><strong>{result.title}</strong><small>{result.detail}</small></span>
                <span className="spotlight-open-hint">Open</span>
              </button>
            ))}
            {results.length === 0 && <p className="spotlight-empty">No results found for “{query}”.</p>}
          </div>
        )}
        {!query.trim() && <p className="spotlight-hint">Search applications, projects, skills and experience</p>}
      </section>
    </div>
  );
}
