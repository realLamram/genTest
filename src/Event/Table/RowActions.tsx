import EditIcon from "@mui/icons-material/Edit";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import { IconButton, Stack, Tooltip } from "@mui/material";
import { type ReactElement } from "react";
import { Link } from "react-router-dom";
import { useDataProvider } from "../../ui";

//NOTE: Currently not used
export default function RowActions<T>(): ReactElement {
  const { data } = useDataProvider<T>();

  return (
    <Stack direction="row">
      <Tooltip title="Edit" placement="top">
        <IconButton aria-label="Edit event" size="small" component={Link} to="">
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Detail" placement="top">
        <IconButton
          aria-label="View event detail"
          size="small"
          component={Link}
          to={`${data ?? ""}`}
        >
          <KeyboardDoubleArrowRightIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
