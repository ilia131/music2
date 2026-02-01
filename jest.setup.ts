import '@testing-library/jest-dom'
import 'whatwg-fetch'; 


beforeAll(() => {
    Object.defineProperty(HTMLMediaElement.prototype, 'play', {
      configurable: true,
      value: jest.fn().mockResolvedValue(undefined), // mock play
    });
    Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
      configurable: true,
      value: jest.fn(), // mock pause
    });
    Object.defineProperty(HTMLMediaElement.prototype, 'duration', {
      configurable: true,
      value: 100, // mock duration
    });
  });



 