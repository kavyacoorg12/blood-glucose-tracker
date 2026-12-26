import { Response } from "express";
import { AuthRequest } from "../middleware/authenticate.middleware";
import { ReportPeriod } from "../dtos/requests/report-request.dto";
import { readingMessages } from "../constants/reading.constants";
import { IReportService } from "../services/interfaces/report.service.interface";

export class ReportController {
  constructor(private readonly _reportService: IReportService) {}
  getDailyReport = async (req: AuthRequest, res: Response): Promise<void> => {
    const result = await this._reportService.getDaily({
      userId: req.userId!,
      date: new Date(`${req.query.date}T00:00:00.000Z`),
    });
    res
      .status(200)
      .json({
        success: true,
        message: readingMessages.SUCCESS.DAILY_REPORT_FETCHED,
        data: result,
      });
  };
  getMonthToDateReport = async (
    req: AuthRequest,
    res: Response,
  ): Promise<void> => {
    const result = await this._reportService.getMonthly({
      userId: req.userId!,
      date: new Date(`${req.query.date}T00:00:00.000Z`),
      period: ReportPeriod.MONTH_TO_DATE,
    });
    res
      .status(200)
      .json({
        success: true,
        message: readingMessages.SUCCESS.MONTHLY_REPORT_FETCHED,
        data: result,
      });
  };
  getPreviousMonthReport = async (
    req: AuthRequest,
    res: Response,
  ): Promise<void> => {
    const result = await this._reportService.getMonthly({
      userId: req.userId!,
      date: new Date(`${req.query.date}T00:00:00.000Z`),
      period: ReportPeriod.PREVIOUS_MONTH,
    });
    res
      .status(200)
      .json({
        success: true,
        message: readingMessages.SUCCESS.MONTHLY_REPORT_FETCHED,
        data: result,
      });
  };
}
