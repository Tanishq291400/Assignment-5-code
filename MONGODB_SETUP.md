# MongoDB Installation Guide

This guide will help you install and set up MongoDB on your system.

## Quick Start for macOS (Recommended Method)

### Step 1: Install Homebrew (if not already installed)

Open Terminal and run:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Follow the on-screen instructions. This may take a few minutes.

### Step 2: Install MongoDB

```bash
# Add MongoDB tap
brew tap mongodb/brew

# Install MongoDB Community Edition
brew install mongodb-community@7.0
```

### Step 3: Start MongoDB

```bash
# Start MongoDB as a background service
brew services start mongodb-community@7.0
```

### Step 4: Verify Installation

```bash
# Connect to MongoDB shell
mongosh
```

You should see something like:
```
Current Mongosh Log ID: ...
Connecting to: mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000
Using MongoDB: 7.0.x
Using Mongosh: x.x.x
```

Type `exit` to leave the MongoDB shell.

### Step 5: Test the Connection

MongoDB is now running! The backend will automatically connect to it when you start the server.

---

## Alternative: MongoDB Atlas (Cloud - No Installation)

If you don't want to install MongoDB locally, you can use MongoDB Atlas (free tier):

### Step 1: Create Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up with your email

### Step 2: Create a Cluster
1. Click "Build a Database"
2. Choose the FREE tier (M0)
3. Select a cloud provider and region (choose closest to you)
4. Click "Create"

### Step 3: Create Database User
1. Go to "Database Access" in the left menu
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter username and password (save these!)
5. Set privileges to "Atlas admin" or "Read and write to any database"
6. Click "Add User"

### Step 4: Whitelist Your IP
1. Go to "Network Access" in the left menu
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development) or add your specific IP
4. Click "Confirm"

### Step 5: Get Connection String
1. Go to "Database" in the left menu
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
5. Replace `<password>` with your actual password
6. Add database name: `mongodb+srv://username:password@cluster.mongodb.net/blogdb`

### Step 6: Update Backend Configuration
Edit `backend/.env` and update:
```
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/blogdb
```

---

## Windows Installation

### Step 1: Download MongoDB
1. Go to https://www.mongodb.com/try/download/community
2. Select:
   - Version: 7.0.x (latest)
   - Platform: Windows
   - Package: MSI
3. Click "Download"

### Step 2: Install MongoDB
1. Run the downloaded `.msi` file
2. Choose "Complete" installation
3. Check "Install MongoDB as a Service"
4. Choose "Run service as Network Service user"
5. Install MongoDB Compass (optional GUI tool)
6. Click "Install"

### Step 3: Verify Installation
1. Open Command Prompt or PowerShell
2. Run:
   ```bash
   mongosh
   ```
3. You should connect to MongoDB
4. Type `exit` to leave

MongoDB will start automatically with Windows.

---

## Linux (Ubuntu/Debian) Installation

### Step 1: Import MongoDB GPG Key
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
```

### Step 2: Add MongoDB Repository
```bash
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
```

For other Ubuntu versions, replace `jammy` with:
- `focal` for Ubuntu 20.04
- `bionic` for Ubuntu 18.04

### Step 3: Update and Install
```bash
sudo apt-get update
sudo apt-get install -y mongodb-org
```

### Step 4: Start MongoDB
```bash
sudo systemctl start mongod
sudo systemctl enable mongod
```

### Step 5: Verify
```bash
sudo systemctl status mongod
mongosh
```

---

## Common Commands

### Start MongoDB
**macOS:**
```bash
brew services start mongodb-community@7.0
```

**Linux:**
```bash
sudo systemctl start mongod
```

**Windows:**
MongoDB runs as a service automatically.

### Stop MongoDB
**macOS:**
```bash
brew services stop mongodb-community@7.0
```

**Linux:**
```bash
sudo systemctl stop mongod
```

**Windows:**
Open Services (services.msc) and stop MongoDB service.

### Check MongoDB Status
**macOS:**
```bash
brew services list | grep mongodb
```

**Linux:**
```bash
sudo systemctl status mongod
```

### Connect to MongoDB Shell
```bash
mongosh
```

### View MongoDB Logs
**macOS:**
```bash
tail -f /usr/local/var/log/mongodb/mongo.log
```

**Linux:**
```bash
sudo tail -f /var/log/mongodb/mongod.log
```

---

## Troubleshooting

### "Command not found: mongosh"
- Make sure MongoDB is installed correctly
- Try restarting your terminal
- Check if MongoDB bin directory is in your PATH

### "Cannot connect to MongoDB"
1. Check if MongoDB is running (see commands above)
2. Check if port 27017 is available:
   ```bash
   # macOS/Linux
   lsof -i :27017
   
   # Windows
   netstat -ano | findstr :27017
   ```

### "Permission denied" (Linux)
Use `sudo` for systemctl commands:
```bash
sudo systemctl start mongod
```

### Port Already in Use
If another application is using port 27017:
1. Find the process: `lsof -i :27017` (macOS/Linux)
2. Kill the process or change MongoDB port in configuration

---

## Next Steps

Once MongoDB is installed and running:

1. Navigate to the backend folder: `cd backend`
2. Install dependencies: `npm install`
3. Start the server: `npm start`
4. The server will automatically connect to MongoDB!

If you encounter any issues, check the main README.md for more troubleshooting tips.

