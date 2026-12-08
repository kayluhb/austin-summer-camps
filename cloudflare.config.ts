import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "austin-camps-map",
		compatibilityDate: "2025-05-08",
		entrypoint: "./workers/app.ts",
		observability: {
			enabled: true,
		},
		// cf dev only loads .dev.vars values for declared secrets.
		env: {
			MAPBOX_TOKEN: bindings.secret(),
		},
	},
});
