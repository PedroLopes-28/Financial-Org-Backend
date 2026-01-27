import prismaClient from "../../lib/prisma";
import RemoveTypeRequest from "../../interfaces/type/RemoveTypeRequest";


class RemoveTypeService{

    async execute({type_id}:RemoveTypeRequest){
        if(!type_id){
            throw new Error(" Type id not sent");
            
        }

        //precisamos testar se tem algum gasto desse tipo no banco
        //se tiver, nao podemos excluir
        let spending= await prismaClient.spending.findFirst({
            where:{
                type_id:type_id
            }
        })

        if(spending){
            throw new Error("Can't remove type, there are spendings using its id");
            
        }

        const remove = await prismaClient.type.delete({
            where:{
                id:type_id
            },
            select:{
                name:true
            }
        })

        if(!remove){
            throw new Error("Internal Error when removing type");
            
        }

        return {
            msg:"type removed succesfully"
        }

    }

}

export {RemoveTypeService}