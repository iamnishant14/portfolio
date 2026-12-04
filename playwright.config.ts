import { defineConfig, devices } from '@playwright/test'

/**
 * Smoke test of the built site (step 8 of the rebuild plan). Serves the
 * static export in out/, so run `npm run build` first. Three widths, both
 * themes and reduced motion; see e2e/smoke.spec.ts.
 */
const port = 4320
const widths = { phone: 390, tablet: 768, desktop: 1280 }

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: `http://localhost:${port}` },
  webServer: {
    command: `python3 -m http.server ${port} --directory out`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    ...Object.entries(widths).flatMap(([name, width]) =>
      (['dark', 'light'] as const).map((colorScheme) => ({
        name: `${name}-${colorScheme}`,
        testIgnore: /live\.spec\.ts/,
        use: { ...devices['Desktop Chrome'], viewport: { width, height: 844 }, colorScheme },
      })),
    ),
    {
      // The live room needs WebGL; SwiftShader gives headless Chrome a software GPU.
      name: 'live',
      testMatch: /live\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 800 },
        launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
      },
    },
  ],
})
