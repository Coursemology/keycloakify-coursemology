import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    keycloakify({
      accountThemeImplementation: "none",
      // See: https://docs.keycloakify.dev/build-options#themename
      themeName: "coursemology-keycloakify",
      environmentVariables: [
        {
          name: "MY_ENV_VARIABLE",
          default: "",
        },
      ],
      // One jar, for Keycloak 26. The 22-to-25 jar differs only by bundling
      // an extension that gives older Keycloak versions page data that 26
      // already provides.
      keycloakVersionTargets: {
        "22-to-25": false,
        "all-other-versions":
          "coursemology-keycloakify-keycloak-theme-8.0.0.jar",
      },
    }),
  ],
  /*
   * Uncomment this if you want to use the default domain provided by GitHub Pages
   * replace "keycloakify-starter" with your repository name.
   * This is only relevent if you are building an Wep App + A Keycloak theme.
   * If you are only building a Keycloak theme, you can ignore this.
   */
  //base: "/keycloakify-starter/"
  build: {
    sourcemap: true,
  },
});
