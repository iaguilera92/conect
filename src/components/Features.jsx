import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container, Typography, Box, useTheme, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";

const toDataUri = (svg) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

const makeArtwork = (type) => {
  const commonBg = `
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0f1b28"/>
        <stop offset="55%" stop-color="#17314a"/>
        <stop offset="100%" stop-color="#0b111a"/>
      </linearGradient>
      <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="700" rx="48" fill="url(#bg)"/>
    <circle cx="180" cy="140" r="150" fill="#ffffff" opacity="0.06"/>
    <circle cx="1020" cy="110" r="120" fill="#ffffff" opacity="0.04"/>
    <circle cx="940" cy="590" r="180" fill="#ffffff" opacity="0.04"/>
    <path d="M0 500 C200 430, 340 620, 520 540 S860 420, 1200 520" stroke="#ffffff" stroke-opacity="0.08" stroke-width="8" fill="none"/>
  `;

  const visuals = {
    industrial: `
      ${commonBg}
      <rect x="110" y="220" width="320" height="250" rx="18" fill="#132537" stroke="#ffffff" stroke-opacity="0.18"/>
      <rect x="155" y="260" width="70" height="210" rx="10" fill="#1d3a54"/>
      <rect x="250" y="300" width="45" height="170" rx="10" fill="#1d3a54"/>
      <rect x="315" y="280" width="80" height="190" rx="10" fill="#1d3a54"/>
      <path d="M580 135 L500 330 H600 L530 520 L760 270 H655 L725 135 Z" fill="#ffcf4d"/>
      <rect x="470" y="515" width="320" height="28" rx="14" fill="#ffffff" fill-opacity="0.15"/>
      <rect x="820" y="200" width="220" height="220" rx="110" fill="#ffffff" fill-opacity="0.08"/>
      <path d="M930 220 L885 315 H940 L905 390" stroke="#ffffff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    `,
    automation: `
      ${commonBg}
      <rect x="130" y="170" width="940" height="360" rx="28" fill="#0f1f2f" stroke="#ffffff" stroke-opacity="0.14"/>
      <circle cx="310" cy="350" r="92" fill="none" stroke="#2c95e3" stroke-width="18"/>
      <circle cx="310" cy="350" r="22" fill="#ffffff"/>
      <circle cx="310" cy="350" r="128" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="8"/>
      <path d="M310 222 V150 M310 478 V550 M182 350 H110 M438 350 H510" stroke="#ffffff" stroke-opacity="0.45" stroke-width="10" stroke-linecap="round"/>
      <circle cx="310" cy="150" r="16" fill="#2c95e3"/>
      <circle cx="310" cy="550" r="16" fill="#2c95e3"/>
      <circle cx="110" cy="350" r="16" fill="#2c95e3"/>
      <circle cx="510" cy="350" r="16" fill="#2c95e3"/>
      <path d="M650 250 h190 v40 h-190z M650 330 h280 v40 h-280z M650 410 h230 v40 h-230z" fill="#ffffff" fill-opacity="0.14"/>
      <circle cx="915" cy="250" r="16" fill="#ffcf4d"/>
      <circle cx="965" cy="250" r="16" fill="#ffcf4d"/>
      <circle cx="880" cy="330" r="16" fill="#ffcf4d"/>
      <circle cx="940" cy="330" r="16" fill="#ffcf4d"/>
      <circle cx="840" cy="410" r="16" fill="#ffcf4d"/>
      <circle cx="910" cy="410" r="16" fill="#ffcf4d"/>
    `,
    maintenance: `
      ${commonBg}
      <circle cx="330" cy="350" r="140" fill="none" stroke="#f08b32" stroke-width="18"/>
      <circle cx="330" cy="350" r="58" fill="#ffffff" fill-opacity="0.12"/>
      <path d="M330 180 v45 M330 475 v45 M160 350 h45 M455 350 h45 M220 240 l32 32 M440 460 l32 32 M220 460 l32 -32 M440 240 l32 -32" stroke="#ffffff" stroke-opacity="0.8" stroke-width="12" stroke-linecap="round"/>
      <path d="M640 250 l70 -70 65 65 -70 70 -45 -10 -85 85 28 28 -55 55 -85 -85 55 -55 28 28 85 -85 -10 -45z" fill="#ffcf4d"/>
      <rect x="790" y="210" width="270" height="250" rx="28" fill="#ffffff" fill-opacity="0.08" stroke="#ffffff" stroke-opacity="0.14"/>
      <path d="M850 390 h150" stroke="#ffffff" stroke-width="18" stroke-linecap="round"/>
      <path d="M900 330 l80 80" stroke="#ffffff" stroke-width="18" stroke-linecap="round"/>
      <circle cx="930" cy="300" r="26" fill="#f08b32"/>
    `,
    wiring: `
      ${commonBg}
      <rect x="120" y="210" width="960" height="280" rx="32" fill="#0f1f2f" stroke="#ffffff" stroke-opacity="0.14"/>
      <path d="M210 300 h180 l90 90 h210 l110 -110 h120" stroke="#ffffff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M210 390 h210 l110 -110 h170" stroke="#2c95e3" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M210 250 h120 l70 70 h140" stroke="#ffcf4d" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="210" cy="300" r="14" fill="#ffffff"/>
      <circle cx="390" cy="300" r="14" fill="#ffffff"/>
      <circle cx="480" cy="390" r="14" fill="#ffffff"/>
      <circle cx="690" cy="390" r="14" fill="#ffffff"/>
      <circle cx="800" cy="280" r="14" fill="#ffffff"/>
      <circle cx="920" cy="280" r="14" fill="#ffffff"/>
      <circle cx="210" cy="250" r="14" fill="#ffffff"/>
      <circle cx="330" cy="250" r="14" fill="#ffffff"/>
      <circle cx="400" cy="320" r="14" fill="#ffffff"/>
      <rect x="860" y="135" width="190" height="180" rx="24" fill="#ffffff" fill-opacity="0.08"/>
      <path d="M920 165 v85 M880 207 h80" stroke="#ffcf4d" stroke-width="18" stroke-linecap="round"/>
    `,
  };

  return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700">${visuals[type]}</svg>`);
};

