# TaskManager

A simple RESTful Task Management API built with Java and Spring Boot. This project allows users to create, view, update, and delete tasks.

## Features

- Create new tasks
- Retrieve all tasks or a specific task by ID
- Update existing tasks
- Delete tasks
- Automatically generate task IDs
- Handle missing tasks with appropriate HTTP status codes

## Technologies Used

- Java 27
- Spring Boot
- Spring Web
- Maven
- REST API

## Getting Started

### Prerequisites

- Java 11 or later
- Maven

### Running the Application

1. Clone the repository:

   ```bash
   git clone https://github.com/Revalcy/TaskManager.git
   ```

2. Navigate to the project directory:

   ```bash
   cd TaskManager
   ```

3. Run the application:

   ```bash
   ./mvnw spring-boot:run
   ```

   On Windows, use:

   ```bash
   mvnw.cmd spring-boot:run
   ```

4. The application will start at:

   ```text
   http://localhost:8080
   ```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/{id}` | Retrieve a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/{id}` | Update an existing task |
| DELETE | `/tasks/{id}` | Delete a task |

## Testing

You can test the API endpoints using the included `requests.http` file with the VS Code REST Client extension.

## Author

[Revalcy](https://github.com/Revalcy)
