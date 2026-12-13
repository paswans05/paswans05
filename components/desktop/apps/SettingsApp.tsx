import { Check, Moon, Palette, Sun } from "lucide-react";
import type { DesktopSettings, SettingsAppProps } from "@/components/desktop/types";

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
  function update<K extends keyof DesktopSettings>(key: K, value: DesktopSettings[K]) {
    onChange({ ...settings, [key]: value });
  }

  return (
    <div className="settings-app app-content">
      <aside className="settings-sidebar">
        <div className="settings-user"><span>SP</span><div><strong>Sanjay Paswan</strong><small>Personal desktop</small></div></div>
        <div className="settings-nav is-current"><Palette size={15} /> Appearance</div>
      </aside>
      <main className="settings-main">
        <p className="app-kicker">PERSONALIZATION</p>
        <h2>Appearance</h2>
        <p className="settings-description">Make this desktop feel like your own.</p>
        <section className="settings-group">
          <h3>Style</h3>
          <div className="setting-choices setting-choices--themes">
            <SettingChoice label="Light" active={settings.theme === "light"} value="light" onSelect={(value) => update("theme", value)} />
            <SettingChoice label="Dark" active={settings.theme === "dark"} value="dark" onSelect={(value) => update("theme", value)} />
          </div>
        </section>
        <section className="settings-group">
          <h3>Accent colour</h3>
          <div className="accent-choices">
            {(["orange", "purple", "blue"] as const).map((accent) => (
              <button className={`accent-choice accent-choice--${accent}${settings.accent === accent ? " is-current" : ""}`} key={accent} onClick={() => update("accent", accent)} aria-label={`${accent} accent`} aria-pressed={settings.accent === accent}>
                {settings.accent === accent && <Check size={14} />}
              </button>
            ))}
          </div>
        </section>
        <section className="settings-group">
          <h3>Wallpaper</h3>
          <div className="wallpaper-choices">
            {(["aubergine", "dusk", "paper"] as const).map((wallpaper) => (
              <button key={wallpaper} className={`wallpaper-choice wallpaper-choice--${wallpaper}${settings.wallpaper === wallpaper ? " is-current" : ""}`} onClick={() => update("wallpaper", wallpaper)} aria-label={`${wallpaper} wallpaper`} aria-pressed={settings.wallpaper === wallpaper}><span>{settings.wallpaper === wallpaper && <Check size={14} />}</span><small>{wallpaper}</small></button>
            ))}
          </div>
        </section>
        <section className="settings-group">
          <h3>Desktop</h3>
          <label className="setting-row"><span>Show dock</span><input type="checkbox" checked={settings.dockVisible} onChange={(event) => update("dockVisible", event.target.checked)} /></label>
          <label className="setting-row"><span>Window animations</span><input type="checkbox" checked={settings.animations} onChange={(event) => update("animations", event.target.checked)} /></label>
        </section>
        <div className="settings-preview"><span>{settings.theme === "light" ? <Sun size={15} /> : <Moon size={15} />}</span><p>Settings save automatically on this device.</p></div>
      </main>
    </div>
  );
}
