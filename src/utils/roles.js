export const ADMIN_NAME = "Portal administrator";

const ROLE_LABELS = { student: "Student", teacher: "Faculty", alumni: "Alumni", admin: ADMIN_NAME };
export const roleLabel = (role) => ROLE_LABELS[role] || role;
