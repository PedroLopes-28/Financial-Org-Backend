export default interface ReturnSpendingRequest{
    user_id:string,
    limit:number,
    page:number,
    value?: string,
    type_id?:string,
    person_id?:string,
    start_date?:string,
    final_date?:string

}