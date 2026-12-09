export const ADMIN_WON_TAG = "ADMIN_WON";

export interface PredictionResult {
  result_status?: string | null;
  key_factors?: string[] | null;
}

/** WON badge/top placement only for picks an admin marked by hand — never the automatic result checker. */
export function isAdminWon(p: PredictionResult): boolean {
  return Array.isArray(p.key_factors) && p.key_factors.includes(ADMIN_WON_TAG);
}

/** Keep the original order inside each group while lifting admin-marked wins. */
export function partitionWonPredictions<T extends PredictionResult>(predictions: readonly T[]) {
  const won: T[] = [];
  const others: T[] = [];
  for (const prediction of predictions) (isAdminWon(prediction) ? won : others).push(prediction);
  return { won, others };
}
