import React, { useState } from "react";
import { Box, Typography, Container, Grid, ListItem, ListItemIcon, ListItemText, useMediaQuery, useTheme, Snackbar, Alert } from "@mui/material";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ElectricBoltRounded } from "@mui/icons-material";
import "./css/Informations.css";
import ContactoForm from "./ContactoForm";

const journeySteps = [
  {
    text: "Diagnóstico inicial",
    desc: "Levantamos el estado de la instalación y detectamos oportunidades de mejora desde el primer contacto.",
    hideLine: false,
  },
  {
    text: "Bases seguras",
    desc: "Definimos la solución técnica y dejamos la base lista para operar con tranquilidad.",
    hideLine: false,
  },
  {
    text: "Implementación",
    desc: "Ejecutamos el trabajo con orden, cuidado y foco en la continuidad del servicio.",
    hideLine: false,
  },
  {
    text: "Uso y mantención",
    desc: "Entregamos criterios claros para operar y mantener el sistema en el tiempo.",
    hideLine: false,
  },
  {
    text: "Soporte continuo",
    desc: "Acompañamos después de la instalación con seguimiento, mantención y respuesta técnica.",
    hideLine: true,
  },
];

const evidenceImages = Array.from({ length: 12 }, (_, index) => ({
  src: `/evidencia-${index + 1}.jpg`,
  alt: `Trabajo realizado ${index + 1}`,
}));

const evidenceRowTop = evidenceImages.slice(0, 6);
const evidenceRowBottom = evidenceImages.slice(6, 12);

