function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  name,
}) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <label
        style={{
          color: "#6C25FF",
          fontSize: "13px",
          fontWeight: "600",
          display: "block",
          marginBottom: "5px",
        }}
      >
        {label}
      </label>

      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "12px",
          border: "1px solid #CBCBCB",
          borderRadius: "6px",
          outline: "none",
        }}
      />
    </div>
  );
}

export default InputField;