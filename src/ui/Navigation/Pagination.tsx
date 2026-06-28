import {
  Pagination as MuiPagination,
  type PaginationProps as MuiPaginationProps,
  Stack,
  Typography,
} from "@mui/material";
import { type ChangeEvent, type ReactElement } from "react";
import { useBreakPoints } from "../../hooks";

export type PaginationProps = MuiPaginationProps & {
  count: number;
  page: number;
  onChange: (event: ChangeEvent<unknown>, value: number) => void;
  fetching?: boolean;
  pageSize?: number;
};

export default function Pagination(
  props: PaginationProps,
): ReactElement | null {
  const { count, page, onChange, fetching, pageSize = 10, ...other } = props;
  const { downLG } = useBreakPoints();
  if (!fetching && count > pageSize) {
    return (
      <Stack direction="row" sx={{ alignItems: "end" }}>
        <MuiPagination
          count={count ? Math.ceil(count / pageSize) : 0}
          size={"small"}
          page={page}
          onChange={onChange}
          variant="outlined"
          shape="rounded"
          color="primary"
          showFirstButton
          showLastButton
          siblingCount={downLG ? 0 : 2}
          {...other}
        />
        <Typography sx={{ ml: 1, fontSize: 11 }}>Total:</Typography>
        <Typography sx={{ ml: 0.3, fontSize: 11 }}>{count}</Typography>
      </Stack>
    );
  } else {
    return null;
  }
}
