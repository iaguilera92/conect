import React from "react";
import { Box } from "@mui/material";
import Informations from "./Informations";

function InformationsMobile(props) {
  return (
    <Box sx={{ pb: { xs: 1.2, sm: 0 } }}>
      <Informations {...props} />
    </Box>
  );
}

export default InformationsMobile;
