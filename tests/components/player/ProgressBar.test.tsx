import { render, screen, fireEvent } from "@testing-library/react";
import { ProgressBar } from "@/components/player/ProgressBar";

describe("ProgressBar component", () => {
  test("renders with correct progress width", () => {
    render(<ProgressBar progress={40} onSeek={jest.fn()} />);

    const filledDiv = screen.getByTestId("progress-filled");
    expect(filledDiv).toHaveStyle({ width: "40%" });
  });

  test("clicking calls onSeek with correct percent", () => {
    const mockOnSeek = jest.fn();
    render(<ProgressBar progress={0} onSeek={mockOnSeek} />);

    const progressBar = screen.getByTestId("progress-bar");
    const mockRect = { left: 0, width: 200, top: 0, height: 1, right: 200, bottom: 1, x: 0, y: 0, toJSON: () => {} };
    progressBar.getBoundingClientRect = jest.fn(() => mockRect);

    fireEvent.click(progressBar, { clientX: 100 });

    expect(mockOnSeek).toHaveBeenCalledWith(0.5);
  });
});
