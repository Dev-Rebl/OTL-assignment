import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

const proxyPrefix = "^/api/otl(?=/|\\?|$)";

export default defineConfig(({ mode }) => {
  const { OTL_API_BASE_URL, OTL_API_KEY } = loadEnv(
    mode,
    process.cwd(),
    "OTL_",
  );

  return {
    plugins: [react()],
    server: {
      proxy:
        OTL_API_BASE_URL && OTL_API_KEY
          ? {
              [proxyPrefix]: {
                target: OTL_API_BASE_URL,
                changeOrigin: true,
                configure: (proxy) => {
                  proxy.on("proxyReq", (request) => {
                    request.setHeader("Authorization", `ApiKey ${OTL_API_KEY}`);
                  });
                },
                rewrite: (path) => path.replace(new RegExp(proxyPrefix), ""),
              },
            }
          : undefined,
    },
    preview: { proxy: {} },
    test: { environment: "node" },
  };
});
