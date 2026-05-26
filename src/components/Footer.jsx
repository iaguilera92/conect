import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  SvgIcon,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import InstagramIcon from "@mui/icons-material/Instagram";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import MailRoundedIcon from "@mui/icons-material/MailRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

const TikTokIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.24h-3.45v13.21a2.89 2.89 0 1 1-2.89-3 2.9 2.9 0 0 1 .72.09V9.23a6.34 6.34 0 0 0-.72-.04A6.34 6.34 0 1 0 15.82 15V8.36a8.2 8.2 0 0 0 4.77 1.53V6.69z" />
  </SvgIcon>
);

const FooterPill = ({ icon: Icon, title, text }) => (
  <Box
    sx={{
      display: "flex",
      gap: 1.2,
      alignItems: "center",
      p: 1.45,
      borderRadius: 3,
      background: "rgba(15,27,40,0.03)",
      border: "1px solid rgba(15,27,40,0.08)",
      minHeight: 92,
    }}
  >
    <Box
      sx={{
        width: 38,
        height: 38,
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        background: "linear-gradient(135deg, rgba(44,149,227,0.16) 0%, rgba(7,110,90,0.14) 100%)",
        border: "1px solid rgba(15,27,40,0.08)",
        flexShrink: 0,
      }}
    >
      <Icon sx={{ color: "#0f1b28", fontSize: 20 }} />
    </Box>
    <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <Typography sx={{ color: "#0f1b28", fontWeight: 800, lineHeight: 1.2, mb: 0.25 }}>
        {title}
      </Typography>
      <Typography sx={{ color: "#536472", lineHeight: 1.45, fontSize: "0.9rem" }}>
        {text}
      </Typography>
    </Box>
  </Box>
);

