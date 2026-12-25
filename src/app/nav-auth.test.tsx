/** @jest-environment jsdom */

import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { signOut } from "@workos-inc/authkit-nextjs";
import { NavAuth } from "./nav-auth";

const mockUseAuth = jest.fn();

jest.mock(
  "@workos-inc/authkit-nextjs/components",
  () => ({ useAuth: () => mockUseAuth() }),
  { virtual: true },
);

jest.mock(
  "@workos-inc/authkit-nextjs",
  () => ({ signOut: jest.fn().mockResolvedValue(undefined) }),
  { virtual: true },
);

describe("NavAuth", () => {
  it("hides auth controls while the session loads", () => {
    mockUseAuth.mockReturnValue({ loading: true, user: null });

    const { container } = render(<NavAuth />);

    expect(container).toBeEmptyDOMElement();
  });

  it("links signed-out visitors to the sign-in route", () => {
    mockUseAuth.mockReturnValue({ loading: false, user: null });

    render(<NavAuth />);

    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute(
      "href",
      "/sign-in",
    );
  });

  it("shows the user's first name and signs out through the server action", async () => {
    mockUseAuth.mockReturnValue({
      loading: false,
      user: { firstName: "Sam", email: "sam@example.com" },
    });

    render(<NavAuth />);

    expect(screen.getByText("Sam")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
    await waitFor(() => expect(signOut).toHaveBeenCalledTimes(1));
  });

  it("shows the email when the user has no first name", () => {
    mockUseAuth.mockReturnValue({
      loading: false,
      user: { firstName: null, email: "sam@example.com" },
    });

    render(<NavAuth />);

    expect(screen.getByText("sam@example.com")).toBeInTheDocument();
  });
});
