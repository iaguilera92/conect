import { useState, useEffect, useRef } from "react";
import { Container, Typography, Box, Snackbar, Alert, useMediaQuery, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import "./css/Hero.css";

function AnimatedLine({ text, delay = 0, startDelay = 0, size, color = "#ffffff", weight = 800, stroke, isMobile }) {
  const letters = text.split("");

  return (
    <Typography
      variant="h3"
      className="text"
      sx={{
        fontSize: size || (isMobile ? "1.1rem !important" : "2.2rem !important"),
        whiteSpace: "pre-line",
        textAlign: "center",
        position: "relative",
        display: "inline-block",
        lineHeight: 1,
        marginBottom: 0,
        letterSpacing: "0.02em",
        maxWidth: isMobile ? "92vw" : "none",
      }}
    >
      {letters.map((char, index) => (
        <motion.span
          key={`${char}-${index}-${text}`}
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.25, ease: "easeOut", delay: startDelay + delay + index * 0.03 }}
          style={{
            position: "relative",
            display: "inline-block",
            whiteSpace: "pre",
            color,
            fontWeight: weight,
            textShadow: "0 3px 14px rgba(0,0,0,0.45)",
            WebkitTextStroke: stroke || "0px transparent",
          }}
        >
          {char}
        </motion.span>
      ))}
    </Typography>
  );
}

