import { NgFor } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../models/todo';
import { todoServices } from '../../services/todo.services';
import { UuidServices } from '../../services/uuid.services';
import { SnackBarSarvices } from '../../services/snackBar.services';
import { flush } from '@angular/core/testing';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  isInEditMode : boolean = false
  @ViewChild('TodoForm') TodoForm !: NgForm
  editTodo !: Itodo

  constructor(
    private _todoServices : todoServices,
    private _uuid : UuidServices,
    private _snackBar : SnackBarSarvices
  ) { }

  ngOnInit(): void {
    this.PatchTodo()
  }

  onTodoSubmit(){
    if(this.TodoForm.valid){
      let NEW_TODO : Itodo ={
        ...this.TodoForm.value,
        todoId : this._uuid.uuid()
      }
      console.log(NEW_TODO);
      this._todoServices.addTodo(NEW_TODO)
         .subscribe({
          next : data =>{
            console.log(data);
            this._snackBar.OpenSnackBar(data.msg)
          },
          error : err=>{
            console.log(err)
          }
         })
    }
  }

  PatchTodo(){
    this._todoServices.editTodoSub$.subscribe({
      next : data =>{
        this.editTodo = data;
        this.isInEditMode = true;
        this.TodoForm.form.patchValue(data)
      }
    })
  }

  onUpdateTodo(){
    if(this.TodoForm.valid){
      let UPDATE_TODO : Itodo ={
        ...this.TodoForm.value,
        todoId : this.editTodo.todoId
      }
      console.log(UPDATE_TODO)
      this._todoServices.UpdateTodo(UPDATE_TODO)
      .subscribe({
        next: data =>{
          console.log(data);
          this._snackBar.OpenSnackBar(data.msg);
          this.isInEditMode = false;
          this.TodoForm.reset();
        }
      })
    }
  }
}
