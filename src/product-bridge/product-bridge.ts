export type ProductHealth = { available: boolean; mode: "confirm" | "ticket" | "unavailable" };
export type ProductLaunch = ProductHealth & { url?: string; username?: string };

export async function checkProductHealth(): Promise<ProductHealth> {
  try {
    const response = await fetch("/api/product/health");
    if (!response.ok) return { available: false, mode: "unavailable" };
    return await response.json() as ProductHealth;
  } catch {
    return { available: false, mode: "unavailable" };
  }
}

export async function requestProductLaunch(): Promise<ProductLaunch> {
  try {
    const response = await fetch("/api/product/launch", { method: "POST" });
    if (!response.ok) return { available: false, mode: "unavailable" };
    return await response.json() as ProductLaunch;
  } catch {
    return { available: false, mode: "unavailable" };
  }
}
