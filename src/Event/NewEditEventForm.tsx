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

interface NewEditEventFormProps {
  event?: Event;
  onClose: () => void;
}

type NewEventFormData = Omit<Event, "id">;

const getInitialFormData = (event?: Event): NewEventFormData => ({
  title: event?.title ?? "",
  date: event?.date.slice(0, 10) ?? "",
  category: event?.category ?? "Meeting",
  status: event?.status ?? "Pending",
  description: event?.description ?? "",
});

export const NewEditEventForm: React.FC<NewEditEventFormProps> = ({
  event,
  onClose,
}) => {
  const { addEvent, updateEvent } = useEventContext();
  const { validation } = useValidation();
  const isEditMode = Boolean(event);

  const [formData, setFormData] = useState<NewEventFormData>(() =>
    getInitialFormData(event),
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const isFormDisabled = hasSubmitted;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (hasSubmitted) return;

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

    if (event) {
      updateEvent({ ...formData, id: event.id });
    } else {
      addEvent(formData);
    }

    setSuccess(`Event ${isEditMode ? "updated" : "added"} successfully!`);
    setHasSubmitted(true);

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

        <Box
          component="fieldset"
          disabled={hasSubmitted}
          sx={{
            border: 0,
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
            m: 0,
            minWidth: 0,
            p: 0,
          }}
        >
          <TextField
            name="title"
            label="Title"
            value={formData.title}
            onChange={handleChange}
            disabled={isFormDisabled}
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
              disabled={isFormDisabled}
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
              disabled={isFormDisabled}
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
              disabled={isFormDisabled}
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
            disabled={isFormDisabled}
            multiline
            minRows={4}
            fullWidth
          />
        </Box>

        <Divider />

        <Stack
          direction={{ xs: "column-reverse", sm: "row" }}
          spacing={1.5}
          sx={{ justifyContent: "flex-end" }}
        >
          <Button
            onClick={onClose}
            color="inherit"
            disabled={isFormDisabled}
            variant="outlined"
          >
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={isFormDisabled}>
            {isEditMode ? "Update Event" : "Save Event"}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};
