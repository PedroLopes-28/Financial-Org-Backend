import {Request,Response} from "express"
import { UpdatePersonService } from "../../services/person/UpdatePersonService";



class UpdatePersonController{

    async handle(request:Request, response:Response){
        const ppl_id=request.params.ppl_id as string;
        const {name,color}=request.body;
        const updatePersonService= new UpdatePersonService();
        const upPerson= await updatePersonService.execute({name,color,ppl_id});
        return response.json(upPerson);
    }

}

export {UpdatePersonController};