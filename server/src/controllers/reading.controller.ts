import { Response } from "express";
import { HttpStatus } from "../enum/http-status.enum";
import { IReadingService } from "../services/interfaces/reading.service.interface";
import {
  ICreateReadingDto,
  IUpdateReadingDto,
} from "../dtos/requests/reading-request.dto";
import { readingMessages } from "../constants/reading.constants";
import { AuthRequest } from "../middleware/authenticate.middleware";

export class ReadingController {
  constructor(private readonly _readingService: IReadingService) {}
  createReading = async (req: AuthRequest, res: Response): Promise<void> => {
    const result = await this._readingService.create({
      userId: req.userId!,
      input: {
        ...req.body,
        date: new Date(`${req.body.date}T00:00:00.000Z`),
      } as ICreateReadingDto,
    });
    res.status(HttpStatus.CREATED).json({
      success: true,
      message: readingMessages.SUCCESS.CREATED,
      data: result.data,
    });
  };
  updateReading = async (req: AuthRequest, res: Response): Promise<void> => {
    const input = { ...req.body } as IUpdateReadingDto;
    if (input.date !== undefined)
      input.date = new Date(`${input.date}T00:00:00.000Z`);
    const result = await this._readingService.update({
      userId: req.userId!,
      readingId: String(req.params.readingId),
      input,
    });
    res.status(HttpStatus.OK).json({
      success: true,
      message: readingMessages.SUCCESS.UPDATED,
      data: result.data,
    });
  };
  deleteReading = async (req: AuthRequest, res: Response): Promise<void> => {
    const result = await this._readingService.delete({
      userId: req.userId!,
      readingId: String(req.params.readingId),
    });
    res.status(HttpStatus.OK).json({ success: true, message: result.message });
  };
  getReading = async (req: AuthRequest, res: Response): Promise<void> => {
    const result = await this._readingService.getById({
      userId: req.userId!,
      readingId: String(req.params.readingId),
    });
    res.status(HttpStatus.OK).json({
      success: true,
      message: readingMessages.SUCCESS.FETCHED,
      data: result.data,
    });
  };
  getAllReadings = async (req: AuthRequest, res: Response): Promise<void> => {
    const result = await this._readingService.getAll({ userId: req.userId! });
    res.status(HttpStatus.OK).json({
      success: true,
      message: readingMessages.SUCCESS.FETCHED_ALL,
      data: result.data,
    });
  };
  getReadingsByDate = async (
    req: AuthRequest,
    res: Response,
  ): Promise<void> => {
    const result = await this._readingService.getByDate({
      userId: req.userId!,
      date: new Date(req.query.date as string),
    });
    res.status(HttpStatus.OK).json({
      success: true,
      message: readingMessages.SUCCESS.FETCHED_ALL,
      data: result.data,
    });
  };
}
