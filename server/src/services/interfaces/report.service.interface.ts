import {
  IDailyReportRequest,
  IMonthlyReportRequest,
} from "../../dtos/requests/report-request.dto";
import {
  IDailyReportResponse,
  IMonthlyReportResponse,
} from "../../dtos/responses/report-response.dto";

export interface IReportService {
  getDaily(request: IDailyReportRequest): Promise<IDailyReportResponse>;
  getMonthly(request: IMonthlyReportRequest): Promise<IMonthlyReportResponse>;
}
