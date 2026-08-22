import { Request,Response } from "express";
import { ReturnSpendingService } from "../../services/spending/ReturnSpendingService";

class ReturnSpendingController{
    async handle(request:Request, response:Response){

        const user_id=request.user_id;
        const {person_id, value,type_id,start_date, final_date}=request.body;
        const {limit = 20,
                page = 1} = request.body.pagination ?? {};//fazendo assim, se não vier nada do front, temos um valor padrão

        const returnSpendingService= new ReturnSpendingService;
        const spendingsPage= await returnSpendingService.execute({
            user_id,
            limit,
            page,
            person_id,
            value,type_id,
            start_date,
            final_date
        })
        return response.json(spendingsPage);


    }
}

export {ReturnSpendingController}