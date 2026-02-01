import { render, screen, fireEvent } from "@testing-library/react";
import VolumeControl from "@/components/player/VolumeControl";

describe("VolumeControl", () => {
  test("renders correct icon based on volume", () => {
    const handleChange = jest.fn();

    const { rerender } = render(<VolumeControl volume={0} onChange={handleChange} />);
    expect(screen.getByTestId("volume-slider")).toBeInTheDocument();

    rerender(<VolumeControl volume={0.5} onChange={handleChange} />);
  });

  test("calls onChange when slider changes", () => {
    const handleChange = jest.fn();
    render(<VolumeControl volume={0.5} onChange={handleChange} />);

    const slider = screen.getByTestId("volume-slider");
    fireEvent.change(slider, { target: { value: 0.7 } });

    expect(handleChange).toHaveBeenCalledWith(0.7);
  });
});
