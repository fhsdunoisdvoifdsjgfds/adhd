export type Answers = Record<number, number>;

export function calculateScore(answers: Answers) {
  // Part A — Primary Screener (Q1–Q4, Q9, Q10 = indices 0,1,2,3,8,9)
  const partAIndices = [0, 1, 2, 3, 8, 9];
  let partAPositiveCount = 0;

  if ((answers[0] ?? 0) >= 2) partAPositiveCount++;
  if ((answers[1] ?? 0) >= 2) partAPositiveCount++;
  if ((answers[2] ?? 0) >= 2) partAPositiveCount++;
  if ((answers[3] ?? 0) >= 2) partAPositiveCount++;
  if ((answers[8] ?? 0) >= 3) partAPositiveCount++;
  if ((answers[9] ?? 0) >= 3) partAPositiveCount++;

  const partAScreen = partAPositiveCount >= 4 ? "positive" : "negative";

  // Part B — Extended Symptoms (Q5–Q8, Q11–Q14 = indices 4,5,6,7,10,11,12,13)
  const partBIndices = [4, 5, 6, 7, 10, 11, 12, 13];
  let partBSum = 0;
  for (const idx of partBIndices) {
    partBSum += answers[idx] ?? 0;
  }

  // Part C — Life Impact (Q15–Q20 = indices 14,15,16,17,18,19)
  const partCIndices = [14, 15, 16, 17, 18, 19];
  let partCSum = 0;
  for (const idx of partCIndices) {
    partCSum += answers[idx] ?? 0;
  }
  const partCAverage = partCSum / 6;

  // Composite Score
  const raw = (partAPositiveCount * 4) + partBSum + (partCAverage * 10);
  const composite = Math.min(100, Math.round((raw / 96) * 100));

  let riskLevel = "Low";
  if (composite >= 26 && composite <= 45) riskLevel = "Mild";
  else if (composite >= 46 && composite <= 65) riskLevel = "Moderate";
  else if (composite >= 66 && composite <= 85) riskLevel = "High";
  else if (composite >= 86) riskLevel = "Very High";

  return {
    partAPositiveCount,
    partAScreen,
    partBSum,
    partCAverage,
    composite,
    riskLevel,
  };
}
