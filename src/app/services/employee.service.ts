import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee';

const API_URL = '/api';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  constructor(private http: HttpClient) {}

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${API_URL}/employees`);
  }

  addEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${API_URL}/employees`, employee);
  }

  updateEmployee(employee: Employee): Observable<Employee> {
    const id = employee.id;
    if (id == null) {
      throw new Error('Employee id is required for update');
    }
    return this.http.put<Employee>(`${API_URL}/employees/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/employees/${id}`);
  }
}
