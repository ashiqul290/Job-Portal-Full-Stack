import React from "react";

export default function Input({
  label,
  type = "text",
  name,
  value,
  placeholder,
  onChange,
  error,
  required = false,
  multiLine = false,
  rows = 4,
  className = "",
  ...props
}) {
  const inputStyles = `w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-900 border ${
    error ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
  } rounded-xl focus:outline-none focus:ring-2 focus:bg-white dark:focus:bg-slate-950 transition-all`;

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-xs font-semibold text-muted-foreground flex items-center gap-0.5">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {multiLine ? (
        <textarea
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          rows={rows}
          required={required}
          className={inputStyles}
          {...props}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          required={required}
          className={inputStyles}
          {...props}
        />
      )}

      {error && <span className="text-xs text-red-500 mt-0.5">{error}</span>}
    </div>
  );
}
