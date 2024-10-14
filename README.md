# Anonymous Feedback

## Getting Started
This app is an anonymous feedback system that allows users to submit feedback and view feedback from other users. 
The app does not store any user information such as IP, user agent, or any other identifying information.

Available routes:
- '/' - Home page with feedback form
- '/feedbacks' - Displays all feedbacks

Api routes:
- '/api/feedbacks' - GET all feedbacks
- '/api/submitFeedback' - POST a new feedback and save it to the database

## Technologies used

- Next.js
- Tailwind CSS
- Drizzle ORM
- MySQL

## Folder Structure

```
.
├── src
│   ├── app
│   │   └── feedbacks
│   │       └── page.tsx        # Displays all feedbacks
│   ├── lib
│   │   └── db
│   │       └── db.ts           # Database connection and setup
│   │   └── validation
│   │       └── validationSchema.ts # Zod schema and organization options
│   └── styles
│       └── globals.css         # Global CSS with Tailwind setup
├── drizzle.config.ts           # Drizzle ORM config
├── tailwind.config.ts          # Tailwind CSS configuration
```