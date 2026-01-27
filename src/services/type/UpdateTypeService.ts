import prismaClient from "../../lib/prisma";
import UpdateTypeRequest from "../../interfaces/type/UpdateTypeRequest";


class UpdateTypeService{
    async execute ({name,color,type_id}:UpdateTypeRequest){
        if(!name||!color||!type_id){
            throw new Error("Name, Color or id not sent correctly");
        }

        const type= await prismaClient.type.update({
            where:{
                id:type_id,
            },
            data:{
                name:name,
                color:color
            },
            select:{
                name:true,
                color:true
            }
            
        });

        if(!type){
            throw new Error("Internal Error when uploading type on the API");
        }

        return type;
    }
}


export {UpdateTypeService}



