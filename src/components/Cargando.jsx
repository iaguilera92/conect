import React, { useEffect, useState } from "react";
import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import "./css/Cargando.css";

const Cargando = () => {
  const [glow, setGlow] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const timer = setTimeout(() => setGlow(true), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#ffffff",
        zIndex: 9999,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at center, rgba(44,149,227,0.11) 0%, rgba(255,255,255,0.96) 38%, rgba(255,255,255,1) 100%)",
          zIndex: 1,
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: "translateY(-4%)",
          px: 2,
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "grid",
            placeItems: "center",
            width: isMobile ? 126 : 168,
            height: isMobile ? 126 : 168,
            mb: 2,
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: isMobile ? 10 : 16,
              borderRadius: "50%",
              border: "2px solid rgba(15,27,40,0.10)",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.35)",
            }}
          />

          <Box
            component={motion.div}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            sx={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background:
                "conic-gradient(from 0deg, rgba(255,255,255,0) 0deg 260deg, rgba(0,47,119,1) 260deg 302deg, rgba(255,255,255,0) 302deg 360deg)",
              padding: "4px",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))",
              mask:
                "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))",
              boxShadow: "0 0 16px rgba(0,47,119,0.14)",
              filter: "drop-shadow(0 0 4px rgba(0,47,119,0.06))",
            }}
          />

          <Box
            component={motion.div}
            animate={{ scale: [1, 1.045, 1], y: [0, -1, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            sx={{
              width: isMobile ? 84 : 104,
              height: isMobile ? 84 : 104,
              borderRadius: "50%",
              background: "#ffffff",
              border: "1px solid rgba(5,50,122,0.08)",
              boxShadow: "0 16px 34px rgba(15,27,40,0.10), inset 0 1px 0 rgba(255,255,255,0.92)",
              display: "grid",
              placeItems: "center",
              position: "relative",
              zIndex: 1,
            }}
          >
            <motion.img
              src="/logo-oficial.png"
              alt="Jconect"
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              style={{
                width: isMobile ? 74 : 92,
                height: isMobile ? 74 : 92,
                objectFit: "contain",
              }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            gap: 0.8,
            mb: 2,
            minHeight: 18,
          }}
        >
          {["rgb(0, 47, 119)", "rgba(15, 27, 40, 0.52)", "rgba(15, 27, 40, 0.32)"].map((color, i) => (
            <motion.div
              key={i}
              animate={{
                scaleY: glow ? [0.72, 1.52, 0.72] : 1,
                opacity: [0.55, 1, 0.55],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.78,
                delay: i * 0.1,
                ease: "easeInOut",
              }}
              style={{
                width: 5,
                height: 18,
                borderRadius: 999,
                backgroundColor: color,
                boxShadow:
                  color === "rgb(0, 47, 119)"
                    ? "0 0 12px rgba(0,47,119,0.18)"
                    : "0 0 0 rgba(0,0,0,0)",
              }}
            />
          ))}
        </Box>

        <Typography
          component={motion.p}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
          sx={{
            mt: 0.8,
            color: "#4f6170",
            fontFamily: "'Poppins', sans-serif",
            fontSize: isMobile ? "0.83rem" : "0.95rem",
            textAlign: "center",
            maxWidth: "28ch",
            lineHeight: 1.55,
          }}
        >
          Preparando soluciones eléctricas para tu proyecto.
        </Typography>
      </Box>
    </Box>
  );
};

export default Cargando;
