import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const nomDepot = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = nomDepot ? `/${nomDepot}/` : "/";

export default defineConfig({
  base,
  plugins: [react()],
});
