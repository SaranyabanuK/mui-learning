import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, Button, Typography, Box } from "@mui/material";

export default function Theme() {
  // Create a custom theme
  const theme = createTheme({
    palette: {
      primary: {
        main: "#ff4da6", // Pink
      },
      secondary: {
        main: "#009688", // Teal
      },
      background: {
        default: "#ffffff", // White background
      },
    },
    typography: {
      fontFamily: "'Poppins', sans-serif",
      h4: {
        fontWeight: "bold",
      },
    },
  });

  // Wrap your app in ThemeProvider
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Resets default browser styles */}
      <Box sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Welcome to our Boutique 
        </Typography>
        <Button variant="contained" color="primary" sx={{ m: 1 }}>
          Shop Now
        </Button>
        <Button variant="outlined" color="secondary" sx={{ m: 1 }}>
          View Collection
        </Button>
      </Box>
    </ThemeProvider>
  );
}
