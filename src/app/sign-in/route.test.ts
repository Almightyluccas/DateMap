import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";
import { GET } from "./route";

jest.mock(
  "@workos-inc/authkit-nextjs",
  () => ({ getSignInUrl: jest.fn() }),
  { virtual: true },
);
jest.mock("next/navigation", () => ({ redirect: jest.fn() }));

it("redirects to the full sign-in URL returned by AuthKit", async () => {
  const url = "https://auth.example.com/sign-in?state=test-state";
  jest.mocked(getSignInUrl).mockResolvedValue(url);

  await GET();

  expect(redirect).toHaveBeenCalledWith(url);
});
