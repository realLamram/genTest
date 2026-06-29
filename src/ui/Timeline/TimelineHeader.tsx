import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import { Box, Chip, Divider, Stack, Typography } from "@mui/material";
import { type ReactElement } from "react";

type TimelineHeaderProps = {
  daysCount: number;
  eventsCount: number;
  rangeLabel: string;
};

export default function TimelineHeader(
  props: TimelineHeaderProps,
): ReactElement {
  const { daysCount, eventsCount, rangeLabel } = props;

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          gap: 1.5,
          mb: 2,
          minWidth: 0,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <EventAvailableIcon color="primary" fontSize="small" />
            <Typography variant="h6" component="h2" sx={{ lineHeight: 1.2 }}>
              Timeline
            </Typography>
          </Stack>
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              display: "block",
              mt: 0.5,
              overflowWrap: "anywhere",
            }}
          >
            {rangeLabel}
          </Typography>
        </Box>
        <Stack
          direction="row"
          spacing={1}
          sx={{
            flexWrap: "wrap",
            justifyContent: { xs: "flex-start", sm: "flex-end" },
            maxWidth: "100%",
            minWidth: 0,
            rowGap: 1,
          }}
        >
          <Chip label={`${daysCount} days`} size="small" variant="outlined" />
          <Chip
            label={`${eventsCount} events`}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Stack>
      </Box>

      <Divider sx={{ mb: 2 }} />
    </>
  );
}
