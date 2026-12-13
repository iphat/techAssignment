# Live URL

    https://leadassignment.onrender.com

# Test credentials

  name - iphat

  password - iphat123

  email - iphat@gmail.com


# Test API Documentation Link

    https://api-docs.hoppscotch.io/view/fa344ec0-7cf1-40f2-bc1c-587078c4a551/CURRENT

 # Application Workflow

1. **User Registration**
   - New users can register by entering their details.
   - Passwords are hashed using Node.js Crypto before storing them in MongoDB.
   - After successful registration, a JWT token is generated and the user is automatically logged in.
   - The user can directly access the application.

2. **User Login**
   - Already registered users can log in using their email and password.
   - Backend verifies the credentials and generates a JWT token.
   - JWT is stored in an HTTP-only cookie.
   - The user can directly access the application.

3. **Create New Lead**
   - Users can click **Create Your New Lead** to open the lead creation form.
   - Users can create leads by filling in the required details.
   - Only authenticated users can access this page.
   - Each lead is stored in MongoDB with the logged-in user's ID.

4. **View All Leads**
   - Users can click **Get Your All Leads** to view their leads.
   - Only authenticated users can access this page.
   - Users can view only the leads created by them.

5. **Edit and Delete Leads**
   - Users can edit or delete their own leads.
   - Backend verifies lead ownership before performing any operation.
   - Users cannot modify or delete other users' leads.

6. **User Logout**
   - When users click the Logout button, their JWT token is added to the Redis blacklist.
   - Authentication cookie is cleared.
   - Users are redirected to the Login page.

### Security Features
- JWT-based authentication.
- Password hashing using Node.js Crypto.
- HTTP-only cookies for token storage.
- Redis for JWT token blacklisting.
- User-based authorization to protect lead data.

# Technologies Used

* Frontend: React, Tailwind, redux toolkit
* Backend: Node.js, Express.js
* Database: MongoDB
* Authentication: JWT, crypto
* deleted token : Redis
