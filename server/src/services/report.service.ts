import { IReadingRepository } from "../repositories/interfaces/reading.repository.interface";
import { IReportService } from "./interfaces/report.service.interface";
import {
  IDailyReportRequest,
  IMonthlyReportRequest,
  ReportPeriod,
} from "../dtos/requests/report-request.dto";
import {
  IDailyReportResponse,
  IMonthlyReportResponse,
} from "../dtos/responses/report-response.dto";
import { toReadingResponseDto } from "../mappers/reading.mapper";
import { calculateReportSummary } from "../utils/report-summary-calculator";

export class ReportService implements IReportService {
  constructor(private readonly _readingRepository: IReadingRepository) {}

  async getDaily(request: IDailyReportRequest): Promise<IDailyReportResponse> {
    const readings = await this._readingRepository.findByDate(
      request.userId,
      request.date,
    );
    return {
      date: request.date,
      readings: readings.map(toReadingResponseDto),
      summary: calculateReportSummary(readings),
    };
  }

  async getMonthly(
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
    return { startDate, endDate, summary: calculateReportSummary(readings) };
  }
}
