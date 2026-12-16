const ReactJSXAttributes = () => {
  const imageUrl = "https://placeholder.com";
  const imageAlt = "Placeholder image demonstration";
  const isDisabled = false;
  const isRequiredField = true;

  const cardStyle = {
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
    maxWidth: "300px",
  };

  const handleButtonClick = () => {
    alert("Button clicked!");
  };

  return (
    <div className="card-container" style={cardStyle}>
      <h2 title="Hover title text">JSX Attributes</h2>
      <img src={imageUrl} alt={imageAlt} />
      <label htmlFor="username-input">Username:</label>
      <input
        id="username-input"
        type="text"
        placeholder="Enter text..."
        required={isRequiredField}
      />
      <button disabled={isDisabled} onClick={handleButtonClick}>
        Click Me
      </button>
    </div>
  );
};

export default ReactJSXAttributes;
