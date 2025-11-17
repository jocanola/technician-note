# Simple Store Mobile

This project is an Expo/React Native app showcasing a clean, modern architecture. In addition to the store scaffolding, it includes a practical Notes feature used to demonstrate file‑based routing, local persistence, and simple CRUD flows.

## Tech Stack & Architectural Notes
- **Framework**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/) 
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing)
- **State Management**: 
  - React Context API for cart management

- **UI Components**: Custom components with [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) for animations
- **Styling**: React Native StyleSheet
- **Icons**: React Native Vector Icons and Expo Vector Icons
- **Notifications**: React Native Toast Notifications

### Project Structure
Project structure follows a feature-based architecture, with each feature having its own directory. This approach helps in maintaining a clean and scalable codebase. This is influenced by the [Bulletproof React](https://github.com/alan2207/bulletproof-react) project.

```
/app                  # Expo Router pages and layouts
  _layout.tsx         # App providers and splash handling
  index.tsx           # Home; renders NotesList
  /notes              # Notes feature routes
    create.tsx        # CreateNote screen
    [id].tsx          # NoteDetail screen
/src
  /assets             # Images, fonts, and icons
  /features
    /Note
      /components     # NoteForm
      /hooks          # useNotes (queries/mutations)
      /screens        # NotesList, NoteDetail, CreateNote
  /shared             # Shared utilities, components, and types
    /components       # Reusable UI components (e.g., SafeAreaWrapper)
    /constants        # App constants (Colors, Typography)
    /libs             # Utility/providers (ReactQueryProvider, toastMessage)
    /store            # AsyncStorage-backed stores (notesStorage)
    /types            # TypeScript type definitions (e.g., INote)
```

## Assessment Delivery Notes (4–8h)

**Decisions**
- Started from my template project to avoid setup and focus on features
- Scoped to core user journeys; deferred non-essential polish
- Reused existing components/utilities; avoided new dependencies and patterns
- Wrapped external integrations behind interfaces for test stubs now, real services later

**Trade-offs**
- Minimal UI polish; no advanced theming/animations
- Error handling covers common paths; exhaustive edge cases deferred
- Tests target critical flows; deep unit coverage postponed
- Accepted framework defaults; performance tuning deferred


## Data Fetching Approach

The application uses TanStack Query (React Query) for data fetching, which provides:

1. **Automatic caching**: Reduces unnecessary network requests
2. **Background refetching**: Keeps data fresh while minimizing user-perceived latency
3. **Loading and error states**: Simplifies handling of async data
4. **Persistence**: Uses AsyncStorage persister to maintain data between app sessions

Additional details:

- React Query is provided via `ReactQueryProvider` using `PersistQueryClientProvider` and the AsyncStorage persister.
- Default query `staleTime` is 5 minutes.

This approach was chosen because:

- It separates server state from client state
- It handles complex data fetching scenarios with minimal boilerplate
- It provides built-in loading, error, and stale data handling
- It optimizes network requests through caching and background updates

## How to Run the Project Locally

### Prerequisites

- Node.js (v20 or newer)
- yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Emulator or iOS Simulator 

### Setup Instructions

1. Clone the repository

2. Install dependencies
   ```bash
   yarn install
   ```

3. Start the app (Android)
   ```bash
   yarn android
   ```

   Optional: start the Metro bundler directly
   ```bash
   yarn start
   ```

4. iOS (on macOS)
   ```bash
   yarn ios
   ```

5. Web (optional)
   ```bash
   yarn web
   ```

6. Tests
   ```bash
   yarn test
   ```

7. Lint
   ```bash
   yarn lint
   ```

## Notes Feature

The Notes module demonstrates a simple CRUD flow with local persistence and file‑based routing.

- List: Home route `/` (`app/index.tsx`) renders `NotesList`.
- Create: `/notes/create` renders `CreateNote`, which uses `useCreateNote`.
  - On success, a toast “Note created” is shown and the app navigates to `/` so the new note is visible immediately.
- Detail: `/notes/[id]` renders `NoteDetail` with inline editing and delete.
- Storage: Backed by `AsyncStorage` via `notesStorage.ts`.
  - Safe JSON parsing helpers, simple ID generation, and seed data for first run.
- Queries/Mutations: Implemented in `useNotes.ts` with keys `notes:list` and `notes:detail`.
  - Mutations invalidate the list to keep data fresh.

### Routing Overview (Notes)

- `/` → Notes list
- `/notes/create` → Create note form
- `/notes/[id]` → View/edit/delete a specific note

## Trade-offs and Known Limitations

### Trade-offs

1. **State management**: 
   - Used React Context is used for global state management, specifically for the cart.
   - This approach simplifies state sharing between components without prop drilling.
   - Whereas Redux/Redux Toolkit default for medium and large Application but for this simple project, React Context is sufficient.
   - May not scale well for more complex state management needs

2. **File-based Routing**:
   - Expo Router's file-based routing simplifies navigation setup

3. **Styling**:
   - Used React Native Stylesheet because the project is small, Nativewind would be more better for medium to large project
  

### Known Limitations

1. **Offline Support**: Limited offline capabilities; requires network connection for most features

2. **Performance**: Large product lists may experience performance issues on older devices

3. **Authentication**: Currently lacks user authentication system

4. **Payment Processing**: Checkout functionality is not fully implemented

5. **Testing Coverage**: Limited test coverage for components and features

## Change Log

- Notes: After creating a note, the app now redirects to the home route `/` for a clearer flow back to the list.



