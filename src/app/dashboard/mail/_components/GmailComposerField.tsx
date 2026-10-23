export interface GmailComposerFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helper?: string;
  required?: boolean;
  inputMode?: "email" | "text";
}

export default function GmailComposerField({
  label,
  value,
  onChange,
  placeholder,
  helper,
  required = false,
  inputMode = "email",
}: GmailComposerFieldProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-brand-deep">
        {label} {required && <span className="font-bold text-red-500">*</span>}
      </span>
      <input
        type="text"
        inputMode={inputMode}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/15"
      />
      {helper && (
        <span className="mt-1.5 block text-mini text-brand-teal/50">
          {helper}
        </span>
      )}
    </label>
  );
}
