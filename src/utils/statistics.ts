export class Statistics {
  static roundToDecimals(value: number, places: number): number {
    const mod = Math.pow(10, places);
    return Math.round(value * mod) / mod;
  }

  static calculateMean(numbers: number[]): number {
    if (numbers.length === 0) return 0.0;
    
    const sum = numbers.reduce((a, b) => a + b, 0);
    return sum / numbers.length;
  }
}