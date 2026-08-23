import {Request,Response} from "express"
import { CreateSpendingService } from "../../services/spending/CreateSpendingService";



class CreateSpendingController{

    async handle(request:Request, response:Response){
        const {name,value,deadline,type_id,person_id, user_id}=request.body;
        const createSpendingService= new CreateSpendingService();
        const newSpending= await createSpendingService.execute({
            name, 
            value, 
            deadline, 
            type_id,
            person_id,
            user_id});
        return response.json(newSpending);
    }

}

export {CreateSpendingController};




