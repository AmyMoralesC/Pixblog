import { expect, test } from "@playwright/test";

// Same conditions Lighthouse uses for mobile: slow 4G and a CPU four times slower.
for (const path of ["/", "/posts", "/populares", "/posts/corona-de-ceniza"]) {
  test(`LCP stays under 2.5 s on a phone: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 823 });
    const client = await page.context().newCDPSession(page);
    await client.send("Network.enable");
    await client.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 150,
      downloadThroughput: (1.6 * 1024 * 1024) / 8,
      uploadThroughput: (750 * 1024) / 8,
    });
    await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });

    await page.goto(path, { waitUntil: "networkidle" });
    const { time, element } = await page.evaluate(
      () =>
        new Promise<{ time: number; element: string }>((resolve) => {
          new PerformanceObserver((list) => {
            const last = list.getEntries().at(-1) as PerformanceEntry & { element?: Element };
            resolve({ time: last.startTime, element: last.element?.outerHTML.slice(0, 90) ?? "" });
          }).observe({ type: "largest-contentful-paint", buffered: true });
        }),
    );

    console.log(`${path}: ${Math.round(time)} ms  ${element}`);
    expect(time).toBeLessThan(2500);
  });
}
