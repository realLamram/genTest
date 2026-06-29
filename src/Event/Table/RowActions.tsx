import EditIcon from "@mui/icons-material/Edit";
import { IconButton, Stack, Tooltip } from "@mui/material";
import { type ReactElement } from "react";
import { Link } from "react-router-dom";
import { Resource, RouterAction } from "../../App/utils";
import { useDataProvider } from "../../ui";

type RowWithId = {
  id: number | string;
};

export default function RowActions<T extends RowWithId>(): ReactElement {
  const { data } = useDataProvider<T>();

  return (
    <Stack direction="row">
      <Tooltip title="Edit" placement="top">
        <IconButton
          aria-label="Edit event"
          size="small"
          component={Link}
          to={`/${Resource.EVENTS}/${data.id}/${RouterAction.EDIT}`}
        >
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
