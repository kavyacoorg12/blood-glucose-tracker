import { Response } from "express";
import { IGetDailyReportUseCase } from "../../application/interface/report/IGetDailyReportUseCase";
import { IGetMonthlyReportUseCase } from "../../application/interface/report/IGetMonthlyReportUseCase";
import { AuthRequest } from "../middleware/authenticateMiddleware";
import { ReportPeriod } from "../../application/interfaceType/reportType";
import { readingMessages } from "../../shared/constant/readingMessage";


export class ReportController {
  constructor(
    private readonly _getDailyReportUseCase: IGetDailyReportUseCase,
    private readonly _getMonthlyReportUseCase: IGetMonthlyReportUseCase,
  ) {}

  getDailyReport = async (req: AuthRequest, res: Response) => {
    const result = await this._getDailyReportUseCase.execute({
      userId: req.userId!,
      date: new Date(`${req.query.date}T00:00:00.000Z`),
    });

    return res.status(200).json({
      success: true,
      message:readingMessages.SUCCESS.DAILY_REPORT_FETCHED,
      data: result,
    });
  };

  getMonthToDateReport = async (req: AuthRequest, res: Response) => {
    const result = await this._getMonthlyReportUseCase.execute({
      userId: req.userId!,
      date: new Date(`${req.query.date}T00:00:00.000Z`),
      period: ReportPeriod.MONTH_TO_DATE,
    });

    return res.status(200).json({
      success: true,
      message: readingMessages.SUCCESS.MONTHLY_REPORT_FETCHED,
      data: result,
    });
  };

  getPreviousMonthReport = async (req: AuthRequest, res: Response) => {
    const result = await this._getMonthlyReportUseCase.execute({
      userId: req.userId!,
      date: new Date(`${req.query.date}T00:00:00.000Z`),
      period: ReportPeriod.PREVIOUS_MONTH,
    });

    return res.status(200).json({
      success: true,
      message: readingMessages.SUCCESS.MONTHLY_REPORT_FETCHED,
      data: result,
    });
  };
}
