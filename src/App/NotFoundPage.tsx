import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "70vh",
        textAlign: "center",
        bgcolor: "background.default",
        p: 3,
      }}
    >
      <Typography
        variant="h1"
        sx={{ fontSize: "4rem", fontWeight: "bold", mb: 2 }}
      >
        404
      </Typography>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Oops! The page you're looking for doesn't exist.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate(`/`)}
        sx={{ mt: 2 }}
      >
        Back to Home
      </Button>
    </Box>
  );
}
