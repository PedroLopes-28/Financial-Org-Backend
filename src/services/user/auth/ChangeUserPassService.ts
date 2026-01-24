import prismaClient from "../../../lib/prisma";
import { ChangeUserPassRequest } from "../../../interfaces/user/ChangeUserPassRequest";
import {compare, hash} from "bcryptjs"

class ChangeUserPassService{
    async execute ({currentPass, newPass, id} : ChangeUserPassRequest){


        if(!id){
            throw new Error("Id not sent");
        }

        const user= await prismaClient.user.findFirst({
            where:{
                id:id
            }
        });

        if(!user){
            throw new Error("User not found")
        }

        const passwordMatch= await compare( currentPass, user.password);
        if(!passwordMatch){
            throw new Error("Wrong Password");
        }

        const criptPassword = await hash(newPass, 8);

        const npass=await prismaClient.user.update({
            where:{
                id:id
            },
            data:{
                password:criptPassword,
            },
            select:{
                id:true
            }

        })

        if(!npass){
            throw new Error("Erro interno no servidor")
        }


        return {
            msg:"Senha alterada com sucesso"
        }



        

    }
}

export {ChangeUserPassService}