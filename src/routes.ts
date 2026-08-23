import {Router, Request, Response} from "express"
import { CreateUserController } from "./controllers/user/CreateUserController";
import { LoginUserController } from "./controllers/user/LoginUserController";
import { isAuthenticated } from "./middleware/isAuthenticated";
import { ChangeUserPassController } from "./controllers/user/ChangeUserPassController";
import { CreateTypeController } from "./controllers/type/CreateTypeController";
import { UpdateTypeController } from "./controllers/type/UpdateTypeController";
import { RemoveTypeController } from "./controllers/type/RemoveTypeController";
import { CreatePersonController } from "./controllers/person/CreatePersonController";
import { UpdatePersonController } from "./controllers/person/UpdatePersonController";
import { RemovePersonController } from "./controllers/person/RemovePersonController";
import { CreateSpendingController } from "./controllers/spending/CreateSpendingService";
import { UpdateSpendingController } from "./controllers/spending/UpdateSpendingController";
import { RemoveSpendingController } from "./controllers/spending/RemoveSpendingController";
import { ReturnSpendingController } from "./controllers/spending/ReturnSpendingController";


const router = Router();
router.get('/test', (request:Request, response:Response)=>{
    return response.json({ok:true})
})


//rotas do usuario
router.post("/user", new CreateUserController().handle)
router.post("/user/login", new LoginUserController().handle)
router.put("/user/:id/password", isAuthenticated, new ChangeUserPassController().handle)

//rotas de tipo
router.post("/type",isAuthenticated, new CreateTypeController().handle)
router.put("/type/:type_id/update", isAuthenticated, new UpdateTypeController().handle)
router.delete("/type/:type_id/remove", isAuthenticated, new RemoveTypeController().handle)

//rotas de pessoas
router.post("/person", isAuthenticated, new CreatePersonController().handle)
router.put("/person/:ppl_id/update", isAuthenticated, new UpdatePersonController().handle)
router.delete("/person/:ppl_id/remove", isAuthenticated, new RemovePersonController().handle)

//rotas de gastos
router.post("/spending", isAuthenticated, new CreateSpendingController().handle)
router.put("/spending/:spending_id/update", new UpdateSpendingController().handle)
router.delete("/spending/:spending_id/remove", new RemoveSpendingController().handle)
router.get("/spending/query", new ReturnSpendingController().handle)


export {router}