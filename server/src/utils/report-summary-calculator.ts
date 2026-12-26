import { GlucoseReading } from "../models/entities/reading.entity";
import { IReportSummary } from "../dtos/responses/report-response.dto";

export const calculateReportSummary = (
  readings: GlucoseReading[],
): IReportSummary => {
  if (readings.length === 0) {
    return {
      highest: null,
      lowest: null,
      average: null,
      totalReadings: 0,
    };
  }

  const values = readings.map((reading) => reading.value);

  const highest = Math.max(...values);
  const lowest = Math.min(...values);

  const average =
    Math.round(
      (values.reduce((total, value) => total + value, 0) / values.length) * 10,
    ) / 10;

  return {
    highest,
    lowest,
    average,
    totalReadings: readings.length,
  };
};
