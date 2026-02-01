import type { Config } from '@jest/types';

const config: Config.InitialOptions = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom', // برای تست React
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1', // alias @ به مسیر پروژه
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'], // اختیاری، برای jest-dom
};

export default config;
