const urls = [`${import.meta.env.VITE_BACKEND_URL}/api/wake-up`];

export const warmUpBackend = async () => {
  for (const url of urls) {
    try {
      const res = await fetch(url);
      // console.log(`Pinged: ${url} - ${res.status}`);
    } catch (err) {
      // console.log(`Failed to reach ${url}:`);
    }
  }
  console.log("Warm-up completed!");
};
