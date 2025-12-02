import React, { useState } from 'react';

function SignUpForm() {
  // Step 1: Define state for each input field
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  // Step 2: Handle input change
  const handleChange = (event) => {
    const { name, value } = event.target;
    // update the field dynamically
    setFormData({ ...formData, [name]: value });
  };

  // Step 3: Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault(); // prevent page refresh
    console.log('Form submitted:', formData);
    alert(`User Registered: ${formData.username}`);
  };

  return (
    <div>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username: </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Email: </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Password: </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default SignUpForm;