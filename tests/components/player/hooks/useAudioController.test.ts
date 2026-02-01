import { renderHook, act } from "@testing-library/react";
import { useAudioController } from "@/hooks/player/useAudioPlayer";



const mockSong = {
  id: "1",
  title: "Test Song",
  artist: "Artist",
  audioUrl: "/test.mp3",
  image: "/test.jpg",
};

describe("useAudioController", () => {
  test("seek updates currentTime", () => {
    const { result } = renderHook(() =>
      useAudioController(mockSong, true, 1, jest.fn())
    );

    const audio = document.createElement("audio");
    Object.defineProperty(audio, "duration", {
      configurable: true,
      get: () => 100,
    });
    Object.defineProperty(audio, "play", {
      configurable: true,
      value: jest.fn().mockResolvedValue(undefined),
    });
    Object.defineProperty(audio, "pause", {
      configurable: true,
      value: jest.fn(),
    });

    result.current.audioRef.current = audio;

    act(() => {
      result.current.seek(0.5);
    });

    expect(audio.currentTime).toBe(50);
  });
});
