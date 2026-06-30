export type ProductHealth = { available: boolean; mode: "confirm" | "ticket" | "unavailable" };
export type ProductLaunch = ProductHealth & { url?: string; username?: string };

export async function checkProductHealth(): Promise<ProductHealth> {
  const response = await fetch("/api/product/health");
  if (!response.ok) return { available: false, mode: "unavailable" };
  return response.json() as Promise<ProductHealth>;
}

export async function requestProductLaunch(): Promise<ProductLaunch> {
  const response = await fetch("/api/product/launch", { method: "POST" });
  if (!response.ok) return { available: false, mode: "unavailable" };
  return response.json() as Promise<ProductLaunch>;
}
