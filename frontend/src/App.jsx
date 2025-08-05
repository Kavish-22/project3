// ✅ Import Area
import React from "react";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Outlet, Link } from "react-router-dom";

// ✅ Drawer Width Constant
const drawerWidth = 200;

// ✅ Main Layout Component
export default function App() {
  return (
    <>
      <CssBaseline />

      {/* 🔷 Header */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap fontWeight="bold">
            🚗 Car Info Portal
          </Typography>
        </Toolbar>
      </AppBar>

      {/* 🔷 Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            top: 64, // height of AppBar
          },
        }}
      >
        <List>
          {["Home", "Login", "Success"].map((text) => (
            <ListItem
              button
              key={text}
              component={Link}
              to={`/${text.toLowerCase()}`}
            >
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* 🔷 Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`,
          mt: "64px", // height of AppBar
          minHeight: "calc(100vh - 64px - 50px)", // minus header and footer
          backgroundColor: "#f0f2f5",
          p: 3,
        }}
      >
        <Outlet />
      </Box>

      {/* 🔷 Footer */}
      <Box
        component="footer"
        sx={{
          textAlign: "center",
          p: 2,
          bgcolor: "#1976D2",
          color: "#fff",
          position: "fixed",
          bottom: 0,
          left: `${drawerWidth}px`,
          width: `calc(100% - ${drawerWidth}px)`,
        }}
      >
        <Typography variant="body2">
          © 2025 Car Info Portal — All rights reserved
        </Typography>
      </Box>
    </>
  );
}
