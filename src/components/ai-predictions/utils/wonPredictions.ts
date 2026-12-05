export interface PredictionResult {
  result_status: string | null;
}

/** Keep the original order inside each group while lifting admin-marked wins. */
export function partitionWonPredictions<T extends PredictionResult>(predictions: readonly T[]) {
  const won: T[] = [];
  const others: T[] = [];

  for (const prediction of predictions) {
    (prediction.result_status === "won" ? won : others).push(prediction);
  }

  return { won, others };
}
