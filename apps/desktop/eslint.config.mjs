import { createConfig } from "@wal/config/eslint";

export default [
  // electron-vite writes a short-lived electron.vite.config.ts.<n>.mjs while building.
  { ignores: ["out/**", "electron.vite.config.ts.*.mjs"] },
  ...createConfig({ tsconfigRootDir: import.meta.dirname }),
];
