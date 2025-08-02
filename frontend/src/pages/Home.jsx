import React from "react";
import { Typography, Paper } from "@mui/material";

export default function Home() {
  return (
    <Paper sx={{ p: 4, textAlign: "center", mt: 8 }}>
      <Typography variant="h5">🏠 Welcome to Car Info Portal</Typography>
    </Paper>
  );
}
