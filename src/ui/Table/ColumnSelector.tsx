import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import {
  Checkbox,
  FormControlLabel,
  Popover,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { type ReactElement, useEffect, useState } from "react";
import { useBreakPoints } from "../../hooks";

import { Button } from "../Button";
import type { ColumnConfig, HeadCell, SelectedColumnsProps } from "./types";

type ColumnSelectorConfig = Required<ColumnConfig>;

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
    Record<keyof T, ColumnSelectorConfig>
  >({} as Record<keyof T, ColumnSelectorConfig>);

  useEffect(() => {
    const initialState = headCells.reduce(
      (acc, cell) => {
        const key = cell.id as keyof T;
        const visibility =
          (selectedColumns as Partial<Record<keyof T, ColumnConfig>>)?.[key]
            ?.visibility ?? true;
        const label =
          (selectedColumns as Partial<Record<keyof T, ColumnConfig>>)?.[key]
            ?.label ?? cell.label;
        acc[key] = { visibility, label };
        return acc;
      },
      {} as Record<keyof T, ColumnSelectorConfig>,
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
      [column]: {
        ...columnsVisibility[column],
        visibility: !columnsVisibility[column]?.visibility,
      },
    };
    setColumnsVisibility(newState);
    onChange(newState as unknown as SelectedColumnsProps);
  };

  const handleLabelChange = (column: keyof T, label: string) => {
    const newState = {
      ...columnsVisibility,
      [column]: {
        ...columnsVisibility[column],
        label,
      },
    };
    setColumnsVisibility(newState);
    onChange(newState as unknown as SelectedColumnsProps);
  };

  const open = Boolean(anchorEl);
  const id = open ? "column-selector-popover" : undefined;

  const showBadge = Object.entries(columnsVisibility).some(([column, config]) => {
    const currentColumn = config as ColumnSelectorConfig;
    const defaultColumn = headCells.find(
      (headCell) => String(headCell.id) === column,
    );
    return (
      !currentColumn.visibility ||
      currentColumn.label !== defaultColumn?.label
    );
  });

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
        <Stack direction="column" spacing={1} sx={{ p: 2, width: 280 }}>
          <Typography variant="subtitle1">{"Select Columns"}</Typography>
          {headCells.map((column) => {
            const key = column.id as keyof T;
            return (
              <Stack
                key={String(column.id)}
                direction="row"
                spacing={1}
                sx={{ alignItems: "center" }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={columnsVisibility[key]?.visibility ?? true}
                      onChange={() => handleToggle(key)}
                    />
                  }
                  label=""
                  sx={{ mr: 0 }}
                />
                <TextField
                  label={column.label}
                  size="small"
                  value={columnsVisibility[key]?.label ?? column.label}
                  onChange={(event) =>
                    handleLabelChange(key, event.target.value)
                  }
                  fullWidth
                />
              </Stack>
            );
          })}
        </Stack>
      </Popover>
    </div>
  );
}
