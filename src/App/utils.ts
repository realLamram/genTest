export const RouterAction = {
  EDIT: "edit",
  INDEX: "index",
  NEW: "new",
  SHOW: "show",
} as const;

export type RouterAction = (typeof RouterAction)[keyof typeof RouterAction];

export const Resource = {
  DASHBOARD: "dashboard",
  EVENTS: "events",
} as const;

export type Resource = (typeof Resource)[keyof typeof Resource];
