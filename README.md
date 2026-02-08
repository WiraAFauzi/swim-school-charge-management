# Swim School Charge Management

## Overview

This project is a single-page React application for managing swim school
student charges. It allows administrators to:

-   View all charges
-   Add new charges
-   Edit existing charges
-   Delete charges (with confirmation)

Outstanding balances are calculated dynamically instead of being stored,
ensuring financial data consistency.

------------------------------------------------------------------------

## Features

-   Single-page React application
-   Mock data service layer (no backend)
-   Full CRUD operations
-   Real-time outstanding balance calculation
-   Form validation for financial safety
-   Deliberate deletion confirmation
-   Clean, professional UI styling

------------------------------------------------------------------------

## Tech Stack

-   React (Vite)
-   JavaScript (ES6+)
-   Custom CSS
-   Local mock service layer

------------------------------------------------------------------------

## Project Structure

src/
- components/ → Reusable UI components
- services/ → Mock data service layer
- data/ → Static mock charge data
- styles/ → Application styling

This separation keeps business logic independent from UI rendering and makes the system easier to extend with real APIs in the future.

------------------------------------------------------------------------

## Data Model

Each charge contains:

-   charge_id
-   student_id
-   charge_amount
-   paid_amount
-   date_charged

Outstanding is calculated as:

outstanding = charge_amount - paid_amount

This prevents redundant or inconsistent data storage.

------------------------------------------------------------------------

## Assumptions

-   Backend APIs and persistence are out of scope.
-   charge_id is manually entered and treated as unique.
-   Data does not persist after page refresh.
-   Multi-user concurrency is out of scope.

------------------------------------------------------------------------

## Validation Rules

To prevent administrative mistakes:

-   charge_amount must be greater than 0
-   paid_amount must be 0 or greater
-   paid_amount cannot exceed charge_amount
-   Required fields must not be empty
-   charge_id cannot be edited once created

------------------------------------------------------------------------

## Deletion Handling

Deletion requires explicit confirmation before removal. Clear messaging
warns that the action cannot be undone. The UI updates immediately after
confirmation. No silent deletions occur.

------------------------------------------------------------------------

## Trade-offs & Design Decisions

-   Used local component state instead of global state management.
-   Implemented a mock service layer to simulate API calls.
-   Avoided external UI libraries to minimize dependencies.
-   Used a simple confirmation dialog for deletion to keep the solution
    lightweight.

------------------------------------------------------------------------

## Potential Improvements

If expanded further:

-   Backend persistence with API integration
-   Auto-generated unique IDs
-   Soft delete instead of hard delete
-   Filtering and sorting features
-   Pagination for large datasets
-   Modal-based confirmation dialog
-   Unit testing

------------------------------------------------------------------------

## UX Considerations

Common user mistakes anticipated:

1.  Overpaying a charge → prevented via validation.
2.  Accidental deletion → prevented via confirmation dialog.
3.  Editing charge identifiers → prevented by disabling charge_id in
    edit mode.

The interface is designed to be simple, predictable, and safe for
administrative use.

------------------------------------------------------------------------

## How to Run

npm install\
npm run dev

------------------------------------------------------------------------

## Conclusion

This solution prioritizes data integrity, clarity of financial logic,
and controlled user interactions. 

It intentionally avoids unnecessary complexity while maintaining
a clean structure that can be extended to support real backend APIs,
authentication, or scaling requirements in a production environment.

