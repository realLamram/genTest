import { useState, type SyntheticEvent } from "react";
import {
  TextField,
  MenuItem,
  Button,
  Box,
  Stack,
  Typography,
  Alert,
} from "@mui/material";
import { Categories, Statuses, type Event } from "../mockData";
import { eventNew, useValidation } from "../validation";
import { useEventContext } from "./Context";
import { useNavigate } from "react-router-dom";

interface NewEventFormProps {
  onClose: () => void;
}

type NewEventFormData = Omit<Event, "id">;

export const NewEventForm: React.FC<NewEventFormProps> = ({ onClose }) => {
  const { addEvent } = useEventContext();
  const { validation } = useValidation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<NewEventFormData>({
    title: "",
    date: "",
    category: "Meeting" as const,
    status: "Pending" as const,
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setErrors({});

    const result = await validation(eventNew, formData);

    if (!result.isValid && result.errors) {
      const newErrors: Record<string, string> = {};
      Object.keys(result.errors).forEach((key) => {
        newErrors[key] = result.errors![key].msg || "Invalid";
      });
      setErrors(newErrors);

      // Focus the first invalid field
      const firstErrorPath = result.errorPaths?.[0];
      const element = document.getElementsByName(
        firstErrorPath || "",
      )?.[0] as HTMLElement;
      element?.focus();
      return;
    }

    // Success flow
    console.log("Form Data ", formData);
    addEvent(formData);
    setSuccess("Event added successfully!");
    setTimeout(() => {
      setSuccess(null);
      onClose();
      navigate("/");
    }, 2000);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Create New Event
      </Typography>

      <Stack spacing={2}>
        <TextField
          name="title"
          label="Title"
          value={formData.title}
          onChange={handleChange}
          error={!!errors.title}
          helperText={errors.title}
          fullWidth
        />

        <TextField
          name="date"
          label="Date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          slotProps={{ inputLabel: { shrink: true } }}
          error={!!errors.date}
          helperText={errors.date}
          fullWidth
        />

        <TextField
          name="category"
          select
          label="Category"
          value={formData.category}
          onChange={handleChange}
          fullWidth
        >
          {Categories.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          name="status"
          select
          label="Status"
          value={formData.status}
          onChange={handleChange}
          fullWidth
        >
          {Statuses.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </TextField>

        <div role="status" aria-live="polite" aria-atomic="true">
          {success && <Alert severity="success">{success}</Alert>}
        </div>

        <Stack direction="row" spacing={2} sx={{ justifyContent: "flex-end" }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Save Event
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};
