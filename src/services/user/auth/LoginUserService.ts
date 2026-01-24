import prismaClient from "../../../lib/prisma";
import { LoginUserRequest } from "../../../interfaces/user/LoginUserRequest";
import {compare} from "bcryptjs"
import {sign} from "jsonwebtoken"

class LoginUserService {
    async execute ({email, password}:LoginUserRequest) {
        if(!email || !password){
            throw new Error("Password and Email required for login");
        }

        const emailLow= email?.trim().toLowerCase();

        const login= await prismaClient.user.findFirst({
            where:{
                email:emailLow
            }
        })

        if(!login){

            throw new Error("Email or Passoword is wrong");

        }

        const passwordMatch = await compare(password, login.password);

        if(!passwordMatch){
            throw new Error("Email or Passoword is wrong")
        }

        const token = sign({
            name:login.name,
            email:login.email
        },
        process.env.JWT_SECRET as string,
        {
            subject:login.id,
            expiresIn: "30d"
            
        }
    
    );
    

    return {
        id:login.id,
        name:login.name,
        token:token
    }
        

        
    }
}

export {LoginUserService}