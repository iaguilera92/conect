import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Snackbar,
  Alert,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ContactoForm from "./ContactoForm";

function Contacto() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  // Desktop: por ahora ocultamos esta pantalla y el contacto vive dentro de Informations.jsx
  if (isDesktop) return null;

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    type: "error", // "error", "success", etc.
  });

  return (
    <Container
      sx={{
        maxWidth: "none !important",
        marginLeft: 0,
        // Sin padding-top (el usuario lo pidiÃ³ explÃ­cito)
        pt: { xs: 2, sm: 0 },
        paddingTop: "0px !important",
        pb: { xs: 3, sm: 3 },
        position: "relative",
        overflow: "hidden",
        background: "#ffffff",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 520,
          mx: "auto",
          mt: { xs: 1, sm: 0 },
          px: { xs: 2, sm: 0 },
        }}
      >
        <Typography
          variant="h4"
          align="left"
          gutterBottom
          sx={{
            color: "#355f5b",
            fontFamily: "'Montserrat', Helvetica, Arial, sans-serif !important",
            lineHeight: 1.2,
            mb: 2,
          }}
        >
          Contáctanos
        </Typography>

        <ContactoForm setSnackbar={setSnackbar} fullHeight={false} />
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        sx={{ zIndex: 1400 }} // Material UI usa 1300 para modales por defecto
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
  );
}

export default Contacto;


