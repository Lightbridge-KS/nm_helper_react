import { Statistics } from './statistics';

export class SpineHeightCalculator {
  static spineHtLoss(params: { normalCm: number[]; collapsedCm: number[] }): string {
    const { normalCm, collapsedCm } = params;

    // Normal or Collapsed Height Display Text
    const normalDisp = this.toNumberOrMean(normalCm);
    const collapsedDisp = this.toNumberOrMean(collapsedCm);

    // Calculate Mean of Normal or Collapsed Height
    const normalCmMean = Statistics.calculateMean(normalCm);
    const collapsedCmMean = Statistics.calculateMean(collapsedCm);

    // Height Loss Fraction and Diagnosis
    const lossFrac = ((normalCmMean - collapsedCmMean) * 100) / normalCmMean;
    const diagnosis = this.spineHtLossDx(lossFrac);

    return `Height loss: ${Statistics.roundToDecimals(lossFrac, 1)} % (${diagnosis})
- Normal Ht (cm): ${normalDisp}
- Collapsed Ht (cm): ${collapsedDisp}`;
  }

  private static spineHtLossDx(lossFrac: number): string {
    if (lossFrac < 0) {
      throw new Error('Loss fraction cannot be negative');
    }

    if (lossFrac < 0.2) {
      return 'less than mild';
    } else if (lossFrac < 0.25) {
      return 'mild';
    } else if (lossFrac === 0.25) {
      return 'mild to moderate';
    } else if (lossFrac < 0.4) {
      return 'moderate';
    } else if (lossFrac === 0.4) {
      return 'moderate to severe';
    } else {
      return 'severe';
    }
  }

  private static toNumberOrMean(x: number[]): string {
    if (x.length > 1) {
      const xBar = Statistics.calculateMean(x);
      const vals = x.join(', ');
      return `${vals} (mean = ${Statistics.roundToDecimals(xBar, 1)})`;
    } else {
      return x[0].toString();
    }
  }
}