import prismaClient from "../../lib/prisma";
import SpendingRequest from "../../interfaces/spending/SpendingRequest";


class CreateSpendingService{
    async execute ({name,deadline,value, type_id,person_id,user_id}:SpendingRequest){
        if(!name||!deadline||!value||!type_id||!person_id){
            throw new Error("All values must be sent correctly");
        }

        const spending= await prismaClient.spending.create({
            data:{
                user_id:user_id,
                name:name,
                value:parseFloat(value),
                deadline:deadline,
                type_id:type_id,
                ppl_id:person_id
            
            },
            select:{
                name:true,
                value:true,
                deadline:true,
                type_id:true,
                ppl_id:true
            }
        });

        if(!spending){
            throw new Error("Internal Error when creating spending on the API");
        }
       
        

        return spending;
    }
}

export {CreateSpendingService}



