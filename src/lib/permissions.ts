export type Role = "owner" | "editor" | "viewer";

export const permissions = {
  manageWorkspace: ["owner"],
  editContent: ["owner", "editor"],
  viewContent: ["owner", "editor", "viewer"]
} as const;

export function can(role: Role, action: keyof typeof permissions) {
  return permissions[action].includes(role);
}
