import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class ApiService {

  constructor(private http: HttpClient){}

  private server:String = 'http://localhost:3000/api';


  tokenHeader(){
    return {
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('TM2026')}`
      }
    };
  }

  // public routes

  readAll(table: string){
    return this.http.get(`${this.server}/${table}`);
  }

  read(table: string, id: string){
    return this.http.get(`${this.server}/${table}/${id}`);
  }

  login(table: string, data: any){
    return this.http.post(`${this.server}/${table}/login`, data);
  }

  register(table: string, data: any){
    return this.http.post(`${this.server}/${table}/register`, data);
  }

  // private routes

  selectAll(table: string){
    return this.http.get(`${this.server}/${table}`, this.tokenHeader());
  }

  select(){}

  insert(){}

  update(){}

  delete(){}

  deleteAll(){}

}
