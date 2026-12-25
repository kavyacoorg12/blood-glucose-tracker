import {
  IDailyReportRequest,
  IDailyReportResponse,
} from "../../interfaceType/reportType";

export interface IGetDailyReportUseCase {
  execute(request: IDailyReportRequest): Promise<IDailyReportResponse>;
}
