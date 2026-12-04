export type SettledPlanRequest<T> =
  | { ok: true; result: T }
  | { ok: false; error: string };

export async function settlePlanRequest<T>(request: () => Promise<T>): Promise<SettledPlanRequest<T>> {
  try {
    return { ok: true, result: await request() };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Creative planning failed.",
    };
  }
}
