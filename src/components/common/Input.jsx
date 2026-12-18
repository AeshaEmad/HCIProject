/**
 * Reusable Input component with optional label, hint, and error.
 */
export default function Input({
  label,
  hint,
  error,
  id,
  className = '',
  ...props
}) {
  const inputId = id || props.name;
  return (
    <div className={`field ${className}`.trim()}>
      {label && (
        <label className="field-label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input id={inputId} className="input" {...props} />
      {hint && !error && <p className="field-hint">{hint}</p>}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
