import type { Project } from "@/data/portfolio";

export type AppId =
  | "home"
  | "files"
  | "terminal"
  | "firefox"
  | "vscode"
  | "github"
  | "resume"
  | "software"
  | "settings"
  | "mail"
  | "trash";

export type DesktopSettings = {
  theme: "system" | "light" | "dark";
  accent: "orange" | "purple" | "blue";
  wallpaper: "golden-gate" | "midnight" | "paper";
  glassStyle: "clear" | "tinted";
  dockVisible: boolean;
  dockSize: "small" | "medium" | "large";
  dockMagnification: boolean;
  transparency: boolean;
  notificationsEnabled: boolean;
  focusMode: boolean;
  animations: boolean;
};

export type DesktopNotification = {
  id: string;
  appId: AppId;
  title: string;
  message: string;
  createdAt: string;
};

export type DesktopWindowState = {
  id: AppId;
  x: number;
  y: number;
  width: number;
  height: number;
  maximized: boolean;
  minimized: boolean;
  projectSlug?: string;
};

export type DesktopAppProps = {
  onLaunch: (id: AppId, projectSlug?: string) => void;
};

export type SettingsAppProps = {
  settings: DesktopSettings;
  onChange: (settings: DesktopSettings) => void;
};

export type ProjectAppProps = DesktopAppProps & {
  projectSlug?: string;
};

export type ProjectRecord = Project;
