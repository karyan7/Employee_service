# Employee Service (Angular)

Angular app with REST API integration, Material UI, and lazy-loaded Employee module.

## Features

- **EmployeeService** – `HttpClient` methods: `getEmployees()`, `addEmployee()`, `updateEmployee()`, `deleteEmployee()`
- **Employee list** – Material table (Name, Email, Department) with delete per row
- **Employee form** – Material form (First Name, Last Name, Email, Department); submit adds employee and redirects to list
- **Routing** – `/employees` (list), `/employees/add` (form)
- **Bonus** – Department search filter, snackbar on add/delete, lazy-loaded employee routes

## Setup

```bash
npm install
```

## Development

```bash
npm start
```

Runs at `http://localhost:4200`. API requests go to `/api/*`; in development they are proxied to `http://localhost:3000` (set `proxy.conf.json` if your API uses another host/port).

## API contract

Backend should expose:

- `GET /api/employees` → `Employee[]`
- `POST /api/employees` → body: `Employee`, returns created `Employee`
- `PUT /api/employees/:id` → body: `Employee`, returns updated `Employee`
- `DELETE /api/employees/:id` → 204 or 200

`Employee`: `{ id?: number, firstName: string, lastName: string, email: string, department: string }`

## Build

```bash
npm run build
```

Output in `dist/employee-service/`.
