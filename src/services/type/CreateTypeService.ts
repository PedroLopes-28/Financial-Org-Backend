import prismaClient from "../../lib/prisma";
import TypeRequest from "../../interfaces/type/TypeRequest";


class CreateTypeService{
    async execute ({name,color,user_id}:TypeRequest){
        if(!name||!color||!user_id){
            throw new Error("Name, Color or User_id not sent correctly");
        }

        const type= await prismaClient.type.create({
            data:{
                user_id:user_id,
                name:name,
                color:color
            },
            select:{
                name:true,
                color:true,
                id:true
            }
        });

        if(!type){
            throw new Error("Internal Error when creating type on the API");
        }

        return type;
    }
}

export {CreateTypeService}



