import { GetCurrentUserUseCase } from "../../application/usecases/currentUserUseCase";
import { LoginUseCase } from "../../application/usecases/loginUsecase";
import { CreateReadingUseCase } from "../../application/usecases/reading/createReadingUseCase";
import { DeleteReadingUseCase } from "../../application/usecases/reading/deleteReadingUseCase";
import { GetAllReadingsUseCase } from "../../application/usecases/reading/getAllReadingUseCase";
import { GetReadingsByDateUseCase } from "../../application/usecases/reading/getReadingByDateUseCase";
import { GetReadingUseCase } from "../../application/usecases/reading/getReadingUseCase";
import { UpdateReadingUseCase } from "../../application/usecases/reading/updateReadingUseCase";
import { SignupUseCase } from "../../application/usecases/signupUsecase";
import { AuthController } from "../../interface/controllers/authController";
import { ReadingController } from "../../interface/controllers/readingController";
import { ReadingRepository } from "../repositories/readingRepository";
import { UserRepository } from "../repositories/userRepository";
import { AuthService } from "../service/authService";
import { JwtTokenService } from "../service/tokenService";

//reposirtories
const userRepository = new UserRepository();
const readingRepository=new ReadingRepository()

//service
const authService = new AuthService();
const tokenService = new JwtTokenService();

//usecase
const signupUseCase = new SignupUseCase( userRepository,authService);
const loginUseCase = new LoginUseCase(userRepository,authService,tokenService);
const getCurrentUserUseCase = new GetCurrentUserUseCase(userRepository);

const createReadingUseCase=new CreateReadingUseCase(readingRepository)
const updateReadingUseCase=new UpdateReadingUseCase(readingRepository)
const deleteReadingUseCase=new DeleteReadingUseCase(readingRepository)
const getReadingUseCase=new GetReadingUseCase(readingRepository)
const getAllReadingUseCase=new GetAllReadingsUseCase(readingRepository)
const getReadingByDateUseCase=new GetReadingsByDateUseCase(readingRepository)
// Controller
export const authController = new AuthController(signupUseCase,loginUseCase,getCurrentUserUseCase);
export const readingController=new ReadingController(createReadingUseCase,updateReadingUseCase,deleteReadingUseCase,getReadingUseCase,getAllReadingUseCase,getReadingByDateUseCase)