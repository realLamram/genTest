import type { ReactElement } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { NewEditEventForm } from "./NewEditEventForm";
import { useEventContext } from "./Context";

export default function NewEditEventView(): ReactElement {
  const navigate = useNavigate();
  const { id } = useParams();
  const { events } = useEventContext();
  const event = id ? events.find((item) => item.id === id) : undefined;
  const isEditMode = Boolean(id);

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
          title={isEditMode ? "Edit Event" : "Add Event"}
          subheader={
            isEditMode
              ? "Update the details shown in the event table and timeline."
              : "Add the details that will appear in the event table and timeline."
          }
          sx={{ pb: 0 }}
        />
        <CardContent>
          {isEditMode && !event ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Alert severity="error">Event not found.</Alert>
              <Button variant="outlined" onClick={() => navigate("/")}>
                Back to events
              </Button>
            </Box>
          ) : (
            <NewEditEventForm event={event} onClose={() => navigate("/")} />
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
