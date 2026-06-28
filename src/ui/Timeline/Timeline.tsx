import CircleIcon from "@mui/icons-material/Circle";
import { Box, Chip, Paper, Typography } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import { useEventContext, type AppEvent } from "../../Event/Context";

function groupByDay(events: AppEvent[]): [string, AppEvent[]][] {
  const sorted = [...events].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );
  const map = new Map<string, AppEvent[]>();
  for (const ev of sorted) {
    const day = ev.date.slice(0, 10);
    if (!map.has(day)) map.set(day, []);
    map.get(day)!.push(ev);
  }
  return Array.from(map.entries());
}

function formatDay(dateStr: string): string {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Timeline() {
  const { events } = useEventContext();
  const groups = groupByDay(events);

  const [focused, setFocused] = useState<[number, number] | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const itemRefs = useRef<(HTMLDivElement | null)[][]>([]);

  useEffect(() => {
    itemRefs.current = groups.map((_, gi) => itemRefs.current[gi] ?? []);
  }, [groups.length]);

  const announce = useCallback((text: string) => setAnnouncement(text), []);

  const moveFocus = useCallback(
    (gi: number, ii: number) => {
      if (gi < 0 || gi >= groups.length) return;
      const [day, items] = groups[gi];
      if (ii < 0 || ii >= items.length) return;

      setFocused([gi, ii]);
      itemRefs.current[gi]?.[ii]?.focus();

      announce(
        `${formatDay(day)}, item ${ii + 1} of ${items.length}: ${items[ii].title} at ${formatTime(items[ii].date)}`,
      );
    },
    [groups, announce],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, gi: number, ii: number) => {
      switch (e.key) {
        case "ArrowRight":
          e.preventDefault();
          if (gi + 1 < groups.length) {
            moveFocus(gi + 1, 0);
            announce(`Moved to group: ${formatDay(groups[gi + 1][0])}`);
          }
          break;
        case "ArrowLeft":
          e.preventDefault();
          if (gi - 1 >= 0) {
            moveFocus(gi - 1, 0);
            announce(`Moved to group: ${formatDay(groups[gi - 1][0])}`);
          }
          break;
        case "ArrowDown":
          e.preventDefault();
          moveFocus(gi, ii + 1);
          break;
        case "ArrowUp":
          e.preventDefault();
          moveFocus(gi, ii - 1);
          break;
      }
    },
    [groups, moveFocus, announce],
  );

  if (events.length === 0) {
    return (
      <Box
        role="status"
        sx={{
          py: 6,
          textAlign: "center",
          color: "text.secondary",
          fontSize: 15,
        }}
      >
        No events yet. Add one using the "New Event" button.
      </Box>
    );
  }

  return (
    <Box sx={{ pb: 4 }}>
      {/* Screen-reader live region — visually hidden, announced on focus change */}
      <Box
        aria-live="polite"
        aria-atomic="true"
        sx={{
          position: "absolute",
          width: 1,
          height: 1,
          p: 0,
          m: -1,
          overflow: "hidden",
          clip: "rect(0,0,0,0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        {announcement}
      </Box>

      <Box
        role="tree"
        aria-label="Event timeline"
        sx={{ display: "flex", flexDirection: "column", gap: 4 }}
      >
        {groups.map(([day, items], gi) => (
          <Box key={day} role="group" aria-label={formatDay(day)}>
            {/* Day header */}
            <Box
              aria-hidden="true"
              sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
            >
              <CircleIcon sx={{ fontSize: 10, color: "error.main" }} />
              <Typography
                variant="overline"
                sx={{
                  color: "error.main",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  lineHeight: 1,
                }}
              >
                {formatDay(day)}
              </Typography>
            </Box>

            {/* Events list */}
            <Box
              component="ul"
              role="presentation"
              sx={{
                listStyle: "none",
                m: 0,
                p: 0,
                pl: 2.5,
                borderLeft: "2px solid",
                borderColor: "divider",
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
            >
              {items.map((ev, ii) => {
                const isFocused =
                  focused !== null && focused[0] === gi && focused[1] === ii;

                const isTabStop =
                  focused === null ? gi === 0 && ii === 0 : isFocused;

                return (
                  <Box
                    component="li"
                    key={ev.id}
                    role="presentation"
                    sx={{ m: 0, p: 0 }}
                  >
                    <div
                      role="treeitem"
                      tabIndex={isTabStop ? 0 : -1}
                      aria-selected={isFocused}
                      aria-label={`${ev.title}, ${formatTime(ev.date)}${ev.description ? ", " + ev.description : ""}`}
                      ref={(el) => {
                        if (!itemRefs.current[gi]) itemRefs.current[gi] = [];
                        itemRefs.current[gi][ii] = el;
                      }}
                      onFocus={() => {
                        setFocused([gi, ii]);
                        announce(
                          `${formatDay(day)}, item ${ii + 1} of ${items.length}: ${ev.title} at ${formatTime(ev.date)}`,
                        );
                      }}
                      onKeyDown={(e) => handleKeyDown(e, gi, ii)}
                      style={{ outline: "none" }}
                    >
                      <Paper
                        elevation={isFocused ? 3 : 1}
                        sx={{
                          p: "10px 14px",
                          cursor: "default",
                          border: "1px solid",
                          borderColor: isFocused ? "error.main" : "divider",
                          boxShadow: isFocused
                            ? (theme) => `0 0 0 2px ${theme.palette.error.main}`
                            : undefined,
                          transition: "border-color 0.15s, box-shadow 0.15s",
                        }}
                      >
                        <Chip
                          label={formatTime(ev.date)}
                          size="small"
                          sx={{
                            mb: 0.5,
                            fontSize: 11,
                            height: 20,
                            bgcolor: "grey.100",
                            color: "text.secondary",
                            fontWeight: 500,
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{ fontWeight: 600, color: "text.primary" }}
                        >
                          {ev.title}
                        </Typography>
                        {ev.description && (
                          <Typography
                            variant="caption"
                            sx={{
                              color: "text.secondary",
                              display: "block",
                              mt: 0.5,
                            }}
                          >
                            {ev.description}
                          </Typography>
                        )}
                      </Paper>
                    </div>
                  </Box>
                );
              })}
            </Box>
          </Box>
        ))}
      </Box>

      <Typography
        variant="caption"
        aria-hidden="true"
        sx={{
          display: "block",
          textAlign: "center",
          color: "text.disabled",
          mt: 2,
        }}
      >
        ← → navigate between days · ↑ ↓ navigate within a day
      </Typography>
    </Box>
  );
}
