# Learniee — Parent Dashboard & Course Search

## Overview

Learniee is a small ed-tech platform built for the Urja Talents Full Stack Developer internship assessment. It allows parents to create an account, log in, view their profile, and search for courses for their child through a responsive dashboard.

## Features

- Sign up and login with persistent authentication
- Protected dashboard route
- Logged-in user information
- Course search by name or subject
- Combinable filters for:
  - Grade
  - Subject
  - Price range
  - Teacher rating
- Sorting by price and teacher rating
- Load More pagination
- Loading, error, and no-results states
- Responsive desktop and mobile UI

## Tech Stack

- Next.js 16.3.1
- React 19.2.8
- TypeScript
- Tailwind CSS
- SQLite with better-sqlite3
- bcryptjs
- JWT-based authentication

## Data Storage

Course and user data are stored locally in a SQLite database:

`learniee.db`

The database contains `users` and `courses` tables. Course data is seeded automatically when the courses API is first accessed and the courses table is empty.

Example course row:

```json
{
  "id": 1,
  "name": "Introduction to Algebra",
  "subject": "Mathematics",
  "grade": 6,
  "price": 1200,
  "teacher_name": "Dr. Anil Sharma",
  "teacher_rating": 4.5,
  "description": "Build a strong foundation in algebraic expressions, equations, and problem-solving techniques.",
  "duration": "8 weeks"
}

Authentication

Passwords are hashed using bcryptjs. Authentication uses JWTs stored in an HTTP-only cookie. The dashboard is protected so unauthenticated users are redirected to the login page.

Assumptions

The assessment mentions that parents can search and book courses, but the detailed requirements focus on course discovery and search functionality and do not specify a booking or checkout flow. Therefore, this implementation focuses on the requested authentication, parent dashboard, and course search functionality.

Running Locally
npm install
npm run dev

Then open:

http://localhost:3000

For complete setup and demonstration instructions, see RUN_PROJECT.md