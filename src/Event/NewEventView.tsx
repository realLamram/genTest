import type { ReactElement } from "react";
import { Box, Card, CardContent, CardHeader } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { NewEventForm } from "./NewEventForm";

export default function NewEventView(): ReactElement {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        py: { xs: 3, md: 5 },
      }}
    >
      <Card sx={{ width: "100%", maxWidth: 760 }}>
        <CardHeader
          title="Create Event"
          subheader="Add the details that will appear in the event table and timeline."
          sx={{ pb: 0 }}
        />
        <CardContent>
          <NewEventForm onClose={() => navigate("/")} />
        </CardContent>
      </Card>
    </Box>
  );
}
