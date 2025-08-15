# Umami Project Context

This document provides a summary of the Umami project to help developers and AI agents understand the codebase.

## Project Overview

Umami is a simple, fast, privacy-focused alternative to Google Analytics. It is a web analytics application that tracks website traffic and provides detailed reports.

## Technologies

*   **Framework:** Next.js
*   **Language:** TypeScript
*   **Database:** PostgreSQL, MySQL, MariaDB, and ClickHouse
*   **ORM:** Prisma
*   **UI:** React, react-basics, Chart.js
*   **State Management:** Zustand
*   **Testing:** Jest, Cypress

## Database Schema

The database schema is defined in `db/postgresql/schema.prisma`. The main models are:

*   `User`: Represents user accounts.
*   `Session`: Represents a user session on a website. It captures information like browser, OS, device, country, etc.
*   `Website`: Represents a website that is being tracked.
*   `WebsiteEvent`: Represents an event that occurs on a website, like a page view.
*   `EventData`: Key-value data associated with a `WebsiteEvent`.
*   `SessionData`: Key-value data associated with a `Session`.
*   `Team`: Represents a team of users.
*   `TeamUser`: A join table for `Team` and `User`.
*   `Report`: Represents a custom report that a user can create.
*   `Segment`: Represents a segment of users.
*   `Revenue`: Represents revenue data.

## Codebase Structure

The `src` directory contains the main application code.

*   `src/app`: This is the main application directory, containing the pages and API routes using the Next.js App Router.
*   `src/assets`: Contains SVG icons.
*   `src/components`: Contains the React components used throughout the application.
*   `src/lib`: Contains various helper functions and utilities for things like authentication, database interaction, and data formatting.
*   `src/queries`: Contains SQL queries for interacting with the database.
*   `src/store`: Contains the Zustand stores for managing application state.
*   `src/styles`: Contains global CSS styles.
*   `src/tracker`: Contains the tracker script that is deployed on user websites.

## Build and Run

The following scripts from `package.json` are used to build and run the application:

*   `npm run dev`: Starts the development server.
*   `npm run build`: Builds the application for production.
*   `npm run start`: Starts the production server.
*   `npm test`: Runs the Jest tests.
*   `npm run cypress-run`: Runs the Cypress end-to-end tests.
