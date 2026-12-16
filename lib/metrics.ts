export type RiceInputs = {
  reach: number;
  impact: number;
  confidence: number;
  effort: number;
};

export type PrioritizationOption = RiceInputs & {
  id: string;
  name: string;
  moscow: "Must" | "Should" | "Could" | "Won't";
};

export function calculateRice({ reach, impact, confidence, effort }: RiceInputs): number | null {
  if (
    ![reach, impact, confidence, effort].every(Number.isFinite)
    || reach < 0
    || impact < 0
    || confidence < 0
    || confidence > 100
    || effort <= 0
  ) {
    return null;
  }

  return (reach * impact * (confidence / 100)) / effort;
}

export function rankByRice(options: PrioritizationOption[]) {
  return options
    .map((option) => ({ ...option, score: calculateRice(option) }))
    .sort((a, b) => {
      const scoreA = a.score ?? Number.NEGATIVE_INFINITY;
      const scoreB = b.score ?? Number.NEGATIVE_INFINITY;
      if (scoreA === scoreB) return 0;
      return scoreA > scoreB ? -1 : 1;
    });
}

export function estimateMonthlyCost(input: {
  users: number;
  queriesPerUser: number;
  inputTokens: number;
  outputTokens: number;
  inputPricePerMillion: number;
  outputPricePerMillion: number;
}): number | null {
  const values = Object.values(input);
  if (!values.every(Number.isFinite) || values.some((value) => value < 0)) return null;

  const requests = input.users * input.queriesPerUser;
  const inputCost = (requests * input.inputTokens * input.inputPricePerMillion) / 1_000_000;
  const outputCost = (requests * input.outputTokens * input.outputPricePerMillion) / 1_000_000;
  return inputCost + outputCost;
}

export function calculateBinaryMetrics(input: {
  truePositive: number;
  falsePositive: number;
  falseNegative: number;
  trueNegative: number;
}) {
  const values = Object.values(input);
  if (!values.every(Number.isFinite) || values.some((value) => value < 0)) return null;

  const { truePositive: tp, falsePositive: fp, falseNegative: fn, trueNegative: tn } = input;
  const total = tp + fp + fn + tn;
  if (total === 0) return null;
  const precision = tp + fp === 0 ? 0 : tp / (tp + fp);
  const recall = tp + fn === 0 ? 0 : tp / (tp + fn);
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);

  return {
    accuracy: (tp + tn) / total,
    precision,
    recall,
    f1,
  };
}
