import {Request,Response} from "express"
import { RemoveTypeService } from "../../services/type/RemoveTypeService";



class RemoveTypeController{

    async handle(request:Request, response:Response){
        const type_id=request.params.type_id as string;
        const removeTypeService= new RemoveTypeService();
        const upType= await removeTypeService.execute({type_id});
        return response.json(upType);
    }

}

export {RemoveTypeController};