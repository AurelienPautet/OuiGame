import { describe, it, expect, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";

const levels = Array.from({ length: 8 }, (_, i) => ({
  level_id: i + 1,
  level_name: `Level ${i + 1}`,
  level_json: { data: [] },
  level_rating: null,
  level_creator_name: "bob",
  level_img: "",
}));

vi.mock("../../../hooks/api", () => ({
  useLevels: () => ({ data: levels, isLoading: false }),
  useMyLevels: () => ({ data: [], isLoading: false }),
}));

import { renderWithProviders } from "../../../test/renderWithProviders";
import { LevelSelector } from "../LevelSelector";

describe("LevelSelector room mode", () => {
  it("Random selects 5 distinct levels from the list", () => {
    const onMultiSelect = vi.fn();
    renderWithProviders(
      <LevelSelector mode="room" onMultiSelect={onMultiSelect} />
    );
    fireEvent.click(screen.getByRole("button", { name: /random/i }));

    const picked = onMultiSelect.mock.lastCall?.[0] as number[];
    expect(picked).toHaveLength(5);
    expect(new Set(picked).size).toBe(5);
    for (const id of picked) expect(id).toBeGreaterThanOrEqual(1);
    for (const id of picked) expect(id).toBeLessThanOrEqual(8);
    expect(screen.getByText(/5 level\(s\) selected/i)).toBeTruthy();
  });

  it("does not show Random outside room mode", () => {
    renderWithProviders(<LevelSelector mode="solo" />);
    expect(screen.queryByRole("button", { name: /random/i })).toBeNull();
  });
});
