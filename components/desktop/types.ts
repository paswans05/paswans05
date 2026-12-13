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
  | "trash";

export type DesktopSettings = {
  theme: "light" | "dark";
  accent: "orange" | "purple" | "blue";
  wallpaper: "aubergine" | "dusk" | "paper";
  dockVisible: boolean;
  animations: boolean;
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
