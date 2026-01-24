import {Router, Request, Response} from "express"
import { CreateUserController } from "./controllers/user/CreateUserController";
import { LoginUserController } from "./controllers/user/LoginUserController";
import { isAuthenticated } from "./middleware/isAuthenticated";
import { ChangeUserPassController } from "./controllers/user/ChangeUserPassController";


const router = Router();
router.get('/test', (request:Request, response:Response)=>{
    return response.json({ok:true})
})


//rotas do usuario
router.post("/user", new CreateUserController().handle)
router.post("/user/login", new LoginUserController().handle)
router.put("/user/:id/changePass", isAuthenticated, new ChangeUserPassController().handle)


export {router}