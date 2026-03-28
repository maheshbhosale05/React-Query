# React Query Events Application

A full-stack event management application demonstrating modern React patterns with **React Query 5** for server state management, **React Router 6** for nested routing with modals, and **Express.js** backend with file-based storage.

## 🎯 Features

- **Event Management**: Create, read, update, and delete events
- **Search & Filter**: Find events by title, description, or location with debounced search
- **Image Selection**: Choose event images from a curated gallery
- **React Query Integration**: Advanced patterns including dependent queries, query invalidation, and optimistic updates
- **Modal Routing**: Child routes rendered as modals (edit/new event forms)
- **Error Handling**: Custom error boundaries with user-friendly messages
- **Loading States**: Visual feedback during async operations

## 🏗️ Architecture

### Frontend Stack
- **React 19** - UI framework
- **React Router 6** - Client-side routing with nested routes and modals
- **React Query 5** - Server state management with automatic caching
- **Vite** - Fast build tool with HMR
- **CSS** - Utility-based styling

### Backend Stack
- **Express.js** - REST API server
- **Node.js ES Modules** - Modern JavaScript
- **File-based Storage** - JSON files (events.json, images.json)
- **CORS** - Cross-origin request handling

### Data Flow
```
Components → useQuery/useMutation → http.js API functions 
→ Fetch backend → Parse response → Update React Query cache 
→ Component re-renders with new data
```

## 📁 Project Structure

```
.
├── src/
│   ├── components/
│   │   ├── Events/
│   │   │   ├── Events.jsx           # Events list page with modal outlet
│   │   │   ├── EventDetails.jsx     # Individual event with delete mutation
│   │   │   ├── EventForm.jsx        # Shared form for create/edit
│   │   │   ├── NewEvent.jsx         # Create event modal
│   │   │   ├── EditEvent.jsx        # Edit event modal
│   │   │   ├── EventItem.jsx        # Event list item
│   │   │   ├── FindEventSection.jsx # Search with enabled query
│   │   │   └── NewEventsSection.jsx # Recent events display
│   │   ├── UI/
│   │   │   ├── ErrorBlock.jsx       # Error display component
│   │   │   ├── LoadingIndicator.jsx # Loading spinner
│   │   │   └── Modal.jsx            # Modal wrapper
│   │   └── Header.jsx               # App header
│   ├── utils/
│   │   └── http.js                  # API functions & queryClient config
│   ├── App.jsx                      # Router setup & QueryClientProvider
│   └── main.jsx                     # Entry point
├── backend/
│   ├── app.js                       # Express server & route handlers
│   ├── data/
│   │   ├── events.json              # Events database
│   │   └── images.json              # Available images
│   └── package.json
└── package.json                     # Frontend dependencies
```

## 🚀 Getting Started

### Prerequisites
- **Node.js 18+** with pnpm 10.17.1+
- Both frontend and backend must run simultaneously

### Installation

```bash
# Install frontend dependencies
pnpm install

# Install backend dependencies
cd backend
pnpm install
cd ..
```

### Development

**Terminal 1 - Start Backend:**
```bash
cd backend
pnpm start
# Express server runs on http://localhost:3000
```

**Terminal 2 - Start Frontend:**
```bash
pnpm dev
# Vite server runs on http://localhost:5173
```

Open http://localhost:5173 in your browser.

## 📦 Available Scripts

### Frontend
- `pnpm dev` - Start Vite dev server with HMR
- `pnpm build` - Create production build
- `pnpm preview` - Preview production build locally
- `pnpm lint` - Run ESLint (zero warnings policy)

### Backend
- `cd backend && pnpm start` - Start Express server on port 3000

## 🔑 Key React Query Patterns

### 1. Dependent Queries
Query keys with parameters automatically refetch when dependencies change:
```jsx
const { data } = useQuery({
  queryKey: ["events", searchValue],  // Refetch when searchValue changes
  queryFn: ({ signal }) => fetchEvents({ signal, searchTerm: searchValue }),
  enabled: searchValue !== undefined  // Don't run until searchValue is set
});
```

### 2. Query Invalidation
After mutations, invalidate parent queries to refetch stale data:
```jsx
const { mutate: deleteEvent } = useMutation({
  mutationFn: ({ id }) => deleteEvent({ id }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["events"] });
    navigate("../");
  }
});
```

### 3. Custom Error Handling
HTTP functions throw errors with structured error info:
```javascript
if (!response.ok) {
  const error = new Error("Failed to fetch events");
  error.code = response.status;
  error.info = await response.json();  // Server error details
  throw error;
}
```

Components extract messages:
```jsx
<ErrorBlock
  title="An error occurred"
  message={error.info?.message || "Failed to fetch events"}
/>
```

### 4. Modal Routing
Child routes rendered as modals using React Router outlets:
```jsx
// /events/new and /events/:id/edit are child routes
<Routes>
  <Route path="/events" element={<Events />}>
    <Route path="/events/new" element={<NewEvent />} />
  </Route>
  <Route path="/events/:id" element={<EventDetails />}>
    <Route path="/events/:id/edit" element={<EditEvent />} />
  </Route>
</Routes>
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/events` | Fetch all events (supports `?max=N` and `?search=term`) |
| GET | `/events/:id` | Fetch single event |
| POST | `/events` | Create new event |
| PUT | `/events/:id` | Update event |
| DELETE | `/events/:id` | Delete event |
| GET | `/events/images` | Fetch available images |

Query Parameters:
- `max` - Limit number of results (returns last N events)
- `search` - Filter by title, description, or location (case-insensitive)

## 🛠️ Common Development Tasks

**Add a new event field:**
1. Update `EventForm.jsx` with form field
2. Modify `backend/data/events.json` structure
3. Update backend `/events` POST handler if validation needed
4. Update response mapping in `app.js` if needed

**Debug React Query:**
```jsx
// In App.jsx, add React Query DevTools (if installed)
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

<QueryClientProvider client={queryClient}>
  <RouterProvider router={router} />
  <ReactQueryDevtools />
</QueryClientProvider>
```

**Handle loading states:**
```jsx
if (isLoading) return <LoadingIndicator />;
if (isError) return <ErrorBlock title="Error" message={error.info?.message} />;
return <EventDetails event={data} />;
```

## 📚 Learning Resources

This project demonstrates:
- Server state management with React Query (vs client state)
- Query keys and automatic refetching
- Mutation patterns with optimistic updates
- Error boundaries and error handling
- Nested routing with modals (not separate pages)
- Request cancellation with AbortSignal

## 📝 License

ISC - Created by Maximilian Schwarzmüller (Academind GmbH)

## 🤝 Contributing

This is a learning project. Feel free to experiment with:
- Adding features (event filtering by date range, categories, etc.)
- Implementing real database persistence (replace JSON files)
- Adding authentication
- Creating more sophisticated error recovery strategies
