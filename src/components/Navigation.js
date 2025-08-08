import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  Button
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

export default function Navigation() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const menuItems = ["Home", "About", "Services", "Contact"];

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Top Navbar */}
      <AppBar position="static">
        <Toolbar>
          {/* Menu button for Drawer */}
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={toggleDrawer(true)}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          {/* App title */}
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            My MUI App 
          </Typography>

          {/* Right side buttons */}
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>

      {/* Side Drawer */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
          <List>
            {menuItems.map((text, index) => (
              <ListItem button key={index}>
                <ListItemText primary={text} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}
