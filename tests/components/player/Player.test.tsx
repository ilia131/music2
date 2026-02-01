import { render, screen, fireEvent, act } from "@testing-library/react";
import { Provider } from "react-redux";
import { store as appStore } from "@/redux/store";
import Player from "@/components/player/Player";
import { setQueue, togglePlay, playNext } from "@/redux/features/playerSlice";

interface NextImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
}



jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: NextImageProps) => {
    const { src, alt, width, height, className, style, ...rest } = props;
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={style}
        {...rest}
      />
    );
  },
}));


beforeAll(() => {
  Object.defineProperty(HTMLMediaElement.prototype, "play", {
    configurable: true,
    value: jest.fn().mockResolvedValue(undefined),
  });
  Object.defineProperty(HTMLMediaElement.prototype, "pause", {
    configurable: true,
    value: jest.fn(),
  });
  Object.defineProperty(HTMLMediaElement.prototype, "duration", {
    configurable: true,
    get: () => 100,
  });
});

const mockSong = {
  id: "1",
  title: "Test Song",
  artist: "Artist",
  audioUrl: "/test.mp3",
  image: "/test.jpg",
};

const secondSong = {
  id: "2",
  title: "Second Song",
  artist: "Artist 2",
  audioUrl: "/test2.mp3",
  image: "/test2.jpg",
};

describe("Player component", () => {
  beforeEach(() => {
    act(() => {
      appStore.dispatch(
        setQueue({ songs: [mockSong, secondSong], startIndex: 0 })
      );
    });
  });

  test("renders song info", () => {
    render(
      <Provider store={appStore}>
        <Player />
      </Provider>
    );

    expect(screen.getByText("Test Song")).toBeInTheDocument();
    expect(screen.getByText("Artist")).toBeInTheDocument();
    expect(screen.getByAltText("Test Song")).toBeInTheDocument();
  });

  test("pause button toggles isPlaying to false", () => {
    render(
      <Provider store={appStore}>
        <Player />
      </Provider>
    );

    const pauseButton = screen.getByLabelText(/pause/i);

    act(() => {
      fireEvent.click(pauseButton);
    });

    expect(appStore.getState().player.isPlaying).toBe(false);
  });

  test("play button toggles isPlaying to true", () => {
    act(() => {
      appStore.dispatch(togglePlay());
    });

    render(
      <Provider store={appStore}>
        <Player />
      </Provider>
    );

    const playButton = screen.getByLabelText(/play/i);

    act(() => {
      fireEvent.click(playButton);
    });

    expect(appStore.getState().player.isPlaying).toBe(true);
  });

  test("next button works", () => {
    render(
      <Provider store={appStore}>
        <Player />
      </Provider>
    );

    const nextButton = screen.getByLabelText(/next/i);

    act(() => {
      fireEvent.click(nextButton);
    });

    expect(appStore.getState().player.currentIndex).toBe(1);
  });

  test("previous button works", () => {
    render(
      <Provider store={appStore}>
        <Player />
      </Provider>
    );

    act(() => {
      appStore.dispatch(playNext());
    });

    const prevButton = screen.getByLabelText(/previous/i);
    act(() => {
      fireEvent.click(prevButton);
    });

    expect(appStore.getState().player.currentIndex).toBe(0);
  });

  test("volume change works", () => {
    render(
      <Provider store={appStore}>
        <Player />
      </Provider>
    );

    const volumeSlider = screen.getByTestId("volume-slider");

    act(() => {
      fireEvent.change(volumeSlider, { target: { value: 0.7 } });
    });

    expect(appStore.getState().player.volume).toBe(0.7);
  });
});



// // __tests__/Player.test.tsx
// import { render, screen, fireEvent, act } from "@testing-library/react";
// import { Provider } from "react-redux";
// import { store as appStore } from "@/redux/store";
// import Player from "@/components/player/Player";
// import {
//   setQueue,
//   playNext,
//   playPrev,
// } from "@/redux/features/playerSlice";

// // --- Mock next/image ---
// jest.mock("next/image", () => ({
//   __esModule: true,
//   default: (props: any) => <img {...props} />,
// }));

// // --- Mock HTMLMediaElement methods ---
// beforeAll(() => {
//   Object.defineProperty(HTMLMediaElement.prototype, "play", {
//     configurable: true,
//     value: jest.fn().mockResolvedValue(undefined),
//   });
//   Object.defineProperty(HTMLMediaElement.prototype, "pause", {
//     configurable: true,
//     value: jest.fn(),
//   });
//   Object.defineProperty(HTMLMediaElement.prototype, "duration", {
//     configurable: true,
//     get: () => 100,
//   });
// });

// // --- Mock songs ---
// const mockSong = { id: "1", title: "Test Song", artist: "Artist", audioUrl: "/test.mp3", image: "/test.jpg" };
// const secondSong = { id: "2", title: "Second Song", artist: "Artist 2", audioUrl: "/test2.mp3", image: "/test2.jpg" };

// // --- Utility render function ---
// const renderWithProvider = (ui: React.ReactNode) =>
//   render(<Provider store={appStore}>{ui}</Provider>);

// describe("Player component", () => {
//   beforeEach(() => {
//     act(() => {
//       appStore.dispatch(setQueue({ songs: [mockSong, secondSong], startIndex: 0 }));
//     });
//   });

//   test("renders song info correctly", () => {
//     renderWithProvider(<Player />);
//     expect(screen.getByText(mockSong.title)).toBeInTheDocument();
//     expect(screen.getByText(mockSong.artist)).toBeInTheDocument();
//     expect(screen.getByAltText(mockSong.title)).toBeInTheDocument();
//   });

//   test("play button toggles isPlaying to true", () => {
//     renderWithProvider(<Player />);
//     const playButton = screen.getByLabelText(/play/i);
//     act(() => {
//       fireEvent.click(playButton);
//     });
//     expect(appStore.getState().player.isPlaying).toBe(true);
//   });

//   test("pause button toggles isPlaying to false", () => {
//     act(() => {
//       appStore.dispatch({ type: "player/togglePlay" });
//     });
//     renderWithProvider(<Player />);
//     const pauseButton = screen.getByLabelText(/pause/i);
//     act(() => {
//       fireEvent.click(pauseButton);
//     });
//     expect(appStore.getState().player.isPlaying).toBe(false);
//   });

//   test("next button increments currentIndex", () => {
//     renderWithProvider(<Player />);
//     const nextButton = screen.getByLabelText(/next/i);
//     act(() => fireEvent.click(nextButton));
//     expect(appStore.getState().player.currentIndex).toBe(1);
//   });

//   test("previous button decrements currentIndex", () => {
//     act(() => appStore.dispatch(playNext()));
//     renderWithProvider(<Player />);
//     const prevButton = screen.getByLabelText(/previous/i);
//     act(() => fireEvent.click(prevButton));
//     expect(appStore.getState().player.currentIndex).toBe(0);
//   });

//   test("volume slider changes volume", () => {
//     renderWithProvider(<Player />);
//     const volumeSlider = screen.getByTestId("volume-slider");
//     act(() => {
//       fireEvent.change(volumeSlider, { target: { value: "0.7" } });
//     });
//     expect(appStore.getState().player.volume).toBe(0.7);
//   });
// });