function Features() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [reveal, setReveal] = useState(false);
  const loaderTransitionRef = useRef(false);
  const revealTimerRef = useRef(null);
  const openWhatsApp = (service) => {
    const message = `Hola, me interesa cotizar ${service}.`;
    const url = `https://wa.me/56963934443?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    let done = false;
    const forceReveal = () => {
      if (done) return;
      done = true;
      if (revealTimerRef.current) {
        window.clearTimeout(revealTimerRef.current);
        revealTimerRef.current = null;
      }
      setReveal(true);
    };

    const scheduleReveal = (delay) => {
      if (revealTimerRef.current) {
        window.clearTimeout(revealTimerRef.current);
      }

      revealTimerRef.current = window.setTimeout(() => {
        forceReveal();
      }, delay);
    };

    const onLoaderFadeStart = () => {
      loaderTransitionRef.current = true;
      scheduleReveal(isMobile ? 90 : 140);
    };

    const onReady = () => {
      if (loaderTransitionRef.current || document.documentElement.dataset.loaderTransition === "1") return;
      forceReveal();
    };

    const onLoaderFadeEnd = () => {
      loaderTransitionRef.current = false;
    };

    window.addEventListener("app:loader-fade-start", onLoaderFadeStart);
    window.addEventListener("app:ready", onReady);
    window.addEventListener("app:loader-fade-end", onLoaderFadeEnd);

    if (document.documentElement.dataset.loaderTransition === "1") {
      loaderTransitionRef.current = true;
      scheduleReveal(isMobile ? 90 : 140);
    } else if (document.documentElement.dataset.appReady === "1") {
      forceReveal();
    }

    const fallback = setTimeout(forceReveal, 5000);
    return () => {
      window.removeEventListener("app:loader-fade-start", onLoaderFadeStart);
      window.removeEventListener("app:ready", onReady);
      window.removeEventListener("app:loader-fade-end", onLoaderFadeEnd);
      clearTimeout(fallback);
      if (revealTimerRef.current) {
        window.clearTimeout(revealTimerRef.current);
        revealTimerRef.current = null;
      }
    };
  }, [isMobile]);

  const gridVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.22 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.35, ease: "easeOut" },
    },
  };

  const options = useMemo(
    () => [
      {
        label: "Electricidad Industrial",
        mobileLabel: "Electricidad\nIndustrial",
        image: makeArtwork("industrial"),
      },
      {
        label: "Automatización y Control",
        mobileLabel: "Automatización\ny Control",
        image: makeArtwork("automation"),
      },
      {
        label: "Mantenimiento Industrial",
        mobileLabel: "Mantenimiento\nIndustrial",
        labelSx: { xs: "0.64rem", sm: "0.82rem", md: "0.86rem" },
        image: makeArtwork("maintenance"),
      },
      {
        label: "Canalizaciones e Instalaciones",
        mobileLabel: "Canalizaciones\ne Instalaciones",
        image: makeArtwork("wiring"),
      },
    ],
    []
  );

  return (
    <Box
      id="category-features-section"
      sx={{
        background: "#ffffff",
        pt: { xs: 2.2, sm: 0.6 },
        pb: 0,
      }}
    >
      <Container sx={{ maxWidth: { xs: "900px !important", md: "1220px !important" } }}>
        <Box
          sx={{
            borderRadius: 4,
            pt: { xs: 0.5, sm: 1.2 },
            px: { xs: 2, sm: 3 },
            pb: { xs: 0.9, sm: 2.2 },
            background: "transparent",
            boxShadow: "none",
          }}
        >
          <Typography
            sx={{
              textAlign: "center",
              fontWeight: 900,
              fontSize: { xs: "1.28rem", sm: "1.92rem" },
              fontFamily: "'Poppins', sans-serif",
              mb: { xs: 0.02, sm: 0.16 },
              color: "#102130",
              letterSpacing: "-0.02em",
              textShadow: "0 1px 0 rgba(255,255,255,0.38)",
              position: "relative",
              display: "inline-block",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            {"Nuestros servicios"}
          </Typography>

          <Box
            sx={{
              width: { xs: 92, sm: 124 },
              height: 3,
              borderRadius: 999,
              mx: "auto",
              mt: { xs: -0.28, sm: -0.2 },
              mb: { xs: 2.0, sm: 2.2 },
              background: "linear-gradient(90deg, rgba(7,110,90,0.15), rgba(44,149,227,0.9), rgba(7,110,90,0.15))",
            }}
          />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" },
              mt: { xs: 0.6, sm: 0.8 },
              gap: { xs: 1.0, sm: 1.4 },
              justifyItems: "stretch",
              alignItems: "start",
            }}
            component={motion.div}
            variants={gridVariants}
            initial="hidden"
            animate={reveal ? "visible" : "hidden"}
          >
            {options.map((option) => (
              <Box
                key={option.label}
                component={motion.div}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                role="button"
                tabIndex={0}
                onClick={() => openWhatsApp(option.label)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openWhatsApp(option.label);
                  }
                }}
                sx={{
                  width: "100%",
                  minWidth: 0,
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform 0.2s ease",
                    "&:focus-visible": {
                      transform: "translateY(-2px)",
                    },
                    "&:hover": {
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      borderRadius: 3,
                      border: "1px solid rgba(10,38,30,0.16)",
                      overflow: "hidden",
                      boxShadow: "0 8px 18px rgba(0,0,0,0.12)",
                    }}
                  >
                    <Box
                      component="img"
                      src={option.image}
                      alt={option.label}
                      sx={{
                        width: "100%",
                        height: { xs: 128, sm: 145 },
                        objectFit: "cover",
                        objectPosition: "center center",
                        display: "block",
                        background: "linear-gradient(180deg, #102030 0%, #1d3448 100%)",
                      }}
                    />
                  </Box>

                  <Box sx={{ pt: 1.05, px: 0.5 }}>
                    <Typography
                      sx={{
                        textAlign: "center",
                        fontWeight: 800,
                        fontSize: option.labelSx ?? { xs: "0.74rem", sm: "0.92rem", md: "0.86rem" },
                        color: "#0f1b28",
                        lineHeight: { xs: 1.08, sm: 1.08 },
                        whiteSpace: { xs: "pre-line", sm: "nowrap" },
                        overflow: "hidden",
                        textOverflow: "clip",
                        letterSpacing: "0.01em",
                        textShadow: "0 1px 0 rgba(255,255,255,0.25)",
                        width: "100%",
                        minHeight: { xs: 34, sm: "auto" },
                      }}
                    >
                      {isMobile ? option.mobileLabel ?? option.label : option.label}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>

          <Box
            sx={{
              position: "relative",
              mt: { xs: 2.4, sm: 3.2 },
              minHeight: { xs: 170, sm: 210, md: 220 },
              borderRadius: { xs: 3, sm: 4 },
              overflow: "hidden",
              boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
            }}
          >
            <Box
              component="video"
              src="/video-2.mp4"
              autoPlay
              muted
              loop
              playsInline
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center center",
                filter: "saturate(1.05) contrast(1.02)",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(2,14,10,0.18) 0%, rgba(2,14,10,0.52) 100%)",
              }}
            />

            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: { xs: 2.2, sm: 4 },
                py: { xs: 6.5, sm: 6 },
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  color: "#f8fbff",
                  fontWeight: 900,
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: { xs: "1.1rem", sm: "1.45rem", md: "1.7rem" },
                  lineHeight: 1.12,
                  letterSpacing: "0.02em",
                  textShadow: "0 6px 18px rgba(0,0,0,0.35)",
                  maxWidth: "19ch",
                  mt: 0.5,
                }}
              >
                {"Energía confiable para hogares, retail e industria"}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Features;

