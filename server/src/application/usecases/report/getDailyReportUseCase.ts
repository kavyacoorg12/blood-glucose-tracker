import { IReadingRepository } from "../../../domain/repositoryInterface/IReadingRepository";
import { IGetDailyReportUseCase } from "../../interface/report/IGetDailyReportUseCase";
import {
  IDailyReportRequest,
  IDailyReportResponse,
} from "../../interfaceType/reportType";

import { toReadingResponseDto } from "../../mapper/readingMapper";
import { calculateReportSummary } from "../../utils/reportSummaryCalculator";

export class GetDailyReportUseCase implements IGetDailyReportUseCase {
  constructor(private readonly _readingRepository: IReadingRepository) {}

  async execute(request: IDailyReportRequest): Promise<IDailyReportResponse> {
    const { userId, date } = request;

    const readings = await this._readingRepository.findByDate(userId, date);

    return {
      date,
      readings: readings.map(toReadingResponseDto),
      summary: calculateReportSummary(readings),
    };
  }
}
