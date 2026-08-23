import {Request,Response} from "express"
import { RemoveSpendingService } from "../../services/spending/RemoveSpendingService";



class RemoveSpendingController{

    async handle(request:Request, response:Response){
        const spending_id=request.params.spending_id as string;
        const user_id=request.params.user_id as string;
        const removeSpendingService= new RemoveSpendingService();
        const upSpending= await removeSpendingService.execute({spending_id,user_id});
        return response.json(upSpending);
    }

}

export {RemoveSpendingController};