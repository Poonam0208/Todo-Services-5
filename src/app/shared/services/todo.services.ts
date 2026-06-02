import { Injectable } from "@angular/core";
import { Itodo, ItodoRes } from "../models/todo";
import { Observable, of, Subject } from "rxjs";


@Injectable({
    providedIn : 'root'
})

export class todoServices{


    todoArr: Array<Itodo> = [
  {
    todoId: '801',
    todoItem: 'Book Flight Tickets',
    isCompleted: false
  },
  {
    todoId: '802',
    todoItem: 'Pay Internet Bill',
    isCompleted: true
  },
  {
    todoId: '803',
    todoItem: 'Clean Workspace',
    isCompleted: false
  },
  {
    todoId: '804',
    todoItem: 'Update LinkedIn Profile',
    isCompleted: true
  }
];

    editTodoSub$ : Subject<Itodo> = new Subject<Itodo>()
   
    fetchTodo():Observable<Itodo[]>{
       return of(this.todoArr)
    }

    addTodo(todo : Itodo):Observable<ItodoRes>{
      this.todoArr.push(todo)
      return of({
        msg : `The todoItem with Id ${todo.todoId} is Added successfully !!!`,
        data : todo
      })
    }

    //RemoveTodo

    RemoveTodo(RemoveId : string): Observable<ItodoRes>{
      let GET_INDEX  = this.todoArr.findIndex(t => t.todoId === RemoveId)
      let RemoveItem = this.todoArr.splice(GET_INDEX,1);

       return of({
        msg : `The todoItem with Id ${RemoveId} is Removed Successfully !!!`,
        data : RemoveItem[0]
       })

    }

    //UpdateTodo

    UpdateTodo(UpdateTodo : Itodo):Observable<ItodoRes>{
       let GET_INDEX = this.todoArr.findIndex(t => t.todoId === UpdateTodo.todoId)
       this.todoArr[GET_INDEX] = UpdateTodo
        return of({
          msg : ` The TodoItem with id ${UpdateTodo.todoId} is Updated Successfully!!!`,
          data : UpdateTodo

        })

    }
}