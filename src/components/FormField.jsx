export default function FormField({
  id,
  label,
  placeholder,
  value,
  onChange,
  hint,
  multiline = false,
}) {
  const Element = multiline ? "textarea" : "input";

  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <Element
        id={id}
        name={id}
        className="field__control"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={multiline ? 3 : undefined}
      />
      {hint && <p className="field__hint">{hint}</p>}
    </div>
  );
}
