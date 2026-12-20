import { inputCls } from "./ui";

export function Choix({ label, valeur, options, surChoix }: { label: string; valeur: string; options: (readonly [string, string])[]; surChoix: (v: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <select value={valeur} onChange={(e) => surChoix(e.target.value)} className={`${inputCls} mt-1`}>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  );
}
