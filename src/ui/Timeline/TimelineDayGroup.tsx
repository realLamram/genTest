import CircleIcon from "@mui/icons-material/Circle";
import EditIcon from "@mui/icons-material/Edit";
import { Box, Chip, IconButton, Paper, Stack, Tooltip, Typography } from "@mui/material";
import { type KeyboardEvent, type ReactElement } from "react";
import { Link } from "react-router-dom";
import { Resource, RouterAction } from "../../App/utils";
import { type Event } from "../../mockData";
import { CATEGORY_COLORS } from "./constants";
import { type TimelineFocus, type TimelineGroup } from "./types";
import { formatDay, formatTime } from "./utils";

type TimelineDayGroupProps = {
  focused: TimelineFocus;
  group: TimelineGroup;
  groupIndex: number;
  onItemFocus: (groupIndex: number, itemIndex: number) => void;
  onKeyDown: (
    event: KeyboardEvent<HTMLDivElement>,
    groupIndex: number,
    itemIndex: number,
  ) => void;
  setItemRef: (
    groupIndex: number,
    itemIndex: number,
    element: HTMLDivElement | null,
  ) => void;
};

export default function TimelineDayGroup(
  props: TimelineDayGroupProps,
): ReactElement {
  const { focused, group, groupIndex, onItemFocus, onKeyDown, setItemRef } =
    props;
  const [day, items] = group;

  return (
    <Box role="group" aria-label={formatDay(day)} sx={{ minWidth: 0 }}>
      <Box
        aria-hidden="true"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          mb: 1,
          minWidth: 0,
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", minWidth: 0 }}
        >
          <CircleIcon sx={{ fontSize: 9, color: "primary.main" }} />
          <Typography
            variant="overline"
            sx={{
              color: "primary.main",
              fontWeight: 700,
              letterSpacing: 0,
              lineHeight: 1,
              minWidth: 0,
              overflowWrap: "anywhere",
              textTransform: "none",
            }}
          >
            {formatDay(day)}
          </Typography>
        </Stack>
        <Chip
          label={items.length}
          size="small"
          sx={{
            height: 20,
            minWidth: 28,
            bgcolor: "action.hover",
            color: "text.secondary",
            fontSize: 11,
          }}
        />
      </Box>

      <Box
        component="ul"
        role="presentation"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          pl: 2,
          ml: 0.5,
          borderLeft: "2px solid",
          borderColor: "primary.light",
          display: "flex",
          flexDirection: "column",
          gap: 1,
          minWidth: 0,
        }}
      >
        {items.map((event, itemIndex) => {
          const isFocused =
            focused !== null &&
            focused[0] === groupIndex &&
            focused[1] === itemIndex;
          const isTabStop =
            focused === null ? groupIndex === 0 && itemIndex === 0 : isFocused;

          return (
            <TimelineEventItem
              key={event.id}
              event={event}
              groupIndex={groupIndex}
              isFocused={isFocused}
              isTabStop={isTabStop}
              itemIndex={itemIndex}
              onFocus={onItemFocus}
              onKeyDown={onKeyDown}
              setItemRef={setItemRef}
            />
          );
        })}
      </Box>
    </Box>
  );
}

type TimelineEventItemProps = {
  event: Event;
  groupIndex: number;
  isFocused: boolean;
  isTabStop: boolean;
  itemIndex: number;
  onFocus: (groupIndex: number, itemIndex: number) => void;
  onKeyDown: (
    event: KeyboardEvent<HTMLDivElement>,
    groupIndex: number,
    itemIndex: number,
  ) => void;
  setItemRef: (
    groupIndex: number,
    itemIndex: number,
    element: HTMLDivElement | null,
  ) => void;
};

function TimelineEventItem(props: TimelineEventItemProps): ReactElement {
  const {
    event,
    groupIndex,
    isFocused,
    isTabStop,
    itemIndex,
    onFocus,
    onKeyDown,
    setItemRef,
  } = props;
  const colors = CATEGORY_COLORS[event.category];

  return (
    <Box
      component="li"
      role="presentation"
      sx={{ m: 0.42, minWidth: 0, p: 0, position: "relative" }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          left: -25,
          top: 18,
          width: 10,
          height: 10,
          borderRadius: "50%",
          bgcolor: isFocused ? colors.main : "background.paper",
          border: "2px solid",
          borderColor: colors.main,
          boxShadow: (theme) => `0 0 0 3px ${theme.palette.background.paper}`,
        }}
      />
      <div
        role="treeitem"
        tabIndex={isTabStop ? 0 : -1}
        aria-selected={isFocused}
        aria-label={`${event.title}, ${formatTime(event.date)}${
          event.description ? ", " + event.description : ""
        }`}
        ref={(element) => setItemRef(groupIndex, itemIndex, element)}
        onFocus={() => onFocus(groupIndex, itemIndex)}
        onKeyDown={(keyboardEvent) =>
          onKeyDown(keyboardEvent, groupIndex, itemIndex)
        }
        style={{ minWidth: 0, outline: "none" }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 1.5,
            cursor: "default",
            border: "1px solid",
            borderLeft: "4px solid",
            borderColor: isFocused ? colors.main : "divider",
            borderLeftColor: colors.main,
            borderRadius: 1,
            bgcolor: isFocused ? colors.softBg : "background.paper",
            boxShadow: isFocused ? `0 0 0 2px ${colors.border}` : undefined,
            transition: "border-color 0.15s, box-shadow 0.15s, transform 0.15s",
            minWidth: 0,
            overflow: "hidden",
            "&:hover": {
              borderColor: colors.border,
              borderLeftColor: colors.main,
            },
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{
              alignItems: { xs: "stretch", sm: "flex-start" },
              justifyContent: "space-between",
              gap: 1,
              minWidth: 0,
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontWeight: 650,
                color: "text.primary",
                minWidth: 0,
                overflowWrap: "anywhere",
              }}
            >
              {event.title}
            </Typography>
            <Stack
              direction="row"
              spacing={0.75}
              sx={{
                flexShrink: 1,
                flexWrap: "wrap",
                justifyContent: { xs: "flex-start", sm: "flex-end" },
                maxWidth: "100%",
                minWidth: 0,
                rowGap: 0.75,
              }}
            >
              <Tooltip title="Edit event" placement="top">
                <IconButton
                  aria-label={`Edit ${event.title}`}
                  component={Link}
                  size="small"
                  to={`/${Resource.EVENTS}/${event.id}/${RouterAction.EDIT}`}
                  onKeyDown={(keyboardEvent) => {
                    keyboardEvent.stopPropagation();
                  }}
                  sx={{
                    width: 24,
                    height: 24,
                    color: "text.secondary",
                  }}
                >
                  <EditIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
              <Chip
                label={event.category}
                size="small"
                sx={{
                  fontSize: 11,
                  height: 22,
                  bgcolor: colors.chipBg,
                  color: colors.chipColor,
                  fontWeight: 650,
                }}
              />
              <Chip
                label={formatTime(event.date)}
                size="small"
                sx={{
                  fontSize: 11,
                  height: 22,
                  bgcolor: "grey.100",
                  color: "text.secondary",
                  fontWeight: 500,
                }}
              />
            </Stack>
          </Stack>
          {event.description && (
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                display: "block",
                mt: 0.5,
              }}
            >
              {event.description}
            </Typography>
          )}
        </Paper>
      </div>
    </Box>
  );
}