function Informations() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: false });
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    type: "success",
  });

  return (
    <Box
      className="informations-section"
      id="informacion-section"
      sx={{
        position: "relative",
        zIndex: 10,
        backgroundColor: "#f9fbfd",
        pb: isMobile ? 2.5 : 3,
        pt: { xs: 3, md: 2 },
        marginTop: "0",
        marginBottom: "-20px",
        color: "#0f1b28",
        overflow: "hidden",
      }}
    >
      <Container
        sx={{
          textAlign: "center",
          color: "#0f1b28",
          maxWidth: "1400px !important",
          paddingLeft: isMobile ? "0" : "24px",
          paddingRight: isMobile ? "0" : "24px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          sx={{
            mb: { xs: 4, md: 5 },
            px: { xs: 0, md: 2 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: { xs: 1, sm: 1.6, md: 2 },
              mb: 1.4,
            }}
          >
            <Box
              sx={{
                width: { xs: 18, sm: 28, md: 36 },
                height: 2,
                borderRadius: 999,
                background: "linear-gradient(90deg, rgba(0,47,119,0.18), rgba(0,132,146,0.92))",
              }}
            />
            <Box sx={{ textAlign: "center" }}>
              <Typography
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: { xs: "0.72rem", sm: "0.82rem", md: "0.9rem" },
                  fontWeight: 700,
                  letterSpacing: { xs: "0.18em", md: "0.22em" },
                  textTransform: "uppercase",
                  color: "rgba(15,27,40,0.62)",
                  lineHeight: 1.1,
                  whiteSpace: "nowrap",
                }}
              >
                Evidencias de obra
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Montserrat', Helvetica, Arial, sans-serif !important",
                  fontSize: { xs: "1.02rem", sm: "1.18rem", md: "1.42rem" },
                  fontWeight: 900,
                  letterSpacing: { xs: "0.02em", md: "0.04em" },
                  color: "#0f1b28",
                  whiteSpace: "nowrap",
                  lineHeight: 1.05,
                  mt: 0.2,
                }}
              >
                Trabajos realizados
              </Typography>
            </Box>
            <Box
              sx={{
                width: { xs: 18, sm: 28, md: 36 },
                height: 2,
                borderRadius: 999,
                background: "linear-gradient(90deg, rgba(0,132,146,0.92), rgba(0,47,119,0.18))",
              }}
            />
          </Box>

          <Box
            sx={{
              display: "grid",
              gap: { xs: 1.4, sm: 1.8 },
            }}
          >
            {[
              { items: evidenceRowTop, direction: "left", duration: "32s" },
              { items: evidenceRowBottom, direction: "right", duration: "36s" },
            ].map((row, rowIndex) => (
              <Box
                key={`evidence-row-${rowIndex}`}
                sx={{
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    gap: { xs: 1.2, sm: 1.4, md: 1.6 },
                    width: "max-content",
                    animation: `${row.direction === "left" ? "scrollLeft" : "scrollRight"} ${row.duration} linear infinite`,
                    py: 0.6,
                    "&:hover": {
                      animationPlayState: "paused",
                    },
                    "@keyframes scrollLeft": {
                      "0%": { transform: "translateX(0)" },
                      "100%": { transform: "translateX(-50%)" },
                    },
                    "@keyframes scrollRight": {
                      "0%": { transform: "translateX(-50%)" },
                      "100%": { transform: "translateX(0)" },
                    },
                  }}
                >
                  {[...row.items, ...row.items].map((item, index) => (
                    <Box
                      key={`${item.src}-${index}`}
                      sx={{
                        flex: "0 0 auto",
                        width: { xs: 170, sm: 220, md: 260 },
                        height: { xs: 104, sm: 132, md: 156 },
                        borderRadius: 4,
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
                      <Box
                        component="img"
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                          transition: "transform 0.45s ease",
                          "&:hover": {
                            transform: "scale(1.04)",
                          },
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          sx={{
            position: "relative",
            textAlign: "center",
            mb: 2,
            mt: { xs: 4, md: 5 },
            px: { xs: 0, md: 2 },
            pt: { xs: 4, md: 5 },
            pb: { xs: 4, md: 6 },
            borderRadius: isMobile ? "90px" : "120px",
            backgroundImage: "url(/fondo-1.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            overflow: "hidden",
            color: "white",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              bgcolor: "rgba(4, 12, 20, 0.62)",
              zIndex: 0,
              borderRadius: isMobile ? "90px" : "120px",
            },
          }}
        >
        <Box sx={{ position: "relative", textAlign: "center", zIndex: 1 }} ref={ref}>
          <Box
            sx={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #1c3a4f, #0f2230)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1.5px solid rgba(255,255,255,0.85)",
              mx: "auto",
              mb: 0.5,
              boxShadow: "0 4px 12px rgba(0,0,0,0.35)",
              position: "relative",
              zIndex: 2,
            }}
          >
            <motion.div
              initial={{ rotate: 0, scale: 0.85 }}
              animate={inView ? { rotate: 1080, scale: 1 } : { rotate: 0, scale: 0.85 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }}
            >
              <ElectricBoltRounded sx={{ fontSize: 18, color: "white" }} />
            </motion.div>
          </Box>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: { xs: 1, sm: 1.6, md: 2 },
                px: 1,
                position: "relative",
              }}
            >
              <Box
                sx={{
                  width: { xs: 22, sm: 34, md: 46 },
                  height: 2,
                  borderRadius: 999,
                  background: "linear-gradient(90deg, rgba(255,255,255,0.12), rgba(255,255,255,0.88))",
                }}
              />
              <Typography
                variant="h3"
                sx={{
                  fontFamily: "'Montserrat', Helvetica, Arial, sans-serif !important",
                  fontSize: { xs: "1.5rem", md: "2rem" },
                  letterSpacing: { xs: "1.4px", md: "2px" },
                  my: 0,
                  display: "inline-block",
                  position: "relative",
                  zIndex: 1,
                  color: "white",
                  whiteSpace: "nowrap",
                }}
              >
                Nuestro proceso
              </Typography>
              <Box
                sx={{
                  width: { xs: 22, sm: 34, md: 46 },
                  height: 2,
                  borderRadius: 999,
                  background: "linear-gradient(90deg, rgba(255,255,255,0.88), rgba(255,255,255,0.12))",
                }}
              />
            </Box>
          </motion.div>
        </Box>

        <Grid container spacing={3} sx={{ mt: 2 }} alignItems={isDesktop ? "stretch" : "flex-start"}>
          <Grid item xs={12} md={7}>
            {journeySteps.map((item, index) => {
              const { ref: itemRef, inView: itemInView } = useInView({ threshold: 0.43, triggerOnce: true });

              return (
                <motion.div
                  key={`animated-${index}`}
                  ref={itemRef}
                  initial={{ opacity: 0, y: 20 }}
                  animate={itemInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 * index, duration: 0.5 }}
                >
                  <ListItem
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      zIndex: 2,
                      py: 0.2,
                      mb: item.hideLine ? 0 : 0.2,
                      paddingLeft: isMobile ? "0" : "16px",
                      paddingRight: isMobile ? "0" : "16px",
                    }}
                  >
                    <ListItemIcon sx={{ zIndex: 2, minWidth: { xs: 78, md: 90 } }}>
                      <Box sx={{ position: "relative", width: 70, height: 92, display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
                        {!item.hideLine && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={itemInView ? { height: 52 } : { height: 0 }}
                            transition={{ delay: 0.2 * index, duration: 1, ease: "easeInOut" }}
                            style={{
                              position: "absolute",
                              top: "58px",
                              left: "50%",
                              transform: "translateX(-50%)",
                              width: "2px",
                              backgroundImage: "linear-gradient(rgba(255,255,255,0.45) 40%, rgba(255,255,255,0) 0%)",
                              backgroundPosition: "left",
                              backgroundSize: "2px 6px",
                              backgroundRepeat: "repeat-y",
                              zIndex: 1,
                              opacity: 0.45,
                            }}
                          />
                        )}

                        <Box
                          sx={{
                            width: 60,
                            height: 60,
                            borderRadius: "50%",
                            border: "1px solid rgba(255,255,255,0.8)",
                            display: "grid",
                            placeItems: "center",
                            background: "linear-gradient(135deg, rgba(24,39,52,0.98) 0%, rgba(45,64,79,0.98) 100%)",
                            boxShadow: "0 8px 18px rgba(0,0,0,0.2)",
                            position: "relative",
                            zIndex: 2,
                          }}
                        >
                          <motion.div
                            animate={{ scale: [1, 1.14], opacity: [0.22, 0] }}
                            transition={{ duration: 1.15, repeat: Infinity, ease: "easeOut", delay: index * 0.14, repeatDelay: 0.05 }}
                            style={{
                              position: "absolute",
                              inset: -4,
                              borderRadius: "50%",
                              border: "1.5px solid rgba(255,255,255,0.45)",
                              pointerEvents: "none",
                            }}
                          />
                          <Typography
                            sx={{
                              color: "white",
                              fontWeight: 900,
                              fontSize: isMobile ? "1.35rem" : "1.5rem",
                              lineHeight: 1,
                              textShadow: "0 2px 6px rgba(0,0,0,0.35)",
                            }}
                          >
                            {index + 1}
                          </Typography>
                        </Box>
                      </Box>
                    </ListItemIcon>

                    <ListItemText
                      sx={{
                        fontFamily: "'Montserrat', Helvetica, Arial, sans-serif !important",
                        mt: { xs: 0.15, md: 0.35 },
                        "& .MuiListItemText-primary": {
                          fontSize: isMobile ? "0.99rem" : "1.2rem",
                          color: "white",
                          fontWeight: 700,
                        },
                        "& .MuiListItemText-secondary": {
                          color: "rgba(255,255,255,0.78)",
                        },
                      }}
                      primary={item.text}
                      secondary={item.desc}
                    />
                  </ListItem>
                </motion.div>
              );
            })}
          </Grid>

          {isDesktop && (
            <Grid item xs={12} md={5} id="contacto-form-section" sx={{ display: "flex", justifyContent: "center", alignItems: "stretch" }}>
              <Box sx={{ width: "100%", maxWidth: 520, mx: "auto", height: "100%", display: "flex", flexDirection: "column" }}>
                <Box sx={{ flex: 1, display: "flex" }}>
                  <ContactoForm setSnackbar={setSnackbar} fullHeight={true} variant="nav" title="Cotiza tu proyecto" messageRows={5} />
                </Box>
              </Box>
            </Grid>
          )}
        </Grid>
        </Box>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          sx={{ zIndex: 1400 }}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.type}
            sx={{
              width: "100%",
              maxWidth: 360,
              fontSize: "0.9rem",
              boxShadow: 3,
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}

export default Informations;
