export interface IDailyReportRequest {
  userId: string;
  date: Date;
}

export interface IMonthlyReportRequest {
  userId: string;
  date: Date;
  period: ReportPeriod;
}

export enum ReportPeriod {
  MONTH_TO_DATE = "MONTH_TO_DATE",
  PREVIOUS_MONTH = "PREVIOUS_MONTH",
}
