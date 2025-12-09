import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function FormPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    showPassword: false,
    countryCode: "+91",
    phone: "",
    country: "",
    city: "",
    pan: "",
    aadhaar: "",
  });

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  const validate = () => {
    let newErrors = {};

    if (!form.firstName.trim()) newErrors.firstName = "First Name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last Name is required";
    if (!form.username.trim()) newErrors.username = "Username is required";
    if (!form.email.includes("@"))
      newErrors.email = "Enter a valid Email address";
    if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!/^\d{10}$/.test(form.phone))
      newErrors.phone = "Phone must be 10 digits";
    if (!form.country.trim()) newErrors.country = "Country is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.pan.trim() || form.pan.length !== 10)
      newErrors.pan = "Enter valid PAN (10 characters)";
    if (!/^\d{12}$/.test(form.aadhaar))
      newErrors.aadhaar = "Enter valid 12-digit Aadhaar";

    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    validate();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    validate();

    if (isValid) {
      navigate("/result", { state: form });
    }
  };

  return (
    <div style={styles.container}>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        {[
          "firstName",
          "lastName",
          "username",
          "email",
          "country",
          "city",
          "pan",
          "aadhaar",
        ].map((field) => (
          <div key={field} style={styles.inputGroup}>
            <input
              type="text"
              name={field}
              placeholder={field.replace(/^\w/, (c) => c.toUpperCase())}
              value={form[field]}
              onChange={handleChange}
              style={{
                ...styles.input,
                borderColor: errors[field] ? "red" : "#ccc",
              }}
            />
            {errors[field] && (
              <p style={styles.error}>{errors[field]}</p>
            )}
          </div>
        ))}

        {/* PHONE FIELD */}
        <div style={styles.inputGroup}>
          <div style={{ display: "flex" }}>
            <select
              name="countryCode"
              value={form.countryCode}
              onChange={handleChange}
              style={styles.codeSelect}
            >
              <option value="+91">+91</option>
              <option value="+1">+1</option>
              <option value="+44">+44</option>
            </select>

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              style={{
                ...styles.input,
                borderColor: errors.phone ? "red" : "#ccc",
                flex: 1,
              }}
            />
          </div>
          {errors.phone && <p style={styles.error}>{errors.phone}</p>}
        </div>

        {/* PASSWORD */}
        <div style={styles.inputGroup}>
          <div style={{ display: "flex" }}>
            <input
              type={form.showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              style={{
                ...styles.input,
                borderColor: errors.password ? "red" : "#ccc",
                flex: 1,
              }}
            />
            <button
              type="button"
              onClick={() =>
                setForm({ ...form, showPassword: !form.showPassword })
              }
              style={styles.showBtn}
            >
              {form.showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && <p style={styles.error}>{errors.password}</p>}
        </div>

        <button disabled={!isValid} style={styles.submitBtn}>
          Submit
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { padding: 20, maxWidth: 400, margin: "auto" },
  form: { display: "flex", flexDirection: "column", gap: 15 },
  inputGroup: { width: "100%" },
  input: { width: "100%", padding: 10, borderRadius: 5, border: "1px solid #ccc" },
  codeSelect: { padding: 10, marginRight: 5 },
  error: { color: "red", margin: 0, fontSize: 12 },
  submitBtn: {
    padding: 12,
    background: "#333",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    opacity: 0.8,
  },
  showBtn: {
    padding: "0 10px",
    marginLeft: 5,
  },
};

export default FormPage;
