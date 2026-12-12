import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Os dados vêm de ../dados (fonte única do repositório); não copiar para app/.
export default defineConfig({ plugins: [react()], server: { fs: { allow: [".."] } } });
