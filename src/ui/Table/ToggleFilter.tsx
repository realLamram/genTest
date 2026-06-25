import FilterListIcon from "@mui/icons-material/FilterList";
import { Badge, IconButton, type IconButtonProps } from "@mui/material";
import { type ReactElement } from "react";

export type ToggleFilterProps = IconButtonProps & {
  filter: Record<string, any> | null;
  onClick: (value: boolean) => void;
  openDialog: boolean;
};

const getNonNullFilterCount = (filter: Record<string, any> | null): number => {
  if (!filter) return 0;

  return Object.values(filter).filter((value) => {
    if (value === null || value === undefined) return false;

    if (typeof value === "object") {
      return Object.values(value).some((v) => v !== null);
    }

    return true;
  }).length;
};
export default function ToggleFilter(props: ToggleFilterProps): ReactElement {
  const { filter, onClick, openDialog, ...other } = props;

  return (
    <IconButton
      disabled={openDialog}
      onClick={() => onClick(!openDialog)}
      {...other}
    >
      <Badge
        badgeContent={getNonNullFilterCount(filter)}
        color={getNonNullFilterCount(filter) ? "primary" : "info"}
      >
        <FilterListIcon
          color={getNonNullFilterCount(filter) ? "error" : "primary"}
        />
      </Badge>
    </IconButton>
  );
}
