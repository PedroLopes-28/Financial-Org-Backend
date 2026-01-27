import {Request,Response} from "express"
import { UpdateTypeService } from "../../services/type/UpdateTypeService";



class UpdateTypeController{

    async handle(request:Request, response:Response){
        const type_id=request.params.type_id as string;
        const {name,color}=request.body;
        const updateTypeService= new UpdateTypeService();
        const upType= await updateTypeService.execute({name,color,type_id});
        return response.json(upType);
    }

}

export {UpdateTypeController};