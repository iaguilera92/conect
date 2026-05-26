import { useEffect, useRef, useState } from "react";
import { Box, Container, Typography, Grid, Card, CardContent } from "@mui/material";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import FactoryRoundedIcon from "@mui/icons-material/FactoryRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import SettingsSuggestRoundedIcon from "@mui/icons-material/SettingsSuggestRounded";
import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import HandshakeRoundedIcon from "@mui/icons-material/HandshakeRounded";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, useMap, useMapEvent } from "react-leaflet";

const mapCenter = [-33.55, -70.5667];
const mapAddress = "Raihuen 7123, La Florida, Chile";

const mapMarkerIcon = L.divIcon({
  className: "jconect-map-marker",
  html: `
    <div style="position:relative;width:88px;height:88px;display:flex;align-items:center;justify-content:center;">
      <div style="position:absolute;width:88px;height:88px;border-radius:999px;background:radial-gradient(circle, rgba(44,149,227,0.34) 0%, rgba(44,149,227,0.16) 38%, rgba(44,149,227,0.08) 58%, rgba(44,149,227,0) 74%);animation:jconectMarkerPulse 2.2s ease-in-out infinite;"></div>
      <div style="position:absolute;width:58px;height:58px;border-radius:999px;background:linear-gradient(180deg, rgba(255,255,255,0.98), rgba(245,250,255,0.98));box-shadow:0 12px 24px rgba(0,0,0,0.18), inset 0 0 0 1px rgba(44,149,227,0.14);display:flex;align-items:center;justify-content:center;">
        <img src="/logo-oficial.png" alt="Jconect" style="width:48px;height:48px;object-fit:contain;display:block;" />
      </div>
    </div>
  `,
  iconSize: [88, 88],
  iconAnchor: [44, 44],
  popupAnchor: [0, -44],
});

const MapZoomController = ({ active }) => {
  const map = useMap();

  useEffect(() => {
    if (!active) return;

    const first = window.setTimeout(() => {
      map.invalidateSize();
      map.setView(mapCenter, 13.2, {
        animate: true,
        duration: 1.1,
      });
    }, 120);

    const second = window.setTimeout(() => {
      map.flyTo(mapCenter, 16, {
        duration: 2.8,
        easeLinearity: 0.18,
      });
    }, 260);

    return () => {
      window.clearTimeout(first);
      window.clearTimeout(second);
    };
  }, [active, map]);

  return null;
};

const MapClickHandler = () => {
  useMapEvent("click", () => {
    window.open(`https://www.google.com/maps?q=${mapCenter[0]},${mapCenter[1]}`, "_blank");
  });

  return null;
};

const focusCards = [
  {
    title: "Hogares",
    text: "Instalaciones seguras y ordenadas para viviendas, condominios y edificios residenciales.",
    icon: HomeRoundedIcon,
  },
  {
    title: "Retail",
    text: "Soporte eléctrico para supermercados, tiendas y cadenas que no pueden detener su operación.",
    icon: StorefrontRoundedIcon,
  },
  {
    title: "Industria",
    text: "Soluciones para entornos productivos con foco en continuidad, control y respuesta técnica.",
    icon: FactoryRoundedIcon,
  },
  {
    title: "Automatización",
    text: "Montaje, tableros y control para llevar cada proyecto a una operación más confiable.",
    icon: SettingsSuggestRoundedIcon,
  },
];

const principles = [
  {
    title: "Seguridad",
    text: "Trabajamos con criterios técnicos claros y una ejecución ordenada para proteger a personas y equipos.",
    icon: VerifiedRoundedIcon,
  },
  {
    title: "Continuidad",
    text: "Diseñamos soluciones pensadas para operar sin interrupciones y responder cuando el proyecto lo necesita.",
    icon: ElectricBoltRoundedIcon,
  },
  {
    title: "Cercanía",
    text: "Acompañamos cada etapa con comunicación simple, seguimiento real y soporte que sí responde.",
    icon: HandshakeRoundedIcon,
  },
];

const steps = [
  "Diagnóstico técnico",
  "Definición de solución",
  "Implementación ordenada",
  "Soporte y mantención",
];

