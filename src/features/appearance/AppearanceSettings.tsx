import type { Appearance, Theme, Accent, Detail } from "./model";
import "./appearance.scss";

const themes: { value: Theme; label: string }[] = [
  { value: "system", label: "Системная" },
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
];
const accents: { value: Accent; label: string }[] = [
  { value: "teal", label: "Бирюза" },
  { value: "graphite", label: "Графит" },
];
const details: { value: Detail; label: string }[] = [
  { value: "ochre", label: "Охра" },
  { value: "teal", label: "Бирюза" },
];

type Props = {
  appearance: Appearance;
  onChange: (value: Appearance) => void;
  onReset: () => void;
  storageError: boolean;
};

export function AppearanceSettings({
  appearance,
  onChange,
  onReset,
  storageError,
}: Props) {
  return (
    <div className="appearance-settings">
      <p className="settings-intro">Немного больше вашего настроения.</p>
      <fieldset>
        <legend>Тема</legend>
        <div className="setting-options">
          {themes.map(({ value, label }) => (
            <label key={value}>
              <input
                type="radio"
                name="theme"
                value={value}
                checked={appearance.theme === value}
                onChange={() => onChange({ ...appearance, theme: value })}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <p>Системная тема следует настройкам устройства.</p>
      </fieldset>
      <fieldset>
        <legend>Основной акцент</legend>
        <div className="setting-options">
          {accents.map(({ value, label }) => (
            <label key={value}>
              <input
                type="radio"
                name="accent"
                checked={appearance.accent === value}
                onChange={() => onChange({ ...appearance, accent: value })}
              />
              <span>
                <i className={`swatch swatch-${value}`} />
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Детали</legend>
        <div className="setting-options">
          {details.map(({ value, label }) => (
            <label key={value}>
              <input
                type="radio"
                name="detail"
                checked={appearance.detail === value}
                onChange={() => onChange({ ...appearance, detail: value })}
              />
              <span>
                <i className={`swatch swatch-${value}`} />
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <button
        className="button button-secondary"
        type="button"
        onClick={onReset}
      >
        Сбросить настройки
      </button>
      <p className="storage-note" role="status">
        {storageError
          ? "Браузер не разрешил сохранить настройки. Они действуют до перезагрузки страницы."
          : "Настройки сохраняются в этом браузере."}
      </p>
    </div>
  );
}
