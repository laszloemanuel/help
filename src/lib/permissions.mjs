export const permissions = {
  manageWorkspace: ["owner"],
  editContent: ["owner", "editor"],
  viewContent: ["owner", "editor", "viewer"]
};

export function can(role, action) {
  return permissions[action].includes(role);
}
