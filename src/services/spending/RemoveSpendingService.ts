import prismaClient from "../../lib/prisma";
import RemoveSpendingRequest from "../../interfaces/spending/RemoveSpendingRequest";


class RemoveSpendingService{

    async execute({user_id,spending_id}:RemoveSpendingRequest){
        if(!user_id || ! spending_id){
            throw new Error(" Spending id  or user id not sent");
            
        }

        //precisamos testar se tem algum gasto desse tipo no banco
        //se tiver, nao podemos excluir
        let spending= await prismaClient.spending.findFirst({
            where:{
                id:spending_id,
                user_id:user_id,
            }
        })

        const remove = await prismaClient.spending.delete({
            where:{
                id:spending_id
            },
            select:{
                name:true
            }
        })

        if(!remove){
            throw new Error("Internal Error when removing spending");
            
        }

        return {
            msg:"spending removed succesfully"
        }

    }

}

export {RemoveSpendingService}