Employee Management System – Full Stack Java App



🏢 What is this project about?



This project is an Employee Management System specifically built as a practical full stack application. It empowers users (like HR/Admin) to manage employees—adding, viewing, editing, and deleting employee records. The app showcases the development and connection of a Java Spring Boot REST API backend, a React.js UI frontend, and a MySQL database.



It’s perfect as a hands-on milestone for learning how each layer of a modern web app interacts.



TECH STACK USED:



Frontend: React.js (with Bootstrap styling, React Router)

Backend: Java Spring Boot (with Spring Data JPA, RESTful API design)

Database: MySQL

Deployment/Dev tools: npm, Maven/Gradle, MySQL Workbench



FEATURES IMPLEMENTED:



CRUD Operations:

Create new employee records

Read (view) all or single employee details

Update existing employee info

Delete employees



RESTful API: Separate endpoint for each operation.



Frontend \& Backend Integration: Frontend consumes backend API using HTTP requests.



Form Validation: Users are prevented from submitting invalid or incomplete data.



Bootstrap UI: Clean, responsive, and user-friendly tables/forms.



Live Data: Changes in the UI reflect immediately (no need to refresh backend manually).



PROJECT STRUCTURE OVERVIEW:



Backend (Spring Boot)

Entities:



Employee (fields: id, firstName, lastName, email)



Repository:



EmployeeRepository (extends JpaRepository)



Service:



EmployeeService \& EmployeeServiceImpl (business logic \& data access)



Controller:



REST endpoints for each CRUD operation (/api/employees)



Database:



MySQL, table employees, auto-migrated via JPA.



Frontend (React)

Pages/Components:



List Employees



Add/Edit Employee



Employee Form



Header/Nav \& Footer



Services:



EmployeeService.js: Contains REST API calls.



Routing:



React Router for navigating between list/add/edit views.



HOW IT WORKS??



Start the Backend:

Launch the Spring Boot app; it connects to MySQL and prepares the employees table.



Start the Frontend:

Run the React app (npm start). You’ll access a friendly interface (with Bootstrap styling) to manage employees.



Day-to-day Usage:



Land on the employees list.



Click “Add Employee” to bring up a form; enter name/email; submit.



To edit, click the corresponding edit button; form loads with pre-filled data for correction.



Delete removes an employee instantly after confirmation.



All operations update the backend DB and immediately refresh the UI.



Under The Hood:



React calls API endpoints (/api/employees for example).



Spring Boot receives the requests, does validation, talks to MySQL, and returns results.



State management in React ensures UI updates appropriately.



Setup and Running Locally

Clone the Repo



Database:



Install \& run MySQL.



Create database (e.g., ems).



Set username/password in application.properties in Spring Boot app.



Backend:



Use Maven/Gradle to download dependencies and run the app.



Frontend:



In ems-frontend folder:



Install dependencies (npm install)



Start (npm start)



Access the App:



Open browser at http://localhost:5173.



🎯 Learning Outcomes

Practical understanding of RESTful APIs with Spring Boot.



Building modern, componentized UIs with React.



Connecting a frontend to a backend using HTTP.



Managing real data (CRUD) using a database.



Hands-on bootstrap styling and UX patterns.



Error handling, validation, and state management.





