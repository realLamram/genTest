# genTestApp

React + TypeScript event dashboard built with Vite and Material UI. The app displays mock events in a filterable/sortable table and a paginated timeline, with a form for creating new events.

## Author Notes

- **DataGrid** — built on top of my previously created components.
- **Data router** — I added a data routing layer to demonstrate
  how I typically structure data flow in larger applications.
- **Generic types** — used throughout the codebase to keep components
  reusable and type-safe without unnecessary duplication.
- **Responsiveness** — the application is fully responsive and works
  well on mobile devices.
- **Localization** — the app is prepared for i18n and react-intl and can be easily
  extended with additional languages and national formats.
- **Global state** — managed via React Context API, keeping the solution
  lightweight without introducing an external state management library.
- **Validation** — form validation is handled by [Zod](https://zod.dev).
- **Component structure** — reusable UI components are separated from
  application-specific ones (see the `ui/` folder).
- **Accessibility** — keyboard navigation and screen reader support
  implemented across all three components.
- **Event form scope** — the event form supports both adding and editing events,
  backed by `addEvent` and `updateEvent` in `EventProvider`.

## Features

- Event dashboard with table and timeline side by side on large screens
- URL-backed table state for page, sorting, and filters
- Filter controls for date range, title, category, and status
- Column selector for the event table
- Timeline grouped by day with keyboard navigation and day pagination
- Category-colored timeline cards for meetings, deadlines, and tasks
- Add/edit event form with Zod validation
- Shared event state through `EventProvider`
- Mock event data generated with Faker

## Tech Stack

- React 19
- TypeScript
- Vite
- Material UI
- React Router
- Zod
- Faker
- ESLint

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  App/             App shell, layout, topbar, router setup
  Dashboard/       Dashboard page that renders the event view
  Event/           Event feature: context, table, timeline page, new-event form
  hooks/           Shared app hooks
  mockData/        Event model, categories, statuses, generated mock events
  ui/              Reusable UI components: table, timeline, buttons, navigation
  validation/      Validation provider, Zod schemas, validation hook
```

## Event Feature

The main event experience lives in `src/Event`.

- `EventView.tsx` lays out the event table and timeline.
- `NewEditEventForm.tsx` validates and adds or edits events.
- `Context/` stores event state and exposes `useEventContext`.
- `Table/` contains table-specific filtering, sorting, URL state, fields, and filters.

## Table

The event table uses reusable components from `src/ui/Table` and feature-specific helpers from `src/Event/Table`.

- `urlState.ts` reads and writes table state to URL query parameters.
- `data.ts` filters, sorts, and paginates events.
- `filterTypes.ts` stores shared filter types and defaults.
- `Fields.tsx` defines table columns and cell configuration.
- `Field.cell` is the column accessor: it points to the row property rendered in
  each cell.
- `Filters.tsx` renders the filter popover.

## Timeline

The timeline lives in `src/ui/Timeline` and is reusable UI powered by event context.

- Events are grouped by day.
- Timeline pages show a fixed number of day groups.
- Arrow keys navigate between events, days, and pages.
- Event cards are colored by category.

## Routes

- `/` renders the dashboard with the event table and timeline.
- `/events/new` renders the new event form.
- `/events/:id/edit` renders the edit event form.

## Notes

Event data is stored in React state and seeded from generated mock data on app load. It is not persisted to a backend or local storage.
