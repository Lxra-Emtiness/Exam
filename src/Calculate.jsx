function Calculate({
  weight,
  setWeight,
  height,
  setHeight,
  result,
  setResult,
}) {

  const calculateBMI = () => {
    const bmi = weight / (height * height);
    setResult(bmi.toFixed(2));
  };

  return (
    <div>
      <h2>Calculate BMI</h2>

      <label>น้ำหนัก (kg)</label>
      <br />
      <input
        type="number"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <br /><br />

      <label>ส่วนสูง (m)</label>
      <br />
      <input
        type="number"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <br /><br />

      <button onClick={calculateBMI}>
        Calculate
      </button>

      <h3>Result : {result}</h3>
    </div>
  );
}

export default Calculate;