const SocialButton = ({ href, Icon, label }) => (
  <Box
    component="a"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    sx={{
      width: 46,
      height: 46,
      borderRadius: "50%",
      display: "grid",
      placeItems: "center",
      background: "rgba(15,27,40,0.04)",
      border: "1px solid rgba(15,27,40,0.08)",
      color: "#0f1b28",
      transition: "transform 180ms ease, background 180ms ease, border-color 180ms ease",
      "&:hover": {
        transform: "translateY(-2px)",
        background: "rgba(44,149,227,0.10)",
        borderColor: "rgba(44,149,227,0.22)",
      },
    }}
  >
    <Icon sx={{ fontSize: 22 }} />
  </Box>
);

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [version, setVersion] = useState("");

  useEffect(() => {
    fetch("/version.json")
      .then((res) => res.json())
      .then((data) => setVersion(data.version))
      .catch(() => {});
  }, []);

  const scrollToId = (id) => {
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
    return Boolean(target);
  };

  const goHomeAndScroll = (id, fallbackId) => {
    const performScroll = () => {
      if (scrollToId(id)) return;
      if (fallbackId) scrollToId(fallbackId);
    };

    if (location.pathname === "/") {
      performScroll();
      return;
    }

    navigate("/");
    window.setTimeout(performScroll, 500);
  };

  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        overflow: "hidden",
        color: "#0f1b28",
        background:
          "radial-gradient(circle at top left, rgba(44,149,227,0.10) 0, rgba(44,149,227,0) 24%), radial-gradient(circle at 82% 18%, rgba(7,110,90,0.08) 0, rgba(7,110,90,0) 22%), linear-gradient(180deg, #f9fbfd 0%, #eef3f7 55%, #e7eef4 100%)",
        borderTop: "none",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.46) 0%, rgba(255,255,255,0) 24%, rgba(255,255,255,0.20) 100%)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          py: { xs: 4.5, md: 6 },
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            gap: { xs: 3, md: 4 },
            alignItems: "stretch",
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "100%",
              p: { xs: 2.2, md: 2.8 },
              minHeight: { md: 310 },
              borderRadius: 4,
              background: "rgba(255,255,255,0.85)",
              border: "1px solid rgba(15,27,40,0.08)",
              boxShadow: "0 18px 34px rgba(15,27,40,0.06)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.1, mb: 1.4 }}>
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  background: "linear-gradient(135deg, #0f1b28 0%, #2c95e3 100%)",
                  boxShadow: "0 12px 24px rgba(44,149,227,0.18)",
                }}
              >
                <ElectricBoltRoundedIcon sx={{ color: "#ffffff", fontSize: 24 }} />
              </Box>
              <Box>
                <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 900, fontSize: "1.18rem", letterSpacing: "0.04em", color: "#0f1b28" }}>
                  Jconect
                </Typography>
                <Typography sx={{ color: "#536472", fontSize: "0.9rem" }}>
                  Soluciones eléctricas
                </Typography>
              </Box>
            </Box>

            <Typography
              sx={{
                color: "#4f6170",
                lineHeight: 1.75,
                maxWidth: "42ch",
                mb: 2,
              }}
            >
              Instalaciones eléctricas, montaje, tableros, automatización, mantenimiento industrial, solar y electromovilidad con foco en seguridad y continuidad operativa.
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, flexWrap: "wrap", mt: "auto" }}>
              <SocialButton
                href="https://www.instagram.com/golfincolors/"
                Icon={InstagramIcon}
                label="Instagram"
              />
              <SocialButton
                href="https://www.tiktok.com/@golfincolors"
                Icon={TikTokIcon}
                label="TikTok"
              />
            </Box>
          </Box>

          <Box
            sx={{
              width: "100%",
              height: "100%",
              p: { xs: 2.2, md: 2.8 },
              minHeight: { md: 310 },
              borderRadius: 4,
              background: "rgba(255,255,255,0.85)",
              border: "1px solid rgba(15,27,40,0.08)",
              boxShadow: "0 18px 34px rgba(15,27,40,0.05)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 900,
                fontSize: "1rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                mb: 2,
                color: "#0f1b28",
              }}
            >
              Contacto
            </Typography>

            <Box sx={{ display: "grid", gap: 1.1, flex: 1 }}>
              <FooterPill icon={CallRoundedIcon} title="Teléfono" text="+56 9 63934443" />
              <FooterPill icon={MailRoundedIcon} title="Correo" text="jconectelectricidad@gmail.com" />
              <FooterPill icon={LocationOnRoundedIcon} title="Ubicación" text="Raihuen 7123, La Florida" />
            </Box>
          </Box>

          <Box
            sx={{
              width: "100%",
              height: "100%",
              p: { xs: 2.2, md: 2.8 },
              minHeight: { md: 310 },
              borderRadius: 4,
              background: "rgba(255,255,255,0.85)",
              border: "1px solid rgba(15,27,40,0.08)",
              boxShadow: "0 18px 34px rgba(15,27,40,0.05)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 900,
                fontSize: "1rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                mb: 2,
                color: "#0f1b28",
              }}
            >
              Atajos
            </Typography>

            <Box sx={{ display: "grid", gap: 1.05, flex: 1 }}>
              {[
                { label: "Ir a Administración", onClick: () => navigate("/administracion") },
                { label: "Conócenos", onClick: () => navigate("/nosotros") },
                { label: "Ver áreas de servicio", onClick: () => goHomeAndScroll("areas-servicio-section") },
                { label: "Contacto", onClick: () => goHomeAndScroll("contacto-form-section", "informacion-section") },
              ].map((item) => (
                <Box
                  key={item.label}
                  component="button"
                  onClick={item.onClick}
                  sx={{
                    all: "unset",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    px: 1.5,
                    py: 1.2,
                    borderRadius: 3,
                    background: "rgba(15,27,40,0.03)",
                    border: "1px solid rgba(15,27,40,0.08)",
                    color: "#0f1b28",
                    transition: "transform 180ms ease, background 180ms ease",
                    "&:hover": {
                      transform: "translateY(-1px)",
                      background: "rgba(44,149,227,0.10)",
                    },
                  }}
                >
                  <Typography sx={{ fontWeight: 700, fontSize: "0.94rem" }}>{item.label}</Typography>
                  <ArrowForwardRoundedIcon sx={{ fontSize: 18, color: "#2c95e3" }} />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            mt: { xs: 3.5, md: 4.2 },
            pt: 2.2,
            borderTop: "1px solid rgba(15,27,40,0.08)",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "center", md: "center" },
            justifyContent: "space-between",
            gap: 1.4,
          }}
        >
          <Typography
            sx={{
              color: "#536472",
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: { xs: "0.84rem", md: "0.9rem" },
              textAlign: { xs: "center", md: "left" },
            }}
          >
            © {new Date().getFullYear()} Jconect. {version ? `Versión ${version}` : ""}
          </Typography>

          <Typography
            onClick={() => window.open("http://plataformas-web.cl", "_blank", "noopener,noreferrer")}
            sx={{
              cursor: "pointer",
              color: "#2c95e3",
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: { xs: "0.76rem", md: "0.82rem" },
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            Diseñado por plataformas-web.cl
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
