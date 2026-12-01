export const getJson = async (
  path: string,
  signal?: AbortSignal,
): Promise<unknown> => {
  const response = await fetch(`/api/otl/vigerende-versie/${path}`, {
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(`ProRail OTL request failed (HTTP ${response.status}).`);
  }

  return response.json();
};
