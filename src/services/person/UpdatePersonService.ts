import prismaClient from "../../lib/prisma";
import UpdatePersonRequest from "../../interfaces/person/UpdatePersonRequest";


class UpdatePersonService{
    async execute ({name,color,ppl_id}:UpdatePersonRequest){
        if(!name||!color||!ppl_id){
            throw new Error("Name, Color or id not sent correctly");
        }

        const person= await prismaClient.person.update({
            where:{
                id:ppl_id,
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

        if(!person){
            throw new Error("Internal Error when uploading person on the API");
        }

        return person;
    }
}


export {UpdatePersonService}



