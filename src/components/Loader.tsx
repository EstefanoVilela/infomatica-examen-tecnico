import { Box, CircularProgress, Typography } from "@mui/material";
import type { LoaderProps } from "../interfaces/LoaderProps";

export default function Loader({ loading }: LoaderProps) {
  if (!loading) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0,0,0,0.5)",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
      }}
    >
      <CircularProgress color="inherit" />
      <Typography variant="h6" sx={{ mt: 2 }}>
        Espere...
      </Typography>
    </Box>
  );
}