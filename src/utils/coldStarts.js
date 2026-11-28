const urls = [`${import.meta.env.VITE_BACKEND_URL}/api/wake-up`];

let warmUpPromise;

export const warmUpBackend = () => {
  if (!warmUpPromise) {
    warmUpPromise = (async () => {
      for (const url of urls) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 12000);

        try {
          const response = await fetch(url, {
            signal: controller.signal,
          });

          if (!response.ok) {
            console.warn(`Backend warm-up returned ${response.status}`);
          }
        } catch (error) {
          console.warn("Backend warm-up failed:", error.message);
        } finally {
          clearTimeout(timeout);
        }
      }
    })();
  }

  return warmUpPromise;
};
