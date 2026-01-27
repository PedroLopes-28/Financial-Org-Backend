import {Request,Response} from "express"
import { CreateTypeService } from "../../services/type/CreateTypeService";



class CreateTypeController{

    async handle(request:Request, response:Response){
        const {name,color, user_id}=request.body;
        const createTypeService= new CreateTypeService();
        const newType= await createTypeService.execute({name,color,user_id});
        return response.json(newType);
    }

}

export {CreateTypeController};