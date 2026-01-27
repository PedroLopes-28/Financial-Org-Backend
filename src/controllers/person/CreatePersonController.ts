import {Request,Response} from "express"
import { CreatePersonService } from "../../services/person/CreatePersonService";



class CreatePersonController{

    async handle(request:Request, response:Response){
        const {name,color, user_id}=request.body;
        const createPersonService= new CreatePersonService();
        const newPerson= await createPersonService.execute({name,color,user_id});
        return response.json(newPerson);
    }

}

export {CreatePersonController};