# Running Learniee

## Prerequisites

- Node.js 20+ recommended
- npm
- No external database is required

The project uses a local SQLite database.

## Project Setup

Open a terminal in the `learniee` project directory and run:

```bash
npm install

Environment Variables

No environment variables are required for the current local setup.

The application supports an optional JWT_SECRET environment variable for overriding the JWT signing secret.

For production deployment, a secure JWT_SECRET should be configured.

Database Setup

The project uses SQLite with better-sqlite3.

Database file:

learniee.db

The database is stored in the project root.

The database schema is initialized automatically.

Course data is seeded automatically when the courses API is accessed and the courses table is empty.

No separate database server or seed command is required.

Run in Development

Start the development server:

npm run dev

Open:

http://localhost:3000
Production Build

Create a production build:

npm run build
Run Production Build

After building successfully:

npm run start
Demo Account

There is no predefined demo account.

For the interview demonstration:

Open /signup
Create a new account
Log in using the account
Open the dashboard
Main Routes
Pages
/
 /login
 /signup
 /dashboard
API Routes
/api/auth/signup
/api/auth/login
/api/auth/logout
/api/auth/me
/api/courses
Interview Demonstration Checklist
1. Authentication
Open the application.
Create an account using Sign Up.
Log in.
Show the logged-in user's name and email.
Refresh the page to demonstrate the persistent session.
Log out.
2. Protected Dashboard
Log out.
Try opening /dashboard directly.
Show that an unauthenticated user is redirected to /login.
Log in again.
3. Course Search

Search for a course by name.

Example:

Algebra

Also demonstrate searching by a subject such as:

Mathematics
4. Filters

Demonstrate:

Subject filter
Grade filter
Minimum price
Maximum price
Teacher rating

Then combine multiple filters together.

5. Sorting

Demonstrate:

Price: Low to High
Price: High to Low
Rating: High to Low
Rating: Low to High
6. Load More

Scroll to the bottom of the course results and click:

Load More Courses
7. No Results

Apply a filter combination that produces no matching courses.

Verify that the application displays the no-results message and provides an option to clear the filters.

8. Responsive UI

Open browser DevTools and use the device toolbar to check:

Desktop
Tablet
Mobile/narrow width

Verify that the dashboard, filters, and course cards remain usable.

Troubleshooting
Dependencies are missing

Run:

npm install
Courses are not displayed

Restart the development server and refresh the dashboard. The course seed runs automatically when the courses API is accessed and the courses table is empty.

Authentication behaves unexpectedly

Log out and log in again. If necessary, restart the development server and create a fresh account.

Production build fails

Run:

npm run build

and read the first reported error before making any changes.
