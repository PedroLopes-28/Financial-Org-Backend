import prismaClient from "../../lib/prisma";
import RemovePersonRequest from "../../interfaces/person/RemovePersonRequest";


class RemovePersonService{

    async execute({ppl_id}:RemovePersonRequest){
        if(!ppl_id){
            throw new Error(" Person id not sent");
            
        }

        //precisamos testar se tem alguma pessoa desse tipo no banco
        //se tiver, nao podemos excluir
        let spending= await prismaClient.spending.findFirst({
            where:{
                ppl_id:ppl_id
            }
        })

        if(spending){
            throw new Error("Can't remove person, there are spendings using its id");
            
        }

        const remove = await prismaClient.person.delete({
            where:{
                id:ppl_id
            },
            select:{
                name:true
            }
        })

        if(!remove){
            throw new Error("Internal Error when removing person");
            
        }

        return {
            msg:"person removed succesfully"
        }

    }

}

export {RemovePersonService}