import { IReadingRepository } from "../../../domain/repositoryInterface/IReadingRepository";
import { IGetMonthlyReportUseCase } from "../../interface/report/IGetMonthlyReportUseCase";
import {
  IMonthlyReportRequest,
  IMonthlyReportResponse,
  ReportPeriod,
} from "../../interfaceType/reportType";

import { calculateReportSummary } from "../../utils/reportSummaryCalculator";

export class GetMonthlyReportUseCase implements IGetMonthlyReportUseCase {
  constructor(private readonly _readingRepository: IReadingRepository) {}

  async execute(
    request: IMonthlyReportRequest,
  ): Promise<IMonthlyReportResponse> {
    const { userId, date, period } = request;

    let startDate: Date;
    let endDate: Date;

    if (period === ReportPeriod.MONTH_TO_DATE) {
      startDate = new Date(
        Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1),
      );

      endDate = date;
    } else {
      startDate = new Date(
        Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - 1, 1),
      );

      endDate = new Date(
        Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 0),
      );
    }

    const readings = await this._readingRepository.findByDateRange(
      userId,
      startDate,
      endDate,
    );

    return {
      startDate,
      endDate,
      summary: calculateReportSummary(readings),
    };
  }
}
