import prismaClient from "../../lib/prisma";
import PersonRequest from "../../interfaces/person/PersonRequest";


class CreatePersonService{
    async execute ({name,color,user_id}:PersonRequest){
        if(!name||!color||!user_id){
            throw new Error("Name, Color or User_id not sent correctly");
        }

        const person= await prismaClient.person.create({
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

        if(!person){
            throw new Error("Internal Error when creating person on the API");
        }

        return person;
    }
}

export {CreatePersonService}



