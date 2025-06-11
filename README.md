# Affinity Admin Instructions

This project includes a simple admin panel that allows deleting flagged users.

## Starting the application

1. **Install dependencies** for both the server and client:
   ```bash
   cd server && npm install
   cd ../affinity && npm install
   ```
2. **Run the backend** (from the repository root):
   ```bash
   node server/server.js
   ```
   The API will be available at `http://localhost:3000`.
3. **Run the frontend** (in another terminal):
   ```bash
   npm start
   ```
   The Angular app runs at `http://localhost:4200`.

## Admin login

1. Navigate to `http://localhost:4200/admin/login`.
2. Enter the following credentials:
   - **Email:** `admin@admin.com`
   - **Password:** `superpassword`
3. After logging in you will be redirected to `http://localhost:4200/admin` where all flagged users are listed.
4. Use the **close** icon to delete a user or the **open_in_new** icon to view detailed information including the number of flags.
