import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import HomeRepairServiceRoundedIcon from "@mui/icons-material/HomeRepairServiceRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import FactoryRoundedIcon from "@mui/icons-material/FactoryRounded";
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";
import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded";

const serviceCards = [
  {
    title: "Hogares",
    description:
      "Instalaciones, revisiones y soporte para viviendas, condominios y edificios residenciales.",
    icon: BoltRoundedIcon,
  },
  {
    title: "Retail",
    description:
      "Soluciones eléctricas para locales, supermercados y cadenas que necesitan continuidad operativa.",
    icon: StorefrontRoundedIcon,
  },
  {
    title: "Industria",
    description:
      "Servicios para plantas y entornos productivos con foco en seguridad, eficiencia y respuesta técnica.",
    icon: FactoryRoundedIcon,
  },
  {
    title: "Mantención",
    description:
      "Mantención preventiva y correctiva para reducir fallas, evitar detenciones y alargar la vida útil de la instalación.",
    icon: HomeRepairServiceRoundedIcon,
  },
  {
    title: "Proyectos",
    description:
      "Diseño y ejecución de soluciones eléctricas a medida para nuevas obras, ampliaciones y mejoras.",
    icon: EngineeringRoundedIcon,
  },
];

const gridVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

function Areas() {
  return (
    <Box
      id="areas-servicio-section"
      sx={{
        position: "relative",
        zIndex: 0,
        background:
          "linear-gradient(180deg, #ffffff 0%, #f4f7fa 40%, #eef3f7 100%)",
        pt: { xs: 1.8, sm: 2.4 },
        pb: { xs: 2.5, sm: 3.5 },
      }}
    >
      <Container sx={{ maxWidth: { xs: "980px !important", md: "1180px !important" } }}>
        <Box
          sx={{
            borderRadius: { xs: 4, sm: 5 },
            border: "1px solid rgba(15, 27, 40, 0.08)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(248,250,252,0.98) 100%)",
            boxShadow: "0 14px 34px rgba(0,0,0,0.07)",
            px: { xs: 2.2, sm: 4 },
            py: { xs: 1.45, sm: 2.6 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.8,
              mb: 1.6,
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "rgba(15, 27, 40, 0.08)",
                border: "1px solid rgba(15, 27, 40, 0.12)",
                flexShrink: 0,
              }}
            >
              <ElectricBoltRoundedIcon sx={{ fontSize: 20, color: "#0f1b28" }} />
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: { xs: 1, sm: 1.4 },
                width: "100%",
              }}
            >
              <Box
                sx={{
                  width: { xs: 34, sm: 58 },
                  height: 2,
                  borderRadius: 999,
                  background: "rgba(15, 27, 40, 0.35)",
                  flexShrink: 0,
                }}
              />
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 900,
                  color: "#0f1b28",
                  fontSize: { xs: "0.92rem", sm: "1.15rem", md: "1.48rem" },
                  lineHeight: 1.1,
                  letterSpacing: { xs: "0.08em", sm: "0.12em", md: "0.14em" },
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                {"Nuestras áreas de servicio"}
              </Typography>
              <Box
                sx={{
                  width: { xs: 34, sm: 58 },
                  height: 2,
                  borderRadius: 999,
                  background: "rgba(15, 27, 40, 0.35)",
                  flexShrink: 0,
                }}
              />
            </Box>
          </Box>

          <Typography
            sx={{
              mt: 0.1,
              textAlign: "center",
              color: "#566573",
              fontSize: { xs: "0.98rem", sm: "1.06rem" },
              lineHeight: 1.7,
              maxWidth: "820px",
              mx: "auto",
            }}
          >
            {"Acompañamos hogares, retail e industria con soluciones eléctricas seguras, ordenadas y pensadas para operar con continuidad."}
          </Typography>

          <Box
            sx={{
              mt: { xs: 2.2, sm: 3 },
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                md: "repeat(5, minmax(0, 1fr))",
              },
              gap: { xs: 1.2, sm: 1.4 },
            }}
            component={motion.div}
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {serviceCards.map((item) => {
              const Icon = item.icon;

              return (
                <Box
                  key={item.title}
                  sx={{
                    position: "relative",
                    borderRadius: 3,
                    border: "1px solid rgba(15, 27, 40, 0.08)",
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(246,248,250,0.98) 100%)",
                    boxShadow: "0 10px 24px rgba(13, 30, 44, 0.08)",
                    overflow: "hidden",
                    px: 2,
                    py: 2.2,
                    minHeight: { xs: 178, sm: 212, md: 238 },
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    gap: 1.15,
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 4,
                      background: "linear-gradient(90deg, #0f1b28 0%, #2f4b67 100%)",
                    },
                  }}
                  component={motion.div}
                  variants={itemVariants}
                >
                  <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #0f1b28 0%, #2c95e3 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    boxShadow: "0 12px 24px rgba(44,149,227,0.18)",
                    flexShrink: 0,
                  }}
                >
                    <Icon sx={{ fontSize: 27, color: "#ffffff" }} />
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 900,
                      fontSize: { xs: "1.08rem", sm: "1.14rem" },
                      color: "#0f1b28",
                      lineHeight: 1.1,
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#4f6170",
                      fontSize: { xs: "0.94rem", sm: "0.98rem" },
                      lineHeight: 1.65,
                    }}
                  >
                    {item.description}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>

        <Box
          sx={{
            mt: { xs: 2.2, sm: 3.2 },
            borderRadius: { xs: 4, sm: 5 },
            border: "1px solid rgba(15, 27, 40, 0.08)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(247,250,252,0.98) 100%)",
            boxShadow: "0 14px 34px rgba(0,0,0,0.07)",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.12fr 0.88fr" },
              minHeight: { md: 340 },
            }}
          >
            <Box
              sx={{
                px: { xs: 2.2, sm: 3.8 },
                py: { xs: 3.2, sm: 4.4 },
              }}
              component={motion.div}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.8,
                  px: 1.4,
                  py: 0.7,
                  borderRadius: "999px",
                  background: "rgba(44,149,227,0.08)",
                  border: "1px solid rgba(44,149,227,0.14)",
                  mb: 2,
                }}
              >
                <ElectricBoltRoundedIcon sx={{ fontSize: 17, color: "#2c95e3" }} />
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 800,
                    letterSpacing: "0.10em",
                    textTransform: "uppercase",
                    fontSize: "0.74rem",
                    color: "#0f1b28",
                  }}
                >
                  Servicios eléctricos
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 900,
                  color: "#0f1b28",
                  fontSize: { xs: "1.55rem", sm: "2rem", md: "2.35rem" },
                  lineHeight: 1.08,
                  maxWidth: "15ch",
                  mb: 1.6,
                }}
              >
                Soluciones modernas para instalar, montar y energizar.
              </Typography>

              <Typography
                sx={{
                  color: "#4f6170",
                  fontSize: { xs: "0.96rem", sm: "1.02rem" },
                  lineHeight: 1.8,
                  maxWidth: "64ch",
                }}
              >
                Diseñamos y ejecutamos proyectos eléctricos con foco en instalación eléctrica, montaje eléctrico, armado de tableros, paneles solares y estaciones de carga para electromovilidad. La idea es simple: entregar soluciones ordenadas, seguras y listas para operar.
              </Typography>

              <Box
                sx={{
                  mt: 2.6,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1,
                }}
              >
                {[
                  "Instalaciones eléctricas",
                  "Montaje eléctrico",
                  "Armado de tableros",
                  "Paneles solares",
                  "Carga para electromovilidad",
                ].map((item) => (
                  <Box
                    key={item}
                    sx={{
                      px: 1.5,
                      py: 0.95,
                      borderRadius: "999px",
                      background:
                        "linear-gradient(180deg, rgba(15,27,40,0.04) 0%, rgba(44,149,227,0.06) 100%)",
                      border: "1px solid rgba(15,27,40,0.08)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        color: "#0f1b28",
                        fontWeight: 800,
                        fontSize: { xs: "0.84rem", sm: "0.9rem" },
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box
              sx={{
                position: "relative",
                minHeight: { xs: 250, md: "100%" },
                backgroundImage: "url(/fondo-3.webp)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(135deg, rgba(15,27,40,0.76) 0%, rgba(24,47,67,0.62) 50%, rgba(11,17,26,0.82) 100%)",
                }}
              />
              <Box
                sx={{
                  position: "relative",
                  zIndex: 1,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  px: { xs: 2.2, sm: 3.8 },
                  py: { xs: 3.2, sm: 4.4 },
                  color: "#ffffff",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 900,
                    fontSize: { xs: "1.2rem", sm: "1.45rem" },
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    mb: 1.2,
                  }}
                >
                  Qué hacemos
                </Typography>

                <Box sx={{ display: "grid", gap: 1.15 }}>
                  {[
                    "Instalación y montaje con criterios técnicos claros",
                    "Tableros y automatización para una operación confiable",
                    "Energía solar y electromovilidad para proyectos actuales",
                  ].map((item, index) => (
                    <Box
                      key={item}
                      sx={{
                        display: "flex",
                        gap: 1.1,
                        alignItems: "flex-start",
                        p: 1.4,
                        borderRadius: 3,
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.10)",
                      }}
                    >
                      <Box
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          display: "grid",
                          placeItems: "center",
                          background:
                            "linear-gradient(135deg, rgba(44,149,227,0.22) 0%, rgba(7,110,90,0.22) 100%)",
                          border: "1px solid rgba(255,255,255,0.10)",
                          flexShrink: 0,
                          fontWeight: 900,
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          fontWeight: 700,
                          lineHeight: 1.55,
                          color: "rgba(255,255,255,0.92)",
                        }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            mt: { xs: 2.2, sm: 3.2 },
            borderRadius: { xs: 4, sm: 5 },
            border: "1px solid rgba(15, 27, 40, 0.08)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(248,250,252,0.98) 100%)",
            boxShadow: "0 14px 34px rgba(0,0,0,0.07)",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "0.95fr 1.05fr" },
            }}
          >
            <Box
              sx={{
                px: { xs: 2.2, sm: 3.8 },
                py: { xs: 3.2, sm: 4.4 },
                order: { xs: 1, md: 2 },
              }}
              component={motion.div}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.8,
                  px: 1.4,
                  py: 0.7,
                  borderRadius: "999px",
                  background: "rgba(7,110,90,0.08)",
                  border: "1px solid rgba(7,110,90,0.14)",
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: "#2c95e3",
                    boxShadow: "0 0 12px rgba(44,149,227,0.45)",
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 800,
                    letterSpacing: "0.10em",
                    textTransform: "uppercase",
                    fontSize: "0.74rem",
                    color: "#0f1b28",
                  }}
                >
                  Enfoque de trabajo
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 900,
                  color: "#0f1b28",
                  fontSize: { xs: "1.45rem", sm: "1.9rem", md: "2.2rem" },
                  lineHeight: 1.08,
                  maxWidth: "16ch",
                  mb: 1.6,
                }}
              >
                Cada proyecto exige una respuesta distinta.
              </Typography>

              <Typography
                sx={{
                  color: "#4f6170",
                  fontSize: { xs: "0.96rem", sm: "1.02rem" },
                  lineHeight: 1.8,
                  maxWidth: "64ch",
                }}
              >
                Por eso adaptamos la solución según el contexto: hogares que necesitan seguridad y orden, retail que requiere continuidad operativa e industria que necesita planificación, montaje y soporte técnico.
              </Typography>

              <Box
                sx={{
                  mt: 2.6,
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" },
                  gap: 1.2,
                }}
              >
                {[
                  { title: "Residencial", text: "Instalaciones seguras y bien terminadas." },
                  { title: "Comercial", text: "Continuidad para operaciones y ventas." },
                  { title: "Industrial", text: "Orden, control y respuesta técnica." },
                ].map((item) => (
                  <Box
                    key={item.title}
                    sx={{
                      borderRadius: 3,
                      px: 1.6,
                      py: 1.5,
                      background:
                        "linear-gradient(180deg, rgba(15,27,40,0.04) 0%, rgba(15,27,40,0.02) 100%)",
                      border: "1px solid rgba(15, 27, 40, 0.08)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 900,
                        fontFamily: "'Poppins', sans-serif",
                        color: "#0f1b28",
                        fontSize: { xs: "0.95rem", sm: "1rem" },
                        lineHeight: 1.15,
                        mb: 0.5,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#4f6170",
                        fontSize: "0.9rem",
                        lineHeight: 1.55,
                      }}
                    >
                      {item.text}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box
              sx={{
                position: "relative",
                minHeight: { xs: 230, sm: 280, md: "100%" },
                backgroundImage: "url(/fondo-2.webp)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                overflow: "hidden",
                order: { xs: 2, md: 1 },
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(135deg, rgba(18,33,49,0.76) 0%, rgba(33,56,76,0.60) 50%, rgba(15,27,40,0.82) 100%)",
                }}
              />
              <Box
                sx={{
                  position: "relative",
                  zIndex: 1,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                  px: 3,
                  py: 4,
                  color: "#ffffff",
                }}
              >
                <Box
                  sx={{
                    width: 74,
                    height: 74,
                    borderRadius: "50%",
                    mb: 1.4,
                    display: "grid",
                    placeItems: "center",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.18)",
                  }}
                >
                  <ElectricBoltRoundedIcon sx={{ color: "#8fd0ff", fontSize: 30 }} />
                </Box>

                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 900,
                    fontSize: { xs: "1.12rem", sm: "1.3rem" },
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    mb: 1.1,
                  }}
                >
                  Operación confiable
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "0.95rem", sm: "1rem" },
                    lineHeight: 1.7,
                    maxWidth: "30ch",
                    opacity: 0.96,
                  }}
                >
                  Instalaciones, tableros, solar y electromovilidad con una ejecución moderna y ordenada.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Areas;
