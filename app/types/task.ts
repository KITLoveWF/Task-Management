"use client";
enum Status{
    TODO ="TODO" ,
    IN_PROGRESS ="IN_PROGRESS" ,
    DONE ="DONE" 
}
interface Task{
    id:number|undefined,
    title:string,
    description:string,
    status: Status|null,
    createdDate: Date,
}