import React, { useEffect } from "react";
import { useStore } from "../Stores/color.store.js";
import { Button, Typography, Box } from "@mui/material";

import { HiOutlineAdjustments } from "react-icons/hi";


const ColorMode = ({ toggleTheme, darkMode }) => {
  const {  color, setColor, resetColor } = useStore();

  const colors = [
    "#9195F6",
    "#EE99C2",
    "#8E7AB5",
    "#3D3B40",
    "#7360DF",
    "#E7BCDE",
    "#D988B9",
    "#8DDFCB",
  ];

  return (
    <div className="fixed right-0 top-29 z-50">
      <div className="group flex">
        <HiOutlineAdjustments className="text-5xl text-cyan-200 bg-black mr-2 rounded-2xl" />
        <div className="hidden group-hover:block   duration-300">
          <Box
            sx={{
              width: 230,
              height: 400,
              p: 2,
              bgcolor: darkMode ? "grey.900" : "grey.100",
              color: darkMode ? "white" : "black",
              borderRadius: 2,
              overflowY: "scroll",
            }}
          >
            <Button
              variant="contained"
              fullWidth
              onClick={() => toggleTheme(!darkMode)}
              sx={{ mb: 2 }}
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </Button>
            <Typography variant="h6" sx={{ mb: 2, textAlign: "center" }}>
              Color Scheme
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-around",
                gap: 3,
              }}
            >
              {colors.map((clr) => (
                <Box
                  key={clr}
                  onClick={() => setColor(clr)}
                  sx={{
                    width: 65,
                    height: 65,
                    borderRadius: 3,
                    bgcolor: clr,
                    cursor: "pointer",
                    border:
                      clr === color
                        ? "3px solid white"
                        : "2px solid transparent",
                  }}
                />
              ))}
            </Box>
            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 3, bgcolor: color }}
              onClick={resetColor}
            >
              Reset Color
            </Button>
          </Box>
        </div>
      </div>
    </div>
  );
};

export default ColorMode;