function Hero({ informationsRef, setVideoReady, onStartClick }) {
  const [openAlert, setOpenAlert] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState(true);
  const [mostrarTransicion, setMostrarTransicion] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const heroRef = useRef(null);

  const rotatingPhrases = [
    "Montaje eléctrico y armado de tableros.",
    "Paneles solares y estaciones de carga.",
  ];

  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const video = document.getElementById("background-video");
    const observer = new IntersectionObserver(([entry]) => {
      entry.isIntersecting ? video?.play() : video?.pause();
    }, { threshold: 0.3 });

    if (video) observer.observe(video);
    return () => video && observer.unobserve(video);
  }, []);

  useEffect(() => {
    const fallback = setTimeout(() => {
      if (loadingVideo) setLoadingVideo(false);
    }, 3000);
    return () => clearTimeout(fallback);
  }, [loadingVideo]);

  useEffect(() => {
    const delay = phraseIndex === 0 ? 7000 : 5000;
    const timeout = setTimeout(() => {
      setPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, delay);
    return () => clearTimeout(timeout);
  }, [phraseIndex, rotatingPhrases.length]);

  return (
    <>
      {mostrarTransicion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "hsl(322.86deg 95.45% 91.37%)",
            zIndex: 9999,
          }}
        />
      )}

      <Box
        ref={heroRef}
        sx={{
          position: "relative",
          height: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            overflow: "hidden",
          }}
        >
          {loadingVideo && (
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                zIndex: 2,
                width: "100%",
                height: "100%",
                backgroundColor: "#ffffff",
                backgroundImage:
                  "radial-gradient(circle at center, rgba(9, 59, 44, 0.08) 0%, rgba(255,255,255,0.96) 42%, rgba(255,255,255,1) 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1.5,
                  px: 2,
                }}
              >
                <Box
                  component={motion.div}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
                  sx={{
                    position: "absolute",
                    width: 118,
                    height: 118,
                    borderRadius: "50%",
                    border: "2px solid rgba(9, 59, 44, 0.12)",
                    borderTopColor: "rgba(7, 110, 90, 0.75)",
                    borderRightColor: "rgba(44, 149, 227, 0.65)",
                    boxShadow: "0 0 34px rgba(44, 149, 227, 0.14)",
                  }}
                />

                <Box
                  component={motion.div}
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  sx={{
                    position: "relative",
                    width: 86,
                    height: 86,
                    borderRadius: "50%",
                    background: "#ffffff",
                    display: "grid",
                    placeItems: "center",
                    boxShadow: "0 10px 28px rgba(15, 27, 40, 0.10)",
                    border: "1px solid rgba(15, 27, 40, 0.08)",
                  }}
                >
                  <Box
                    component="img"
                    src="/logo-oficial.png"
                    alt="Jconect"
                    sx={{
                      width: 68,
                      height: 68,
                      objectFit: "contain",
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.1,
                  }}
                >
                  <Box
                    sx={{
                      width: 34,
                      height: 2,
                      borderRadius: 999,
                      background: "linear-gradient(90deg, rgba(7,110,90,0.1), rgba(7,110,90,0.75))",
                    }}
                  />
                  <Typography
                    sx={{
                      color: "#0f1b28",
                      fontWeight: 900,
                      fontFamily: "'Poppins', sans-serif",
                      letterSpacing: "0.18em",
                      fontSize: { xs: "0.7rem", sm: "0.82rem" },
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Cargando energía
                  </Typography>
                  <Box
                    sx={{
                      width: 34,
                      height: 2,
                      borderRadius: 999,
                      background: "linear-gradient(90deg, rgba(44,149,227,0.75), rgba(44,149,227,0.1))",
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    color: "#48606f",
                    fontSize: { xs: "0.8rem", sm: "0.95rem" },
                    textAlign: "center",
                    lineHeight: 1.5,
                    maxWidth: "26ch",
                  }}
                >
                  {"Preparando soluciones eléctricas para tu proyecto."}
                </Typography>
              </Box>
            </Box>
          )}
          <video
            autoPlay
            muted
            loop
            playsInline
            id="background-video"
            onLoadedData={() => {
              setLoadingVideo(false);
              if (setVideoReady) setVideoReady(true);
            }}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              pointerEvents: "none",
            }}
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
          >
            <source src="video-1.mp4" type="video/mp4" />
          </video>

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              background:
                "linear-gradient(180deg, rgba(5, 12, 19, 0.44) 0%, rgba(5, 12, 19, 0.58) 52%, rgba(5, 12, 19, 0.66) 100%), linear-gradient(135deg, rgba(15, 27, 40, 0.20) 0%, rgba(7, 110, 90, 0.10) 45%, rgba(44, 149, 227, 0.12) 100%)",
            }}
          />
        </Box>

        {!loadingVideo && (
          <Container
            sx={{
              position: "relative",
              color: "white",
              zIndex: 2,
              perspective: "1000px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "170px",
                pt: { xs: 4.8, sm: 6.8 },
                gap: { xs: 0.35, sm: 0.45 },
              }}
            >
              <Box
                sx={{
                  minHeight: { xs: 42, sm: 58 },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AnimatedLine
                  key={`hero-phrase-${phraseIndex}`}
                  text={rotatingPhrases[phraseIndex]}
                  startDelay={0.2}
                  size={
                    phraseIndex === 0
                      ? (isMobile ? "0.72rem !important" : "1.52rem !important")
                      : (isMobile ? "0.8rem !important" : "1.62rem !important")
                  }
                  color="#ffffff"
                  weight={700}
                  stroke={isMobile ? "0.4px rgba(255,255,255,0.65)" : "0.8px rgba(255,255,255,0.75)"}
                />
              </Box>

              {showButton && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <Box sx={{ mt: isMobile ? 8 : 6 }}>
                    <button
                      className="btn-3"
                      onClick={() => {
                        if (informationsRef?.current) {
                          const offset = 92;
                          const y = informationsRef.current.getBoundingClientRect().top + window.scrollY - offset;
                          window.scrollTo({ top: y, behavior: "smooth" });
                        }
                      }}
                    >
                      <span>Trabajos</span>
                    </button>
                  </Box>
                </motion.div>
              )}
            </Box>
          </Container>
        )}

        <Snackbar
          open={openAlert}
          autoHideDuration={4000}
          onClose={() => setOpenAlert(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert onClose={() => setOpenAlert(false)} severity="success" sx={{ width: "100%" }}>
            Revisa nuestros servicios y catálogo. Bienvenido.
          </Alert>
        </Snackbar>
      </Box>
    </>
  );
}

export default Hero;


