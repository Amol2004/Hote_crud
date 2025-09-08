import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { enviremnent } from './envirement';

@Injectable({
  providedIn: 'root'
})
export class CrudServiceService {
  private Url = enviremnent?.BASE_URL;

  constructor(private http: HttpClient) {}

  clientIds = "93140bcd-e828-411d-971c-a954708a1798";

  post(route: string, data: any): Observable<any> {
    return this.http.post(`${this.Url}/${route}`, data);   
  }

  get(route: string): Observable<any> {
    return this.http.get(`${this.Url}/${route}`);        
  }
put(route: string, data: any): Observable<any> {
  return this.http.put(`${this.Url}/${route}`, data);
}

}
