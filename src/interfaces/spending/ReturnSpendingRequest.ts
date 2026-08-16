export default interface ReturnSpendingRequest{
    user_id:string,
    limit:number,
    page:number,
    value?: string,
    deadline?: string,
    type_id?:string,
    person_id?:string,

}