import {
  Badge,
  type BadgeProps,
  Box,
  IconButton,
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
  const navigationProps =
    url && props.disabled !== true
      ? {
          component: RouterLink,
          to: url,
        }
      : {};
  const accessibleLabel =
    buttonProps["aria-label"] ??
    (typeof tooltip === "string" ? tooltip : undefined) ??
    (typeof content === "string" ? content : undefined);

  let children = (
    <>
      {iconButton ? (
        <IconButton
          aria-label={accessibleLabel}
          onClick={handleClick}
          {...navigationProps}
          {...buttonProps}
        >
          {icon || content}
        </IconButton>
      ) : (
        <MuiButton
          size={downMD ? "small" : size}
          loading={loading}
          variant="outlined"
          onClick={handleClick}
          aria-label={downMD && icon ? accessibleLabel : undefined}
          startIcon={downMD ? undefined : icon}
          {...navigationProps}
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
