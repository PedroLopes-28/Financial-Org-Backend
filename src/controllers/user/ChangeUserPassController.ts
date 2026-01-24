import {Request,Response} from "express"
import { ChangeUserPassService } from "../../services/user/auth/ChangeUserPassService"

class ChangeUserPassController {
    async handle(request:Request, response:Response){

        const id=request.params.id as string;
        //aqui é melhor usar param, pois estamaos buscando esse objeto especifico
        // query é para buscas e filtros avançados dentro de um objeto especifico


        const {newPass,currentPass}=request.body;
        const changeUserPassService= new ChangeUserPassService();
        const msg= await changeUserPassService.execute({currentPass, newPass, id});

        return response.json(msg);
    }
}

export {ChangeUserPassController}