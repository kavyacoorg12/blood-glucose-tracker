import { GetCurrentUserUseCase } from "../../application/usecases/currentUserUseCase";
import { LoginUseCase } from "../../application/usecases/loginUsecase";
import { SignupUseCase } from "../../application/usecases/signupUsecase";
import { AuthController } from "../../interface/controllers/authController";
import { UserRepository } from "../repositories/userRepositories";
import { AuthService } from "../service/authService";
import { JwtTokenService } from "../service/tokenService";

//reposirtories
const userRepository = new UserRepository();

//service
const authService = new AuthService();
const tokenService = new JwtTokenService();

//usecase
const signupUseCase = new SignupUseCase( userRepository,authService);
const loginUseCase = new LoginUseCase(userRepository,authService,tokenService);
const getCurrentUserUseCase = new GetCurrentUserUseCase(userRepository);
// Controller
export const authController = new AuthController(signupUseCase,loginUseCase,getCurrentUserUseCase);