const revealUp = {
  hidden: { opacity: 0, y: 24, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerGroup = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};
function Nosotros() {
  const location = useLocation();
  const mapSectionRef = useRef(null);
  const [shouldZoom, setShouldZoom] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const targetId = location.state?.scrollTo || (location.hash === "#ubicacion-section" ? "ubicacion-section" : null);
    if (location.pathname !== "/nosotros" || !targetId) return undefined;

    const timer = window.setTimeout(() => {
      const element = document.getElementById(targetId);
      if (!element) return;

      const offset = 160;
      const y = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(y, 0), behavior: "smooth" });
    }, 120);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.state, location.hash]);

  useEffect(() => {
    const element = mapSectionRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldZoom(true);
          observer.disconnect();
        }
      },
      { threshold: 0.62 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, rgba(44,149,227,0.14), transparent 35%), radial-gradient(circle at top right, rgba(7,110,90,0.12), transparent 28%), linear-gradient(180deg, #ffffff 0%, #f4f7fa 48%, #eef3f7 100%)",
        color: "#0f1b28",
        pt: { xs: 13, md: 12 },
        pb: { xs: 6, md: 8 },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative" }}>
        <Box
          sx={{
            position: "absolute",
            top: -50,
            right: -30,
            width: { xs: 180, md: 260 },
            height: { xs: 180, md: 260 },
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(44,149,227,0.14) 0%, rgba(44,149,227,0.06) 35%, transparent 72%)",
            filter: "blur(2px)",
            pointerEvents: "none",
          }}
        />

        <Box
          component={motion.div}
          sx={{
            maxWidth: "980px",
            mx: "auto",
            textAlign: "center",
            mb: { xs: 4, md: 6 },
          }}
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <Box
            component={motion.div}
            initial={{ rotate: 0, scale: 0.92, opacity: 0 }}
            animate={{ rotate: 1080, scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              borderRadius: "999px",
              background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(247,251,255,0.96))",
              boxShadow: "0 10px 22px rgba(15,27,40,0.14), inset 0 0 0 1px rgba(44,149,227,0.12)",
              mt: { xs: 0, md: 0.5 },
              mb: { xs: 2, md: 1.1 },
              transform: { xs: "none", md: "translateY(8px)" },
            }}
          >
            <BoltRoundedIcon sx={{ color: "#2c95e3", fontSize: 22, filter: "drop-shadow(0 2px 4px rgba(44,149,227,0.22))" }} />
          </Box>

          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 900,
              fontSize: { xs: "1.8rem", sm: "2.3rem", md: "2.75rem" },
              lineHeight: 1,
              letterSpacing: "-0.03em",
              mb: 1.8,
            }}
          >
            Nosotros
          </Typography>

          <Typography
            sx={{
              maxWidth: "760px",
              mx: "auto",
              fontSize: { xs: "1rem", sm: "1.08rem", md: "1.12rem" },
              lineHeight: 1.8,
              color: "#536472",
            }}
          >
            Diseñamos soluciones eléctricas para hogares, retail e industria con criterio técnico y ordenado. Priorizamos continuidad, seguridad y una ejecución cuidadosa.
          </Typography>
        </Box>

        <Grid
          container
          spacing={2.5}
          sx={{ mb: { xs: 4, md: 6 } }}
          component={motion.div}
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Grid item xs={12} md={7}>
            <Card
              component={motion.div}
              sx={{
                height: "100%",
                borderRadius: 5,
                border: "1px solid rgba(15,27,40,0.08)",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(248,250,252,0.98) 100%)",
                boxShadow: "0 16px 36px rgba(0,0,0,0.08)",
              }}
              variants={revealUp}
            >
              <CardContent sx={{ p: { xs: 2.4, sm: 3.2, md: 4 } }}>
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 900,
                    fontSize: { xs: "1.35rem", sm: "1.7rem" },
                    color: "#0f1b28",
                    mb: 1.4,
                  }}
                >
                  Una empresa eléctrica pensada para operar en serio
                </Typography>

                <Typography sx={{ color: "#4f6170", lineHeight: 1.8, mb: 1.8 }}>
                  Nos enfocamos en proyectos eléctricos, montaje, armado de tableros, canalizaciones, automatización y mantención industrial. Nuestro trabajo busca que cada instalación funcione de manera segura, eficiente y sostenible en el tiempo.
                </Typography>

                <Typography sx={{ color: "#4f6170", lineHeight: 1.8, mb: 2.4 }}>
                  Creemos en una relación de trabajo clara: entender la necesidad, diseñar una solución correcta y ejecutar con prolijidad. Esa forma de trabajar nos permite adaptarnos tanto a clientes residenciales como a operaciones retail e industriales.
                </Typography>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                    gap: 1.2,
                  }}
                >
                  {steps.map((step, index) => (
                    <Box
                      key={step}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.1,
                        px: 1.5,
                        py: 1.3,
                        borderRadius: 3,
                        background:
                          "linear-gradient(180deg, rgba(15,27,40,0.04) 0%, rgba(15,27,40,0.02) 100%)",
                        border: "1px solid rgba(15,27,40,0.08)",
                      }}
                    >
                      <Box
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          display: "grid",
                          placeItems: "center",
                          background: "linear-gradient(135deg, #0f1b28 0%, #2c95e3 100%)",
                          color: "#fff",
                          fontWeight: 800,
                          flexShrink: 0,
                          boxShadow: "0 8px 18px rgba(44,149,227,0.20)",
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          fontWeight: 800,
                          color: "#0f1b28",
                          lineHeight: 1.15,
                        }}
                      >
                        {step}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={5}>
            <Card
              component={motion.div}
              sx={{
                height: "100%",
                borderRadius: 5,
                border: "1px solid rgba(15,27,40,0.08)",
                background:
                  "linear-gradient(135deg, #0f1b28 0%, #15283a 48%, #0b111a 100%)",
                color: "#fff",
                boxShadow: "0 16px 36px rgba(0,0,0,0.12)",
                overflow: "hidden",
                position: "relative",
              }}
              variants={revealUp}
              transition={{ delay: 0.08 }}
            >
              <CardContent sx={{ p: { xs: 2.4, sm: 3.2, md: 4 }, position: "relative", zIndex: 1 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
                    mb: 2.2,
                  }}
                >
                  <Box
                    sx={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  background: "transparent",
                }}
              >
                <img
                  src="/logo-oficial.png"
                  alt="Jconect"
                  style={{ width: 46, height: 46, objectFit: "contain" }}
                />
              </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 900, fontSize: "1.05rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      Jconect
                    </Typography>
                    <Typography sx={{ color: "rgba(255,255,255,0.72)", fontSize: "0.88rem" }}>
                      Soluciones eléctricas
                    </Typography>
                  </Box>
                </Box>

                <Typography sx={{ color: "rgba(255,255,255,0.92)", lineHeight: 1.8, mb: 2.2 }}>
                  Acompañamos cada etapa del proyecto con foco en lo que importa: seguridad, continuidad y una ejecución limpia.
                </Typography>

                <Box sx={{ display: "grid", gap: 1.2 }}>
                  {principles.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Box
                        key={item.title}
                        sx={{
                          display: "flex",
                          gap: 1.2,
                          alignItems: "flex-start",
                          p: 1.4,
                          borderRadius: 3,
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.10)",
                        }}
                      >
                        <Box
                          sx={{
                            width: 38,
                            height: 38,
                            borderRadius: "50%",
                            display: "grid",
                            placeItems: "center",
                            background: "linear-gradient(135deg, rgba(44,149,227,0.22) 0%, rgba(7,110,90,0.22) 100%)",
                            flexShrink: 0,
                          }}
                        >
                          <Icon sx={{ fontSize: 20, color: "#8fd0ff" }} />
                        </Box>
                        <Box>
                          <Typography sx={{ fontWeight: 800, mb: 0.3 }}>
                            {item.title}
                          </Typography>
                          <Typography sx={{ color: "rgba(255,255,255,0.76)", lineHeight: 1.6, fontSize: "0.95rem" }}>
                            {item.text}
                          </Typography>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid
          container
          spacing={2.2}
          sx={{ mb: { xs: 4, md: 6 } }}
          component={motion.div}
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          {focusCards.map((item) => {
            const Icon = item.icon;
            return (
              <Grid item xs={12} sm={6} md={3} key={item.title}>
                <Card
                  component={motion.div}
                  sx={{
                    height: "100%",
                    borderRadius: 4,
                    border: "1px solid rgba(15,27,40,0.08)",
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(247,250,252,0.98) 100%)",
                    boxShadow: "0 12px 28px rgba(0,0,0,0.07)",
                  }}
                  variants={revealUp}
                >
                  <CardContent sx={{ p: 2.4 }}>
                    <Box
                      sx={{
                        width: 54,
                        height: 54,
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        mb: 1.5,
                        background: "linear-gradient(135deg, #0f1b28 0%, #2c95e3 100%)",
                        color: "#fff",
                        boxShadow: "0 10px 24px rgba(44,149,227,0.18)",
                      }}
                    >
                      <Icon sx={{ fontSize: 28 }} />
                    </Box>
                    <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 900, fontSize: "1.05rem", color: "#0f1b28", mb: 1 }}>
                      {item.title}
                    </Typography>
                    <Typography sx={{ color: "#556575", lineHeight: 1.7 }}>
                      {item.text}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        <Box
          component={motion.div}
          sx={{
            borderRadius: 5,
            overflow: "hidden",
            background:
              "linear-gradient(135deg, rgba(15,27,40,1) 0%, rgba(22,52,72,1) 40%, rgba(11,17,26,1) 100%)",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 18px 38px rgba(0,0,0,0.12)",
          }}
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.3fr 0.7fr" },
            }}
          >
            <Box sx={{ p: { xs: 2.8, sm: 3.6, md: 4.4 } }}>
              <Typography
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 900,
                  fontSize: { xs: "1.35rem", sm: "1.7rem", md: "2rem" },
                  lineHeight: 1.12,
                  mb: 1.3,
                }}
              >
                Conectamos técnica, orden y energía para cada proyecto.
              </Typography>
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.82)",
                  lineHeight: 1.8,
                  maxWidth: "66ch",
                }}
              >
                Si necesitas una empresa eléctrica con respuesta seria en hogares, retail o industria, podemos acompañarte desde el diagnóstico hasta la mantención.
              </Typography>
            </Box>

            <Box
              sx={{
                p: { xs: 2.8, sm: 3.6, md: 4.4 },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "transparent",
              }}
            >
              <Box
                sx={{
                  width: { xs: 150, sm: 180 },
                  height: { xs: 150, sm: 180 },
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  background: "transparent",
                  animation: "pulseLogo 3.2s ease-in-out infinite",
                  "@keyframes pulseLogo": {
                    "0%": {
                      transform: "scale(1)",
                      opacity: 1,
                    },
                    "50%": {
                      transform: "scale(1.03)",
                      opacity: 0.94,
                    },
                    "100%": {
                      transform: "scale(1)",
                      opacity: 1,
                    },
                  },
                }}
              >
                <img
                  src="/logo-oficial.png"
                  alt="Jconect"
                  style={{ width: "76%", height: "76%", objectFit: "contain" }}
                />
              </Box>
            </Box>
          </Box>
        </Box>

        <Box
          component={motion.div}
          sx={{
            mt: { xs: 3, md: 4.2 },
            borderRadius: 5,
            overflow: "hidden",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(247,250,252,0.98) 100%)",
            border: "1px solid rgba(15,27,40,0.08)",
            boxShadow: "0 18px 38px rgba(0,0,0,0.10)",
          }}
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
            }}
          >
              <Box
                ref={mapSectionRef}
                id="ubicacion-section"
                sx={{
                  minHeight: { xs: 260, sm: 320, md: 420 },
                  position: "relative",
                  overflow: "hidden",
                "& .leaflet-container": {
                  width: "100%",
                  height: "100%",
                  minHeight: { xs: 260, sm: 320, md: 420 },
                  background: "#dde7f2",
                },
              }}
            >
              <Box
                component="style"
                dangerouslySetInnerHTML={{
                  __html: `
                    @keyframes jconectMarkerPulse {
                      0%, 100% { transform: scale(0.88); opacity: 0.55; }
                      50% { transform: scale(1.12); opacity: 1; }
                    }
                  `,
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  top: { xs: 12, md: 18 },
                  left: { xs: 12, md: 18 },
                  zIndex: 1000,
                  background: "rgba(5, 12, 18, 0.60)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  borderRadius: "18px",
                  px: { xs: 1.7, md: 2.2 },
                  py: { xs: 0.65, md: 0.85 },
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 14px 28px rgba(0,0,0,0.18)",
                  textAlign: "left",
                  maxWidth: "calc(100% - 24px)",
                }}
              >
                <Typography
                  sx={{
                    color: "#ffffff",
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 900,
                    fontSize: { xs: "1rem", md: "1.3rem" },
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    lineHeight: 1,
                  }}
                >
                  Jconect
                </Typography>
                <Typography
                  sx={{
                    marginTop: "2px",
                    color: "rgba(255,255,255,0.86)",
                    fontSize: { xs: "0.6rem", md: "0.7rem" },
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    lineHeight: 1.15,
                  }}
                >
                  Raihuen 7123, La Florida, Chile
                </Typography>
              </Box>

              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 900,
                  pointerEvents: "none",
                  background:
                    "linear-gradient(180deg, rgba(4,10,16,0.28) 0%, rgba(4,10,16,0.06) 18%, rgba(4,10,16,0) 36%, rgba(4,10,16,0) 64%, rgba(4,10,16,0.08) 82%, rgba(4,10,16,0.26) 100%)",
                }}
              />

              <MapContainer
                center={mapCenter}
                zoom={12.2}
                style={{ width: "100%", height: "100%" }}
                scrollWheelZoom={false}
                dragging={false}
                touchZoom={false}
                doubleClickZoom={false}
                boxZoom={false}
                keyboard={false}
                zoomControl={false}
                attributionControl={false}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <Marker position={mapCenter} icon={mapMarkerIcon} />
                <MapZoomController active={shouldZoom} />
                <MapClickHandler />
              </MapContainer>
            </Box>

            <Box
              sx={{
                p: { xs: 2.8, sm: 3.6, md: 4.5 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 54,
                  height: 54,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  background: "linear-gradient(135deg, #0f1b28 0%, #2c95e3 100%)",
                  boxShadow: "0 12px 24px rgba(44,149,227,0.18)",
                }}
              >
                <LocationOnRoundedIcon sx={{ color: "#fff", fontSize: 28 }} />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 900,
                    fontSize: { xs: "1.35rem", sm: "1.7rem", md: "2rem" },
                    lineHeight: 1.12,
                    color: "#0f1b28",
                    mb: 1,
                  }}
                >
                  Dónde estamos
                </Typography>
                <Typography sx={{ color: "#556575", lineHeight: 1.8, fontSize: { xs: "0.98rem", sm: "1.02rem" } }}>
                  Raihuen 7123, La Florida, Chile. 
                  Estamos ubicados para responder con cercanÃ­a a proyectos en hogares, retail e industria.
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gap: 1.2,
                  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                }}
              >
                <Box
                  sx={{
                    p: 1.6,
                    borderRadius: 3,
                    background: "rgba(15,27,40,0.04)",
                    border: "1px solid rgba(15,27,40,0.08)",
                  }}
                >
                  <Typography sx={{ fontWeight: 800, color: "#0f1b28", mb: 0.4 }}>
                    Dirección
                  </Typography>
                  <Typography sx={{ color: "#556575", lineHeight: 1.6 }}>
                    Raihuen 7123, La Florida, Chile
                  </Typography>
                </Box>

                <Box
                  sx={{
                    p: 1.6,
                    borderRadius: 3,
                    background: "rgba(44,149,227,0.08)",
                    border: "1px solid rgba(44,149,227,0.12)",
                  }}
                >
                  <Typography sx={{ fontWeight: 800, color: "#0f1b28", mb: 0.4 }}>
                    Atención
                  </Typography>
                  <Typography sx={{ color: "#556575", lineHeight: 1.6 }}>
                    Soluciones eléctricas para hogares, retail e industria.
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Nosotros;

