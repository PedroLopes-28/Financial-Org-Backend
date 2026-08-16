export default interface UpdateSpendingRequest{
    user_id:string,
    spending_id:string,
    name:string,
    value:string,
    deadline:string,
    ppl_id:string,
    type_id:string,
}