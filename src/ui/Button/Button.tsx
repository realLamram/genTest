import {
  Badge,
  type BadgeProps,
  Box,
  IconButton,
  Link,
  Button as MuiButton,
  type ButtonProps as MuiButtonProps,
  Tooltip,
} from "@mui/material";
import {
  isValidElement,
  type ReactElement,
  type ReactNode,
  useState,
} from "react";
import { Link as RouterLink } from "react-router-dom";
import { useBreakPoints } from "../../hooks";

export type ButtonProps = MuiButtonProps & {
  icon?: ReactNode;
  loading?: boolean;
  tooltip?: ReactNode;
  url?: string;
  dialogTitle?: ReactNode;
  dialogContent?: ReactNode;
  badgeContent?: ReactNode;
  badgeProps?: BadgeProps;
  iconButton?: boolean;
};

export default function Button(props: ButtonProps): ReactElement {
  const {
    dialogTitle,
    onClick,
    icon,
    loading,
    tooltip,
    url,
    badgeContent,
    badgeProps,
    iconButton,
    size = "medium",
    ...buttonProps
  } = props;

  const { downMD } = useBreakPoints();

  const [open, setOpen] = useState<boolean>(false);

  const content = props.children;

  const handleClick = dialogTitle ? () => setOpen(!open) : onClick;

  let children = (
    <>
      {iconButton ? (
        <IconButton onClick={handleClick} {...buttonProps}>
          {icon || content}
        </IconButton>
      ) : (
        <MuiButton
          size={downMD ? "small" : size}
          loading={loading}
          variant="outlined"
          onClick={handleClick}
          // startIcon={!downLG && icon}
          {...buttonProps}
        >
          {downMD && icon ? (
            <>
              {icon} <Box sx={{ display: "none" }}>{content}</Box>
            </>
          ) : (
            content
          )}
        </MuiButton>
      )}
    </>
  );

  if (url && props.disabled !== true) {
    children = (
      <Link component={RouterLink} to={url}>
        {children}
      </Link>
    );
  }
  if (tooltip || (downMD && icon) || iconButton) {
    children = (
      <Tooltip title={tooltip ?? content} enterDelay={1000}>
        <Box component="span">{children}</Box>
      </Tooltip>
    );
  }

  if (badgeContent || badgeProps) {
    const { sx, ...other } = badgeProps || {};
    const finalBadgeProps = isValidElement(badgeContent)
      ? {
          sx: {
            "& .MuiBadge-badge": {
              width: 20,
              height: 20,
              borderRadius: "50%",
              backgroundColor: "transparent",
            },
            ...sx,
          },
          ...other,
        }
      : badgeProps || {};

    children = (
      <Badge badgeContent={badgeContent} color="primary" {...finalBadgeProps}>
        {children}
      </Badge>
    );
  }

  return children;
}
