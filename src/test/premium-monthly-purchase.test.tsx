import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import GetPremium from "@/pages/GetPremium";
import { purchaseSubscription } from "@/hooks/useRevenueCat";

vi.mock("@/hooks/useUserPlan", () => ({
  useUserPlan: () => ({
    plan: "free",
    subscriptionSource: null,
    isAuthenticated: true,
    refetch: vi.fn(),
  }),
}));

vi.mock("@/hooks/useRevenueCat", () => ({ purchaseSubscription: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(window, "Android");
  sessionStorage.clear();
  vi.clearAllMocks();
});

describe("Premium Android purchases", () => {
  it("requests the monthly Premium package through the existing native purchase flow", () => {
    Object.defineProperty(window, "Android", { configurable: true, value: {} });
    render(
      <HelmetProvider>
        <MemoryRouter>
          <GetPremium />
        </MemoryRouter>
      </HelmetProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /Get Premium Now/ }));

    expect(purchaseSubscription).toHaveBeenCalledExactlyOnceWith("premium", "monthly", "free");
  });
});