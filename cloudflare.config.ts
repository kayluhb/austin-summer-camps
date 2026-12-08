import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "austin-camps-map",
		compatibilityDate: "2025-05-08",
		entrypoint: "./workers/app.ts",
		observability: {
			enabled: true,
		},
	},
});
