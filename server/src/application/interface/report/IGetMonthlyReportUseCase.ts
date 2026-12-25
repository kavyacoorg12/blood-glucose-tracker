import {
  IMonthlyReportRequest,
  IMonthlyReportResponse,
} from "../../interfaceType/reportType";

export interface IGetMonthlyReportUseCase {
  execute(request: IMonthlyReportRequest): Promise<IMonthlyReportResponse>;
}
