import { forwardRef } from 'react';

/**
 * Reusable labelled input built on the shared `.input` / `.field-label` styles.
 * Forwards refs so it works with useFocusOnOpen() and other focus logic.
 */
const Input = forwardRef(function Input(
  { id, name, label, error, hint, className = '', ...props },
  ref
) {
  const inputId = id || name;

  return (
    <div>
      {label && (
        <label className="field-label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        name={name}
        className={`input ${className}`.trim()}
        aria-invalid={Boolean(error)}
        aria-describedby={error && inputId ? `${inputId}-error` : undefined}
        {...props}
      />
      {error ? (
        <p className="field-error" id={inputId ? `${inputId}-error` : undefined} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="field-hint">{hint}</p>
      ) : null}
    </div>
  );
});

export default Input;
