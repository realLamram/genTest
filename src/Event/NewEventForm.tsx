import {
  Alert,
  Box,
  Button,
  Divider,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import { useState, type SyntheticEvent } from "react";
import { Categories, Statuses, type Event } from "../mockData";
import { eventNew, useValidation } from "../validation";
import { useEventContext } from "./Context";

interface NewEventFormProps {
  onClose: () => void;
}

type NewEventFormData = Omit<Event, "id">;

export const NewEventForm: React.FC<NewEventFormProps> = ({ onClose }) => {
  const { addEvent } = useEventContext();
  const { validation } = useValidation();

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
    }, 2000);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={2.5}>
        <div role="status" aria-live="polite" aria-atomic="true">
          {success && <Alert severity="success">{success}</Alert>}
        </div>

        <TextField
          name="title"
          label="Title"
          value={formData.title}
          onChange={handleChange}
          error={!!errors.title}
          helperText={errors.title}
          fullWidth
        />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
          }}
        >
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
        </Box>

        <TextField
          name="description"
          label="Description"
          value={formData.description}
          onChange={handleChange}
          multiline
          minRows={4}
          fullWidth
        />

        <Divider />

        <Stack
          direction={{ xs: "column-reverse", sm: "row" }}
          spacing={1.5}
          sx={{ justifyContent: "flex-end" }}
        >
          <Button onClick={onClose} color="inherit" variant="outlined">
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
