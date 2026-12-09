export const DEFAULT_COLLEGE_NAME = "Govind Ballabh Pant Institute of Engineering & Technology, Pauri Garhwal";

/** Keep older profiles visible while allowing students to specify their own college. */
export const studentCollegeName = (profile = {}) =>
  profile.collegeName?.trim() || DEFAULT_COLLEGE_NAME;
