import {Request, Response, NextFunction} from "express"
import { Payload } from "../services/user/auth/Payload"
import {verify} from "jsonwebtoken"

export function isAuthenticated(request:Request, response:Response, next:NextFunction){

    const authToken = request.headers.authorization;//atenção a header e headers

    if (!authToken){
        return response.status(401).end;
    }

    const [, token]= authToken.split(" ") // coloca em token o authToken já formatado

    try{
        //verifica o token pelo verify, descriptografando a senha com o codigo no JWT_SECRET
        const {sub} = verify(token,process.env.JWT_SECRET) as Payload;
        request.user_id=sub
        return next()
    }catch (error){
        return response.status(401).end()
    }

}




