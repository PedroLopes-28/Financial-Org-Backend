import {Request,Response} from "express"
import { RemovePersonService } from "../../services/person/RemovePersonService";



class RemovePersonController{

    async handle(request:Request, response:Response){
        const ppl_id=request.params.ppl_id as string;
        const removePersonService= new RemovePersonService();
        const upPerson= await removePersonService.execute({ppl_id});
        return response.json(upPerson);
    }

}

export {RemovePersonController};