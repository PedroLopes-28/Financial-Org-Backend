import prismaClient from "../../lib/prisma";
import UpdateSpendingRequest from "../../interfaces/spending/UpdateSpendingRequest";


class UpdateSpendingService{
    async execute ({user_id,spending_id, name,value,deadline,type_id,ppl_id}:UpdateSpendingRequest){
        if(!user_id || !spending_id || !name || !value || !deadline || !type_id ||!ppl_id){
            throw new Error("Request missing values");
        }

        const spending= await prismaClient.spending.update({
            where:{
                user_id:user_id,
                id:spending_id
            },
            data:{
                value:Number(value),
                deadline:deadline,
                name:name,
                type_id:type_id,
                ppl_id:ppl_id
            },
            select:{
                id:true,
                name:true,
                deadline:true,
                value:true,
                type_id:true,
                ppl_id:true
            }
            
        });

        if(!spending){
            throw new Error("Internal Error when uploading spending on the API");
        }

        return spending;
    }
}


export {UpdateSpendingService}



