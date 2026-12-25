import { Response } from "express";
import { HttpStatus } from "../../shared/enum/httpStatus";
import { ICreateReadingUseCase } from "../../application/interface/reading/ICreateReadingUseCase";
import { IUpdateReadingUseCase } from "../../application/interface/reading/IUpdateReadingUseCase";
import { IDeleteReadingUseCase } from "../../application/interface/reading/IDeleteReadingUseCase";
import { IGetReadingUseCase } from "../../application/interface/reading/IGetReadingUseCase";
import { IGetAllReadingsUseCase } from "../../application/interface/reading/IGetAllReadingsUseCase";

import {
  ICreateReadingDto,
  IUpdateReadingDto,
} from "../../application/dtos/readingDto";

import { readingMessages } from "../../shared/constant/readingMessage";
import { AuthRequest } from "../middleware/authenticateMiddleware";
import { IGetReadingsByDateUseCase } from "../../application/interface/reading/IGetReadingsByDateUseCase";

export class ReadingController {
  constructor(
    private readonly _createReadingUseCase: ICreateReadingUseCase,
    private readonly _updateReadingUseCase: IUpdateReadingUseCase,
    private readonly _deleteReadingUseCase: IDeleteReadingUseCase,
    private readonly _getReadingUseCase: IGetReadingUseCase,
    private readonly _getAllReadingsUseCase: IGetAllReadingsUseCase,
    private readonly _getReadingsByDateUseCase: IGetReadingsByDateUseCase,
  ) {}

  createReading = async (req: AuthRequest, res: Response): Promise<void> => {
    const result = await this._createReadingUseCase.execute({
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
    if (input.date !== undefined) {
      input.date = new Date(`${input.date}T00:00:00.000Z`);
    }

    const result = await this._updateReadingUseCase.execute({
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
    const result = await this._deleteReadingUseCase.execute({
      userId: req.userId!,
      readingId: String(req.params.readingId),
    });

    res.status(HttpStatus.OK).json({
      success: true,
      message: result.message,
    });
  };

  getReading = async (req: AuthRequest, res: Response): Promise<void> => {
    const result = await this._getReadingUseCase.execute({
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
    const result = await this._getAllReadingsUseCase.execute({
      userId: req.userId!,
    });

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
    const date = new Date(req.query.date as string);

    const result = await this._getReadingsByDateUseCase.execute({
      userId: req.userId!,
      date,
    });

    res.status(HttpStatus.OK).json({
      success: true,
      message: readingMessages.SUCCESS.FETCHED_ALL,
      data: result.data,
    });
  };
}
