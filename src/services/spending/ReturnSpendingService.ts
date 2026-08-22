import prismaClient from "../../lib/prisma";
import ReturnSpendingRequest from "../../interfaces/spending/ReturnSpendingRequest";
import { Prisma } from "@prisma/client";


class ReturnSpendingService{

    async execute({user_id,limit,page,person_id, value,type_id,start_date,final_date }:ReturnSpendingRequest){
        if(!user_id||!limit||!page){

            throw new Error(" User id not sent");
        }
            //conta para saber quanto pular na query
            const skip = (page - 1) * limit;

            //Aqui estou montando dinamicamente o where para lidar com filtros possiveis
            const where:Prisma.SpendingWhereInput={
                user_id:user_id
            }

            if(person_id!==undefined){
                where.ppl_id=person_id;
            }

            if(value!==undefined){
                where.value=Number(value);
            };
            
            if (type_id!==undefined){
                where.type_id=type_id;
            };
            if (start_date!==undefined && final_date!=undefined){
             const deadline = {
                gte: start_date,
                lte: final_date
            };
                where.deadline=deadline;
            };


            const total = await prismaClient.spending.count({
                where:where
            });

            const totalPag=Math.ceil(total/limit);



        let spendings= await prismaClient.spending.findMany({
            where:where,
            orderBy:{
                created_at:"desc"
            },
            skip:skip,
            take:limit
        })

        return {
            spendings,

            pagination:{
                page,
                limit,
                total,
                totalPag,
                hasNextPage: page < totalPag,
                hasPreviousPage: page > 1,
            }
        }

    }

}

export {ReturnSpendingService}