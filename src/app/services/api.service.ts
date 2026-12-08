import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})

export class ApiService {

  constructor(private http: HttpClient){}

  private server:String = environment.serverUrl;
  private tokenName = environment.tokenName;

tokenHeader() {
  const token = sessionStorage.getItem(this.tokenName);

  console.log('Stored token:', token);

  return {
    headers: {
      Authorization: `Bearer ${token}`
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

selectAll(table: string) {
  return this.http.get(
    `${this.server}/${table}`,
    this.tokenHeader()
  );
}

  
  select(table: string, id: string){
  return this.http.get(`${this.server}/${table}/${id}`, this.tokenHeader());
}

insert(table: string, data: any){
  return this.http.post(`${this.server}/${table}`, data, this.tokenHeader());
}

update(table: string, id: string, data: any){
  return this.http.patch(`${this.server}/${table}/${id}`, data, this.tokenHeader());
}

delete(table: string, id: string){
  return this.http.delete(`${this.server}/${table}/${id}`, this.tokenHeader());
}

deleteAll(table: string){
  return this.http.delete(`${this.server}/${table}`, this.tokenHeader());
}
}
