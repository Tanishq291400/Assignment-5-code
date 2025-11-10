# Quick Start Guide

Follow these steps to get your Blog Post Management System up and running quickly!

## Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js installed (check with: `node --version`)
- ✅ npm installed (check with: `npm --version`)
- ✅ MongoDB installed and running (see MONGODB_SETUP.md)

## Step-by-Step Setup

### 1. Install MongoDB (if not already installed)

**For macOS (easiest method):**
```bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
```

**Or use MongoDB Atlas (cloud - no installation needed):**
- Sign up at https://www.mongodb.com/cloud/atlas/register
- Create a free cluster
- Get your connection string
- See MONGODB_SETUP.md for detailed instructions

### 2. Set Up Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
echo "PORT=5000" > .env
echo "MONGODB_URI=mongodb://localhost:27017/blogdb" >> .env

# If using MongoDB Atlas, edit .env and replace MONGODB_URI with your Atlas connection string
```

### 3. Start Backend Server

```bash
# Make sure you're in the backend folder
npm start
```

You should see:
```
Connected to MongoDB successfully
Server is running on http://localhost:5000
```

**Keep this terminal window open!**

### 4. Open Frontend

Open a **new terminal window** and run:

```bash
# Navigate to frontend folder
cd frontend

# Start a simple HTTP server (choose one method):

# Option 1: Python
python3 -m http.server 5001

# Option 2: Node.js (if you have http-server installed)
npx http-server -p 5001

# Option 3: VS Code Live Server
# Right-click index.html → "Open with Live Server"
```

Then open your browser and go to: **http://localhost:5001**

## You're All Set! 🎉

Now you can:
- ✅ View all blog posts
- ✅ Create new posts (click "+ New Post")
- ✅ Edit existing posts (click "Edit" on any post)
- ✅ Delete posts (click "Delete" on any post)

## Troubleshooting

### "Cannot connect to MongoDB"
- Make sure MongoDB is running:
  - macOS: `brew services list | grep mongodb`
  - Linux: `sudo systemctl status mongod`
- Try restarting MongoDB

### "Port 5000 already in use"
- Change PORT in `backend/.env` to a different number (e.g., 5001)
- Update `API_BASE_URL` in `frontend/script.js` to match

### CORS Errors
- Make sure backend is running on port 5000
- Make sure frontend is being served (not just opened as a file)

## Need More Help?

- See `README.md` for detailed documentation
- See `MONGODB_SETUP.md` for MongoDB installation details
- Check backend terminal for error messages

