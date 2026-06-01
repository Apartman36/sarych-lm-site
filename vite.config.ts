import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/sarych-lm-site/",
  plugins: [react()],
});
