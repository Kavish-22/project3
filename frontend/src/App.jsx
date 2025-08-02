//import area 

import {
  Box, CssBaseline, AppBar, Toolbar,
  Typography, Drawer, List, ListItem, ListItemText,
} from "@mui/material";
import { Outlet } from "react-router-dom";

const drawerWidth = 200;

// functioin defination area 

export default function App() {

 //2.1  hook variable / state variable 

 //2.2 function defination area 

 //2.3 return statement area 


  return (
    <>
      <CssBaseline />

      {/* Header */}
      <AppBar position="fixed" sx={{ zIndex: 1300 }}>
        <Toolbar>
          <Typography variant="h6" noWrap>
            Car Info Portal 🚗
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            top: "64px",
          },
        }}
      >
        <List>
          {["Home", "Login", "Success"].map((text) => (
            <ListItem button component="a" href={`/${text.toLowerCase()}`} key={text}>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main Outlet Container */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`,
          mt: "64px",
          minHeight: "calc(100vh - 64px - 50px)",
          background: "#f0f2f5",
          p: 3,
        }}
      >
        <Outlet />
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          textAlign: "center",
          p: 2,
          bgcolor: "#1976D2",
          mt: "auto",
          position: "fixed",
          bottom: 0,
          left: drawerWidth,
          width: `calc(100% - ${drawerWidth}px)`,
        }}
      >
        <Typography variant="body2" >
          © 2025 Car Info Portal — All rights reserved
        </Typography>
      </Box>
    </>
  );
}
