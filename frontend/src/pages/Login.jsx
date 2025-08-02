//import area 

import React, { useState } from "react";
import {
  Paper, Typography, TextField, Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";


export default function Login() {               //Single hook variable
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {             //Single onChange handler
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(form);

    //axios
    
    try {
      await axios.post("http://localhost:1337/api/emails", { data: form });
      navigate("/success");
    } catch (err) {
      alert("Submission failed!");
      console.error(err);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 400, mx: "auto", mt: 8 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Login
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          value={form.email}
          onChange={handleChange}
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          fullWidth
          margin="normal"
          value={form.password}
          onChange={handleChange}
        />
        <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
          Submit
        </Button>
      </form>
    </Paper>
  );
}
