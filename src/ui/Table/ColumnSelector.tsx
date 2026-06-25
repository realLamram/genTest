import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import {
  Checkbox,
  FormControlLabel,
  Popover,
  Stack,
  Typography,
} from "@mui/material";
import React, { type ReactElement, useEffect, useState } from "react";
import { useBreakPoints } from "../../hooks";

import { Button } from "../Button";
import type { HeadCell, SelectedColumnsProps } from "./types";

type VisibilityConfig = { visibility: boolean };

export type ColumnSelectorProps<T> = {
  headCells: HeadCell<T>[];
  selectedColumns?: SelectedColumnsProps;
  onChange: (columns: SelectedColumnsProps) => void;
};

export default function ColumnSelector<T>(
  props: ColumnSelectorProps<T>,
): ReactElement {
  const { headCells, selectedColumns = {}, onChange } = props;
  const { downMD } = useBreakPoints();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [columnsVisibility, setColumnsVisibility] = useState<
    Record<keyof T, VisibilityConfig>
  >({} as Record<keyof T, VisibilityConfig>);

  useEffect(() => {
    const initialState = headCells.reduce(
      (acc, cell) => {
        const key = cell.id as keyof T;
        const visibility =
          (selectedColumns as Partial<Record<keyof T, VisibilityConfig>>)?.[key]
            ?.visibility ?? true;
        acc[key] = { visibility };
        return acc;
      },
      {} as Record<keyof T, VisibilityConfig>,
    );

    setColumnsVisibility(initialState);
  }, [headCells, selectedColumns]);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleToggle = (column: keyof T) => {
    const newState = {
      ...columnsVisibility,
      [column]: { visibility: !columnsVisibility[column]?.visibility },
    };
    setColumnsVisibility(newState);
    onChange(newState as unknown as SelectedColumnsProps);
  };

  const open = Boolean(anchorEl);
  const id = open ? "column-selector-popover" : undefined;

  const showBadge = Object.values(columnsVisibility).some(
    (visibility) => !(visibility as VisibilityConfig).visibility,
  );

  return (
    <div>
      <Button
        icon={<ViewColumnIcon />}
        tooltip={"Select Columns"}
        variant="text"
        size="small"
        onClick={handleClick}
        badgeProps={{
          color: "error",
          variant: "dot",
          invisible: !showBadge,
          sx: {
            "& .MuiBadge-badge": {
              top: 6,
              right: downMD ? 18 : 4,
            },
          },
        }}
      >
        Columns
      </Button>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Stack direction="column" sx={{ p: 2 }}>
          <Typography variant="subtitle1">{"Select Columns"}</Typography>
          {headCells.map((column) => {
            const key = column.id as keyof T;
            return (
              <FormControlLabel
                key={String(column.id)}
                control={
                  <Checkbox
                    checked={columnsVisibility[key]?.visibility ?? true}
                    onChange={() => handleToggle(key)}
                  />
                }
                label={column.label}
              />
            );
          })}
        </Stack>
      </Popover>
    </div>
  );
}
