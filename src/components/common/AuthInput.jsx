
function AuthInput({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  autoComplete,
  maxLength,
}) {
  return (
    <>
      <label htmlFor={id}>{label}</label>

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        maxLength={maxLength}
      />

      {error && (
        <p className="error-message">{error}</p>
      )}
    </>
  );
}

export default AuthInput;
