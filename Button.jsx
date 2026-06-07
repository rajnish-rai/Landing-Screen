function Button({ text, bgColor, textColor, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "14px",
        border: "none",
        borderRadius: "8px",
        background: bgColor,
        color: textColor,
        fontWeight: "600",
        cursor: "pointer",
      }}
    >
      {text}
    </button>
  );
}

export default Button;
