# User Authentication API

This project is a RESTful Authentication API built using Node.js, Express.js, MongoDB, and JWT (JSON Web Tokens). It provides a secure and scalable backend solution for managing user authentication and authorization.

The application allows users to register and log in securely. User passwords are encrypted before being stored in the database, ensuring that sensitive information is protected. Upon successful authentication, the API generates a JWT token that can be used to access protected routes.

The project demonstrates the implementation of:

* User Registration and Login functionality
* Password hashing and verification
* JWT-based Authentication and Authorization
* Protected Routes using Middleware
* MongoDB Database Integration with Mongoose
* Environment Variable Management using dotenv
* Error Handling and Response Management
* RESTful API Design Principles

### Authentication Flow

1. A user registers with a username and password.
2. The password is securely hashed before being stored in MongoDB.
3. During login, the entered password is verified against the stored hash.
4. If authentication is successful, a JWT token is generated and returned to the client.
5. The client includes the token in the Authorization header when accessing protected endpoints.
6. Middleware validates the token and grants access to authorized users.

### Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)
* bcrypt / bcryptjs
* dotenv

### Purpose

This project was created to learn and demonstrate backend authentication concepts, secure API development practices, middleware implementation, token-based authorization, and MongoDB integration. It serves as a foundation for building larger applications that require user management and secure access control.
