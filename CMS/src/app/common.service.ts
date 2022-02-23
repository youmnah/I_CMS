import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { combineLatestInit } from 'rxjs/internal/observable/combineLatest';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  public apilink : string = 'http://localhost:5153'
  CustomerId: number = 0; 
  basicAuth : string = '';

  constructor(private http: HttpClient) { }

  async login(username: string, password: string) : Promise<number> {
    const basicAuth = 'Basic ' + btoa(username + ':' + password);
    const httpOptions = {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': this.apilink,
        'Authorization': basicAuth
      })
    };
    this.CustomerId = await this.http.get<any>(this.apilink + '/API/Customer_Login', httpOptions).toPromise();
    if(this.CustomerId > 0){
      localStorage.setItem('CustomerId', this.CustomerId.toString());
      localStorage.setItem('basicAuth', basicAuth);
      this.basicAuth = basicAuth;
    }
    return this.CustomerId;
  }

  GetProjects() {
    const httpOptions = {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': this.apilink,
        'Authorization': localStorage.getItem('basicAuth') || ''
      })
    };
    return this.http.get<any>(this.apilink + '/API/GetProjects', httpOptions);
  }

  GetProject(ProjectId : number) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': this.apilink,
        'Authorization': localStorage.getItem('basicAuth') || ''
      })
    };
    return this.http.get<any>(this.apilink + '/API/GetProject/' + ProjectId, httpOptions);
  }

  DeleteProject(ProjectId : number) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': this.apilink,
        'Authorization': localStorage.getItem('basicAuth') || ''
      })
    };
    return this.http.get<any>(this.apilink + '/API/DeleteProject/' + ProjectId, httpOptions);
  }

  GetExpensesTypeList() {
    const httpOptions = {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': this.apilink,
        'Authorization': localStorage.getItem('basicAuth') || ''
      })
    };
    return this.http.get<any>(this.apilink + '/API/GetExpensesTypeList', httpOptions);
  }

  GetStatusList() {
    const httpOptions = {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': this.apilink,
        'Authorization': localStorage.getItem('basicAuth') || ''
      })
    };
    return this.http.get<any>(this.apilink + '/API/GetStatusList', httpOptions);
  }

  SaveProject(ProjectJsonBody : string) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': this.apilink,
        'Content-Type':'application/json',
        'Authorization': localStorage.getItem('basicAuth') || ''
      })
    };
    return this.http.post<any>(this.apilink + '/API/ProjectSave', ProjectJsonBody, httpOptions);
  }
}