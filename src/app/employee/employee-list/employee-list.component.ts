import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    FormsModule,
  ],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.scss',
})
export class EmployeeListComponent implements OnInit {
  displayedColumns: string[] = ['name', 'email', 'department', 'actions'];
  dataSource = new MatTableDataSource<Employee>([]);
  departmentFilter = '';

  constructor(
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (employees) => {
        this.dataSource.data = employees;
        this.applyFilter();
      },
      error: () => {
        this.snackBar.open('Failed to load employees', 'Close', { duration: 3000 });
      },
    });
  }

  applyFilter(): void {
    const value = this.departmentFilter.trim().toLowerCase();
    this.dataSource.filter = value;
    this.dataSource.filterPredicate = (data: Employee) =>
      !value || data.department.toLowerCase().includes(value);
  }

  onFilterChange(): void {
    this.applyFilter();
  }

  deleteEmployee(employee: Employee): void {
    const id = employee.id;
    if (id == null) return;
    if (!confirm(`Delete ${employee.firstName} ${employee.lastName}?`)) return;

    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        this.snackBar.open('Employee deleted successfully', 'Close', { duration: 3000 });
        this.loadEmployees();
      },
      error: () => {
        this.snackBar.open('Failed to delete employee', 'Close', { duration: 3000 });
      },
    });
  }
}
