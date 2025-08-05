// src/Login.jsx

import React, { useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // 🔄 Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🚀 Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:1337/api/emails", {
        data: {
          email: form.email,
          password: form.password,
        },
      });

      // ✅ Show success toast with icon
      toast.success("🚀 Login Successful", {
        position: "top-center",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
      });

      // ⏱️ Delay navigation to show the toast first
      setTimeout(() => {
        navigate("/success", {
          state: {
            email: form.email,
            password: form.password,
          },
        });
      }, 2100);
    } catch (err) {
      console.error(err);
      // ❌ Show error toast
      toast.error("❌ Login Failed. Please try again.", {
        position: "top-center",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
      });
    }
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      {/* 🎥 Background Video */}
      <Box
        component="video"
        autoPlay
        loop
        muted
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          minWidth: "100%",
          minHeight: "100%",
          objectFit: "cover",
          zIndex: -1,
        }}
      >
        <source src="/bg_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </Box>

      {/* 🧊 Login Form */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: 2,
        }}
      >
        <Paper
          elevation={10}
          sx={{
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            color: "#fff",
            padding: 4,
            borderRadius: 4,
            backdropFilter: "blur(10px)",
            width: "100%",
            maxWidth: 400,
          }}
        >
          <Typography variant="h5" align="center" gutterBottom>
            Car Login Portal 🔐
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              margin="normal"
              required
              InputLabelProps={{ style: { color: "#ccc" } }}
              InputProps={{ style: { color: "#fff" } }}
            />
            <TextField
              fullWidth
              type="password"
              label="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
              margin="normal"
              required
              InputLabelProps={{ style: { color: "#ccc" } }}
              InputProps={{ style: { color: "#fff" } }}
            />
            <Button
              fullWidth
              variant="contained"
              color="primary"
              type="submit"
              sx={{ mt: 2 }}
            >
              SUBMIT
            </Button>
          </form>
        </Paper>
      </Box>

      {/* 🔔 Toast container */}
      <ToastContainer />
    </Box>
  );
}
