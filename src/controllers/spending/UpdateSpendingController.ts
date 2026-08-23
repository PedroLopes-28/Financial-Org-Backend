import { Request, Response } from "express";
import { UpdateSpendingService } from "../../services/spending/UpdateSpendingService";

class UpdateSpendingController {

    async handle(request: Request, response: Response) {

        const user_id = request.user_id;//pega o id do usuario direto do token, depois da verificação do middleware

        const spending_id = request.params.spending_id as string;

        const {
            name,
            value,
            deadline,
            type_id,
            ppl_id
        } = request.body;

        const updateSpendingService = new UpdateSpendingService();

        const upSpending = await updateSpendingService.execute({
            user_id,
            spending_id,
            name,
            value,
            deadline,
            type_id,
            ppl_id
        });

        return response.json(upSpending);
    }
}

export { UpdateSpendingController };