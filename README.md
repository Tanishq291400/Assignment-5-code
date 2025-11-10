# Blog Post Management System

A full-stack responsive web application for managing blog posts with Express.js backend and MongoDB database.

## Features

- ✅ Create new blog posts
- ✅ View all blog posts
- ✅ Edit existing posts
- ✅ Delete posts
- ✅ Responsive design
- ✅ RESTful API

## Project Structure

```
Assignment-5/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── index.html        # Main HTML file
│   ├── styles.css        # Styling
│   └── script.js         # Frontend JavaScript
└── README.md             # This file
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (see installation instructions below)
- npm (comes with Node.js)

## MongoDB Installation & Setup

### For macOS (using Homebrew - Recommended)

1. **Install Homebrew** (if not already installed):
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **Install MongoDB**:
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community@7.0
   ```

3. **Start MongoDB**:
   ```bash
   brew services start mongodb-community@7.0
   ```

4. **Verify MongoDB is running**:
   ```bash
   mongosh
   ```
   If you see the MongoDB shell prompt, you're good to go! Type `exit` to leave.

### Alternative: MongoDB Atlas (Cloud - No Installation Required)

If you prefer not to install MongoDB locally, you can use MongoDB Atlas (free tier available):

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account
3. Create a new cluster (free tier)
4. Create a database user
5. Whitelist your IP address (or use 0.0.0.0/0 for development)
6. Get your connection string
7. Update `backend/.env` with your Atlas connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blogdb
   ```

### For Windows

1. Download MongoDB Community Server from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Run the installer
3. Choose "Complete" installation
4. Install MongoDB as a Windows Service
5. MongoDB will start automatically

### For Linux (Ubuntu/Debian)

```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Installation & Setup

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

The frontend uses vanilla JavaScript, so no npm install is needed. However, you can serve it using a simple HTTP server or open it directly in a browser (CORS may be an issue, so use a local server).

### 3. Configure Environment Variables

Create a `.env` file in the `backend` folder with the following content:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogdb
```

**Note:** If you're using MongoDB Atlas (cloud), update the `MONGODB_URI` with your Atlas connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blogdb
```

## Running the Application

### 1. Start MongoDB

**macOS (Homebrew):**
```bash
brew services start mongodb-community@7.0
```

**Windows:**
MongoDB should start automatically as a service.

**Linux:**
```bash
sudo systemctl start mongod
```

**Verify MongoDB is running:**
```bash
mongosh
# or
mongo
```

### 2. Start the Backend Server

```bash
cd backend
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

### 3. Open the Frontend

You have several options:

**Option A: Using Python HTTP Server**
```bash
cd frontend
python3 -m http.server 5001
```
Then open `http://localhost:5001` in your browser.

**Option B: Using Node.js http-server**
```bash
npx http-server frontend -p 5001
```

**Option C: Using VS Code Live Server Extension**
- Install the "Live Server" extension
- Right-click on `frontend/index.html` and select "Open with Live Server"

**Option D: Direct File Open**
- Simply open `frontend/index.html` in your browser (may have CORS issues)

## API Endpoints

- `GET /api/posts` - Get all blog posts
- `GET /api/posts/:id` - Get a single post by ID
- `POST /api/posts` - Create a new post
- `PUT /api/posts/:id` - Update a post
- `DELETE /api/posts/:id` - Delete a post

## Troubleshooting

### MongoDB Connection Issues

1. **Check if MongoDB is running:**
   ```bash
   # macOS
   brew services list
   
   # Linux
   sudo systemctl status mongod
   ```

2. **Check MongoDB logs:**
   ```bash
   # macOS
   tail -f /usr/local/var/log/mongodb/mongo.log
   
   # Linux
   sudo tail -f /var/log/mongodb/mongod.log
   ```

3. **Restart MongoDB:**
   ```bash
   # macOS
   brew services restart mongodb-community@7.0
   
   # Linux
   sudo systemctl restart mongod
   ```

### CORS Issues

If you encounter CORS errors, make sure:
- The backend server is running on port 5000
- The frontend is making requests to `http://localhost:5000`
- CORS is enabled in the backend (already configured)

### Port Already in Use

If port 5000 is already in use:
1. Change the PORT in `backend/.env`
2. Update `API_BASE_URL` in `frontend/script.js` to match

## Technologies Used

- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Database:** MongoDB

## License

ISC

