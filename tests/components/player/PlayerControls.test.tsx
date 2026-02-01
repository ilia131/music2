import { render, screen, fireEvent, act } from "@testing-library/react";
import { PlayerControls } from "@/components/player/PlayerControls";

describe("PlayerControls component", () => {
  const mockPlayPause = jest.fn();
  const mockNext = jest.fn();
  const mockPrev = jest.fn();
  const mockToggleShuffle = jest.fn();
  const mockCycleRepeat = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders all buttons with correct aria-labels", () => {
    render(
      <PlayerControls
        isPlaying={false}
        onPlayPause={mockPlayPause}
        onNext={mockNext}
        onPrev={mockPrev}
        repeat="none"
        shuffle={false}
        onToggleShuffle={mockToggleShuffle}
        onCycleRepeat={mockCycleRepeat}
      />
    );

    expect(screen.getByLabelText(/play/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/next/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/previous/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/shuffle/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/repeat/i)).toBeInTheDocument();
  });

  test("play/pause button calls callback", () => {
    render(
      <PlayerControls
        isPlaying={false}
        onPlayPause={mockPlayPause}
        onNext={mockNext}
        onPrev={mockPrev}
        repeat="none"
        shuffle={false}
        onToggleShuffle={mockToggleShuffle}
        onCycleRepeat={mockCycleRepeat}
      />
    );

    const playButton = screen.getByLabelText(/play/i);
    act(() => {
      fireEvent.click(playButton);
    });
    expect(mockPlayPause).toHaveBeenCalledTimes(1);
  });

  test("next button calls callback", () => {
    render(
      <PlayerControls
        isPlaying={false}
        onPlayPause={mockPlayPause}
        onNext={mockNext}
        onPrev={mockPrev}
        repeat="none"
        shuffle={false}
        onToggleShuffle={mockToggleShuffle}
        onCycleRepeat={mockCycleRepeat}
      />
    );

    const nextButton = screen.getByLabelText(/next/i);
    act(() => {
      fireEvent.click(nextButton);
    });
    expect(mockNext).toHaveBeenCalledTimes(1);
  });

  test("previous button calls callback", () => {
    render(
      <PlayerControls
        isPlaying={false}
        onPlayPause={mockPlayPause}
        onNext={mockNext}
        onPrev={mockPrev}
        repeat="none"
        shuffle={false}
        onToggleShuffle={mockToggleShuffle}
        onCycleRepeat={mockCycleRepeat}
      />
    );

    const prevButton = screen.getByLabelText(/previous/i);
    act(() => {
      fireEvent.click(prevButton);
    });
    expect(mockPrev).toHaveBeenCalledTimes(1);
  });

  test("shuffle button calls callback", () => {
    render(
      <PlayerControls
        isPlaying={false}
        onPlayPause={mockPlayPause}
        onNext={mockNext}
        onPrev={mockPrev}
        repeat="none"
        shuffle={false}
        onToggleShuffle={mockToggleShuffle}
        onCycleRepeat={mockCycleRepeat}
      />
    );

    const shuffleButton = screen.getByLabelText(/shuffle/i);
    act(() => {
      fireEvent.click(shuffleButton);
    });
    expect(mockToggleShuffle).toHaveBeenCalledTimes(1);
  });

  test("repeat button calls callback", () => {
    render(
      <PlayerControls
        isPlaying={false}
        onPlayPause={mockPlayPause}
        onNext={mockNext}
        onPrev={mockPrev}
        repeat="none"
        shuffle={false}
        onToggleShuffle={mockToggleShuffle}
        onCycleRepeat={mockCycleRepeat}
      />
    );

    const repeatButton = screen.getByLabelText(/repeat/i);
    act(() => {
      fireEvent.click(repeatButton);
    });
    expect(mockCycleRepeat).toHaveBeenCalledTimes(1);
  });
});
