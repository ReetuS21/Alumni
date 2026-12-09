import React from "react";
import { render, screen } from "@testing-library/react";
import { CollegeIdentity } from "./CollegeIdentity";
import { DEFAULT_COLLEGE_NAME } from "../utils/college";
import { emptyStudentProfile, normalizeStudentProfile } from "../utils/profile";

test("older student profiles show the institute and supplied logo", () => {
  const profile = normalizeStudentProfile({ name: "Existing Student" });
  render(<CollegeIdentity profile={profile} />);
  expect(screen.getByText(DEFAULT_COLLEGE_NAME)).toBeVisible();
  expect(screen.getByRole("img", { name: "College logo" })).toHaveAttribute("src", expect.stringContaining("/college-logo.png"));
  expect(emptyStudentProfile().collegeName).toBe(DEFAULT_COLLEGE_NAME);
});

test("a student's saved college is shown instead of the default", () => {
  const profile = normalizeStudentProfile({ collegeName: "  Another College  " });
  render(<CollegeIdentity profile={profile} />);
  expect(screen.getByText("Another College")).toBeVisible();
  expect(screen.queryByText(DEFAULT_COLLEGE_NAME)).not.toBeInTheDocument();
});

test("blank legacy college values fall back to the institute", () => {
  expect(normalizeStudentProfile({ collegeName: "  " }).collegeName).toBe(DEFAULT_COLLEGE_NAME);
});
