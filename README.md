
my link of repository:
https://github.com/pranjal-rajput31/Librarymanagement/tree/master


# Bookstore Application

A modern, responsive React-based bookstore application built with Vite, React Router, and Redux Toolkit. Browse books by category, search for titles and authors, add new books, and view detailed information about each book.

## Features

- **Browse Books**: View all available books with filtering by category
- **Search Functionality**: Search books by title and author with real-time filtering
- **Add New Books**: Add custom books to the collection with validation
- **Book Details**: View detailed information about individual books
- **Redux State Management**: Global state management for book data with localStorage persistence
- **Responsive Design**: Modern dark theme UI that adapts to all screen sizes
- **Toast Notifications**: User feedback with toast notifications for book additions
- **Persistent Storage**: Books are saved to localStorage and persist across sessions

## Tech Stack

- **React 19.1**: Frontend library
- **Vite 7.1**: Build tool with HMR
- **React Router DOM 6.28**: Client-side routing
- **Redux Toolkit**: State management
- **CSS Custom Properties**: Modern styling with dark theme

## Project Structure

```
Bookstore/
├── src/
│   ├── components/
│   │   ├── Homepage.jsx          # Landing page with category navigation
│   │   ├── BrowseBooks.jsx       # Book listing and search page
│   │   ├── Addbooks.jsx          # Form to add new books
│   │   ├── ViewDetailSafe.jsx    # Safe book details view
│   │   ├── Errorpage.jsx         # 404 error page
│   │   └── style.css             # Responsive styling
│   ├── store/
│   │   ├── store.js              # Redux store configuration
│   │   └── booksSlice.js         # Books reducer and actions
│   ├── utilities/
│   │   └── dummyData.js          # Initial book data
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # Entry point with routing
│   └── index.css                 # Global styles
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── vite.config.js               # Vite configuration
└── README.md                     # This file
```

## Prerequisites

- **Node.js**: v16 or higher
- **npm**: v7 or higher (comes with Node.js)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/pranjal-rajput31/Librarymanagement.git
cd Librarymanagement/Bookstore
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- `react` and `react-dom`
- `react-router-dom` for routing
- `@reduxjs/toolkit` and `react-redux` for state management
- `vite` and related build tools

## Running the Application

### Development Server

Start the development server with hot module reloading:

```bash
npm run dev
```

The application will start at **http://localhost:5173** (or the next available port). The browser will automatically open to the dev server.

**Features of dev mode:**
- Hot Module Replacement (HMR) for instant updates
- Console output for debugging
- Source maps for easier debugging

### Build for Production

To create an optimized production build:

```bash
npm run build
```

The compiled files will be generated in the `dist/` directory.

### Preview Production Build

To preview the production build locally before deploying:

```bash
npm run preview
```

The preview will be available at **http://localhost:4173**.

### Lint Code

To check for code quality issues:

```bash
npm run lint
```

## Usage Guide

### 1. Home Page
- Browse available book categories (Fiction, Non-Fiction, Mystery, Science Fiction, Biography, Self-Help)
- Click on a category to view books in that category

### 2. Browse Books
- View all books or filtered books by category
- **Search**: Enter a title or author name and click "Search" to filter books
- **View Details**: Click "View Details" on any book card to see full information
- **Add Book**: Click "Add Book" button to add a new book to the collection

### 3. Add Books
- Fill in the book form with:
  - **Title**: Book name
  - **Author**: Author name
  - **Category**: Select from available categories
  - **Description**: Brief description of the book
  - **Cover URL**: Link to book cover image
- Click "Add Book" button
- A toast notification will confirm the addition
- You'll be automatically redirected to Browse Books where the new book appears first

### 4. View Details
- Click "View Details" on any book card
- View complete book information
- Go back to browse books using the back button

## Data Persistence

- All books are stored in the browser's **localStorage** under the key `bookstore.books`
- Initial data includes 16 pre-loaded books from `dummyData.js`
- Custom-added books persist across browser sessions
- Data is maintained even after closing and reopening the browser

## Redux Store

### State Structure

```javascript
{
  books: {
    items: [
      {
        id: number,
        title: string,
        author: string,
        category: string,
        description: string,
        cover: string (URL)
      }
    ]
  }
}
```

### Key Actions
- `addBook(book)`: Add a new book to the store and persist to localStorage
- `removeBook(id)`: Remove a book by ID
- `loadInitialBooks()`: Load books from localStorage on app start

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Responsive Breakpoints

- **Desktop**: 1000px and above (3-column grid)
- **Tablet**: 640px to 999px (2-column grid)
- **Mobile**: Below 640px (1-column grid)

## Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically use the next available port. Check the terminal output for the correct URL.

### Books Not Persisting
Clear your browser's localStorage and refresh the page:
```javascript
localStorage.clear()
```

### Build Errors
Clear node_modules and reinstall:
```bash
rm -r node_modules package-lock.json
npm install
npm run build
```

## Development Notes

- Redux store is initialized with books from `dummyData.js`
- New books are added to the top of the list (using `unshift`)
- Search is case-insensitive and matches both title and author
- All styling uses CSS custom properties for easy theme customization

## License

This project is open source and available under the MIT License.

## Support

For issues, feature requests, or contributions, please visit the [GitHub repository](https://github.com/pranjal-rajput31/Librarymanagement).
