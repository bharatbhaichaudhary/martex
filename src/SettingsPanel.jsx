import { useDispatch, useSelector } from "react-redux";
import { toggleMode, setPrimaryColor, resetColor } from "./features/theme/themeSlice";
import { Box, Button, Typography, Grid } from "@mui/material";

export default function SettingsPanel() {
  const dispatch = useDispatch();
  const { mode, primaryColor } = useSelector((state) => state.theme);

  const colors = ["#e91e63", "#9c27b0", "#3f51b5", "#2196f3", "#f44336", "#4caf50"];

  return (
    <Box
      sx={{
        p: 3,
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Typography variant="h4" gutterBottom>
        {mode === "light" ? "Light Mode" : "Dark Mode"}
      </Typography>

      {/* Toggle Dark/Light */}
      <Button
        variant="contained"
        onClick={() => dispatch(toggleMode())}
        sx={{ mb: 3 }}
      >
        Toggle {mode === "light" ? "Dark" : "Light"} Mode
      </Button>

      {/* Color Scheme */}
      <Typography variant="h6" gutterBottom>
        Color Scheme
      </Typography>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {colors.map((color) => (
          <Grid item key={color}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: "8px",
                bgcolor: color,
                cursor: "pointer",
                border: primaryColor === color ? "3px solid black" : "2px solid white",
              }}
              onClick={() => dispatch(setPrimaryColor(color))}
            />
          </Grid>
        ))}
      </Grid>

      {/* Reset */}
      <Button variant="contained" onClick={() => dispatch(resetColor())}>
        Reset Color
      </Button>
    </Box>
  );
}
