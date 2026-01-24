import {Request,Response} from "express"
import { LoginUserService } from "../../services/user/auth/LoginUserService"

class LoginUserController{
    async handle (request:Request, response:Response){
        const {email,password}=request.body;
        const loginUserService= new LoginUserService()
        const resp= await loginUserService.execute({email,password});

        return response.json(resp);
    }
}

export {LoginUserController}