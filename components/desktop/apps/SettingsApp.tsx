import { Bell, Check, Moon, Palette, Sun, Monitor, LayoutPanelTop, Sparkles } from "lucide-react";
import { useState } from "react";
import type { DesktopSettings, SettingsAppProps } from "@/components/desktop/types";

type SettingsSection = "appearance" | "dock" | "desktop" | "notifications" | "about";

function SettingChoice<T extends string>({
  label,
  active,
  value,
  onSelect,
}: {
  label: string;
  active: boolean;
  value: T;
  onSelect: (value: T) => void;
}) {
  return (
    <button className={active ? "setting-choice is-current" : "setting-choice"} onClick={() => onSelect(value)}>
      {label}{active && <Check size={14} />}
    </button>
  );
}

export default function SettingsApp({ settings, onChange }: SettingsAppProps) {
  const [section, setSection] = useState<SettingsSection>("appearance");
  function update<K extends keyof DesktopSettings>(key: K, value: DesktopSettings[K]) {
    onChange({ ...settings, [key]: value });
  }

  const sections: { id: SettingsSection; label: string; icon: typeof Palette }[] = [
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "dock", label: "Dock", icon: LayoutPanelTop },
    { id: "desktop", label: "Desktop", icon: Sparkles },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "about", label: "About This Mac", icon: Monitor },
  ];

  return (
    <div className="settings-app app-content">
      <aside className="settings-sidebar">
        <div className="settings-user"><span>SP</span><div><strong>Sanjay Paswan</strong><small>Personal desktop</small></div></div>
        <nav className="settings-navigation" aria-label="Settings categories">
          {sections.map(({ id, label, icon: Icon }) => (
            <button type="button" className={`settings-nav${section === id ? " is-current" : ""}`} key={id} onClick={() => setSection(id)} aria-current={section === id ? "page" : undefined}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="settings-main">
        {section === "appearance" && <>
          <p className="app-kicker">PERSONALIZATION</p>
          <h2>Appearance</h2>
          <p className="settings-description">Make this desktop feel like your own.</p>
          <section className="settings-group">
            <h3>Appearance</h3>
            <div className="setting-choices setting-choices--themes">
              <SettingChoice label="Auto" active={settings.theme === "system"} value="system" onSelect={(value) => update("theme", value)} />
              <SettingChoice label="Light" active={settings.theme === "light"} value="light" onSelect={(value) => update("theme", value)} />
              <SettingChoice label="Dark" active={settings.theme === "dark"} value="dark" onSelect={(value) => update("theme", value)} />
            </div>
          </section>
          <section className="settings-group">
            <h3>Liquid Glass</h3>
            <div className="setting-choices setting-choices--themes">
              <SettingChoice label="Clear" active={settings.glassStyle === "clear"} value="clear" onSelect={(value) => update("glassStyle", value)} />
              <SettingChoice label="Tinted" active={settings.glassStyle === "tinted"} value="tinted" onSelect={(value) => update("glassStyle", value)} />
            </div>
          </section>
          <section className="settings-group">
            <h3>Accent colour</h3>
            <div className="accent-choices">
              {(["blue", "purple", "orange"] as const).map((accent) => (
                <button type="button" className={`accent-choice accent-choice--${accent}${settings.accent === accent ? " is-current" : ""}`} key={accent} onClick={() => update("accent", accent)} aria-label={`${accent} accent`} aria-pressed={settings.accent === accent}>
                  {settings.accent === accent && <Check size={14} />}
                </button>
              ))}
            </div>
          </section>
          <section className="settings-group">
            <h3>Wallpaper</h3>
            <div className="wallpaper-choices">
              {(["golden-gate", "paper", "midnight"] as const).map((wallpaper) => (
                <button type="button" key={wallpaper} className={`wallpaper-choice wallpaper-choice--${wallpaper}${settings.wallpaper === wallpaper ? " is-current" : ""}`} onClick={() => update("wallpaper", wallpaper)} aria-label={`${wallpaper === "golden-gate" ? "Golden Gate" : wallpaper === "paper" ? "Golden Gate Sunset" : "Golden Gate Night"} wallpaper`} aria-pressed={settings.wallpaper === wallpaper}><span>{settings.wallpaper === wallpaper && <Check size={14} />}</span><small>{wallpaper === "golden-gate" ? "Golden Gate" : wallpaper === "paper" ? "Sunset" : "Night"}</small></button>
              ))}
            </div>
          </section>
        </>}
        {section === "dock" && <>
          <p className="app-kicker">PERSONALIZATION</p>
          <h2>Dock</h2>
          <p className="settings-description">Choose how your apps appear on the desktop.</p>
          <section className="settings-group">
            <h3>Dock appearance</h3>
            <label className="setting-row"><span>Dock size</span><select value={settings.dockSize} onChange={(event) => update("dockSize", event.target.value as DesktopSettings["dockSize"])}><option value="small">Small</option><option value="medium">Medium</option><option value="large">Large</option></select></label>
            <label className="setting-row"><span>Show Dock</span><input type="checkbox" checked={settings.dockVisible} onChange={(event) => update("dockVisible", event.target.checked)} /></label>
            <label className="setting-row"><span>Dock magnification</span><input type="checkbox" checked={settings.dockMagnification} onChange={(event) => update("dockMagnification", event.target.checked)} /></label>
          </section>
        </>}
        {section === "desktop" && <>
          <p className="app-kicker">PERSONALIZATION</p>
          <h2>Desktop</h2>
          <p className="settings-description">Adjust motion and window appearance.</p>
          <section className="settings-group">
            <h3>Accessibility</h3>
            <label className="setting-row"><span>Window animations</span><input type="checkbox" checked={settings.animations} onChange={(event) => update("animations", event.target.checked)} /></label>
            <label className="setting-row"><span>Translucent windows</span><input type="checkbox" checked={settings.transparency} onChange={(event) => update("transparency", event.target.checked)} /></label>
          </section>
          <section className="settings-group">
            <h3>Keyboard shortcuts</h3>
            <div className="shortcut-setting"><span>Spotlight Search</span><kbd>Control</kbd><b>+</b><kbd>Space</kbd></div>
            <div className="shortcut-setting"><span>Launchpad</span><kbd>F4</kbd></div>
            <div className="shortcut-setting"><span>Terminal</span><kbd>Control</kbd><b>+</b><kbd>Alt</kbd><b>+</b><kbd>T</kbd></div>
          </section>
        </>}
        {section === "notifications" && <>
          <p className="app-kicker">PERSONALIZATION</p>
          <h2>Notifications</h2>
          <p className="settings-description">Choose which portfolio activity appears in Notification Center.</p>
          <section className="settings-group">
            <h3>Notification preferences</h3>
            <label className="setting-row"><span>Allow activity notifications</span><input type="checkbox" checked={settings.notificationsEnabled} onChange={(event) => update("notificationsEnabled", event.target.checked)} /></label>
            <label className="setting-row"><span>Focus mode</span><input type="checkbox" checked={settings.focusMode} onChange={(event) => update("focusMode", event.target.checked)} /></label>
          </section>
          <p className="about-disclaimer">Notifications are generated by opening portfolio apps. No device notifications are read or changed.</p>
        </>}
        {section === "about" && <>
          <p className="app-kicker">SYSTEM INFORMATION</p>
          <h2>About This Mac</h2>
          <div className="about-computer">
            <span className="about-computer-icon"><Monitor size={38} /></span>
            <div><strong>MacBook Pro</strong><small>macOS 27 Golden Gate · Personal desktop</small></div>
          </div>
          <section className="settings-group">
            <div className="setting-row"><span>Owner</span><strong>Sanjay Paswan</strong></div>
            <div className="setting-row"><span>Profession</span><strong>Software Engineer</strong></div>
            <div className="setting-row"><span>Location</span><strong>India</strong></div>
            <div className="setting-row"><span>Website</span><strong>sanjay-paswan.vercel.app</strong></div>
          </section>
          <p className="about-disclaimer">An independent portfolio inspired by desktop operating systems. Not an official Apple product.</p>
        </>}
        <div className="settings-preview"><span>{settings.theme === "light" ? <Sun size={15} /> : settings.theme === "dark" ? <Moon size={15} /> : <Monitor size={15} />}</span><p>Preferences save automatically on this device.</p></div>
      </main>
    </div>
  );
}
