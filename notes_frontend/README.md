# Notes Organizer - Frontend

A modern, responsive notes application built with Nuxt 3 and featuring the Ocean Professional theme with blue and amber accents.

## Features

### Core Functionality
- ✅ **Full CRUD Operations**: Create, read, update, and delete notes
- ✅ **Category Organization**: Organize notes by custom categories
- ✅ **Tag System**: Add multiple tags to notes for better organization
- ✅ **Search Functionality**: Search across note titles, content, and tags
- ✅ **View Modes**: Switch between grid and list view
- ✅ **Responsive Design**: Works seamlessly on desktop and mobile devices

### User Interface
- 🎨 **Ocean Professional Theme**: Modern design with blue (#2563EB) and amber (#F59E0B) accents
- 🌊 **Clean Aesthetics**: Minimalist design with subtle shadows and rounded corners
- ✨ **Smooth Transitions**: Fluid animations and hover effects
- 📱 **Mobile-First**: Responsive layout that adapts to all screen sizes
- 🔍 **Intuitive Search**: Real-time search with debounced input
- 🏷️ **Visual Categories**: Color-coded category system

## Technology Stack

- **Framework**: Nuxt 3.17.5
- **Styling**: Tailwind CSS 3.x
- **Language**: Vue 3 with Composition API
- **Build Tool**: Vite
- **Type Safety**: TypeScript support
- **State Management**: Vue composables

## Project Structure

```
notes_frontend/
├── assets/
│   └── css/
│       └── main.css              # Global styles and Tailwind config
├── components/
│   ├── AppHeader.vue             # Main header with search
│   ├── AppSidebar.vue            # Category sidebar navigation
│   ├── NotesGrid.vue             # Notes display grid/list
│   ├── NoteCard.vue              # Individual note card
│   ├── NoteModal.vue             # Create/edit note modal
│   ├── SearchBar.vue             # Search input component
│   └── FloatingAddButton.vue     # Floating action button
├── composables/
│   └── useNotes.ts               # Notes state management
├── types/
│   └── index.ts                  # TypeScript type definitions
├── utils/
│   └── helpers.ts                # Utility functions
├── app.vue                       # Main application layout
├── nuxt.config.ts               # Nuxt configuration
└── tailwind.config.js           # Tailwind CSS configuration
```

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm, pnpm, yarn, or bun

### Installation

1. **Install dependencies:**
```bash
npm install
# or
pnpm install
# or
yarn install
# or
bun install
```

2. **Start development server:**
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
# or
bun run dev
```

3. **Open your browser:**
Navigate to `http://localhost:3000`

### Production Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Usage Guide

### Creating Notes
1. Click the blue floating "+" button in the bottom-right corner
2. Fill in the note title and content
3. Optionally select a category and add tags (comma-separated)
4. Click "Create Note" to save

### Organizing with Categories
1. Use the sidebar to create new categories
2. Click the "+" icon next to "Categories" 
3. Assign notes to categories when creating or editing
4. Filter notes by clicking on category names in the sidebar

### Adding Tags
- When creating or editing a note, add tags separated by commas
- Tags appear as small badges on note cards
- Use tags for additional organization beyond categories

### Searching Notes
- Use the search bar in the header
- Search works across note titles, content, and tags
- Results update in real-time as you type

### View Modes
- **Grid View**: Card-based layout showing note previews
- **List View**: Compact list showing more notes at once
- Toggle between views using the icons in the top-right

### Editing and Deleting
- **Edit**: Click on any note card or use the edit icon
- **Delete**: Click the delete icon and confirm the action

## Customization

### Theme Colors
The Ocean Professional theme can be customized in `tailwind.config.js`:

```javascript
colors: {
  primary: '#2563EB',    // Main blue
  secondary: '#F59E0B',  // Accent amber
  // ... other colors
}
```

### Adding New Categories
Categories are managed through the sidebar interface, but you can also programmatically add them through the `useNotes()` composable.

### Extending Functionality
The modular component structure makes it easy to:
- Add new note properties
- Implement additional view modes
- Create custom filtering options
- Add export/import functionality

## Development

### Key Composables

#### `useNotes()`
Main state management composable providing:
- `notes` - Reactive array of all notes
- `categories` - Available categories
- `filteredNotes` - Notes filtered by category and search
- `addNote()`, `updateNote()`, `deleteNote()` - CRUD operations
- `setSelectedCategory()`, `setSearchQuery()` - Filter controls

### Component Communication
- Parent-child communication through props and events
- Global state managed through composables
- Event-driven architecture for user interactions

### Styling Approach
- Utility-first CSS with Tailwind
- Component-scoped styles where needed
- Consistent design system through CSS custom properties
- Responsive design with mobile-first approach

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions  
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari, Chrome Mobile

## Performance

- **Bundle Size**: Optimized with Nuxt 3's tree-shaking
- **Loading**: Fast initial page load with SSR
- **Interactions**: Smooth 60fps animations
- **Search**: Debounced input for optimal performance

## Contributing

1. Follow the existing code style and component patterns
2. Use TypeScript for type safety
3. Ensure responsive design on all new components
4. Test on multiple browsers and devices
5. Update documentation for new features

## License

This project is part of a larger notes application system.
