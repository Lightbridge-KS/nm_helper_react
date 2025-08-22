import { Statistics } from './statistics';

export class ChangeCalculator {
  static change(params: { current: number; previous: number }): string {
    const { current, previous } = params;
    
    const ch = current - previous;
    const percentChange = (ch / previous) * 100;
    
    return `Change: ${Statistics.roundToDecimals(percentChange, 1)} %
Delta: ${Statistics.roundToDecimals(ch, 3)}`;
  }
}