function InputField({ label, id, error, className = '', ...props }) {
  return (
    <label className={`field ${className}`} htmlFor={id}>
      <span className="field-label">{label}</span>
      <input id={id} className={`field-input ${error ? 'field-input-error' : ''}`} {...props} />
      {error && <span className="field-error">{error}</span>}
    </label>
  )
}

export default InputField