# Troubleshooting Connection Issues

## Quick Diagnosis

### 1. Check MongoDB Status
```bash
brew services list | grep mongodb
```
Should show: `mongodb-community@7.0 started`

If not running:
```bash
brew services start mongodb-community@7.0
```

### 2. Test MongoDB Connection
```bash
mongosh
```
If this connects, MongoDB is working. Type `exit` to leave.

### 3. Check Backend Server
```bash
lsof -ti:5000
```
If this returns a number, backend is running.

If not running:
```bash
cd /Users/tanishqpatil/Desktop/Assignment-5/backend
npm start
```

### 4. Test API Endpoint
```bash
curl http://localhost:5000/api/posts
```
Should return JSON (empty array `[]` if no posts yet).

---

## MongoDB Compass Connection Issues

### Problem: "Cannot connect to MongoDB"

**Solution 1: Check Connection String**
- Use exactly: `mongodb://localhost:27017`
- Make sure there are no extra spaces
- Don't include username/password for local MongoDB

**Solution 2: Verify MongoDB is Running**
```bash
# Check if MongoDB is running
brew services list | grep mongodb

# If not running, start it
brew services start mongodb-community@7.0

# Test connection
mongosh
```

**Solution 3: Check Port**
```bash
# Check if MongoDB is listening on port 27017
lsof -i :27017
```
Should show MongoDB process.

**Solution 4: Restart MongoDB**
```bash
brew services restart mongodb-community@7.0
```

**Solution 5: Check MongoDB Logs**
```bash
tail -f /usr/local/var/log/mongodb/mongo.log
```
Look for error messages.

---

## Backend Connection Issues

### Problem: Backend won't connect to MongoDB

**Check .env file:**
```bash
cd /Users/tanishqpatil/Desktop/Assignment-5/backend
cat .env
```

Should show:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogdb
```

**If .env is missing or wrong:**
```bash
cd /Users/tanishqpatil/Desktop/Assignment-5/backend
echo "PORT=5000" > .env
echo "MONGODB_URI=mongodb://localhost:27017/blogdb" >> .env
```

**Restart backend:**
1. Stop the current server (Ctrl+C)
2. Start again: `npm start`

---

## Frontend Connection Issues

### Problem: Frontend can't connect to backend

**Check API URL in script.js:**
```bash
grep "API_BASE_URL" frontend/script.js
```

Should show: `const API_BASE_URL = 'http://localhost:5000/api/posts';`

**Make sure backend is running:**
```bash
curl http://localhost:5000/api/posts
```

**Check CORS:**
- Backend should have CORS enabled (already configured)
- Make sure frontend is being served (not just opened as file)
- Use: `python3 -m http.server 5001` in frontend folder

---

## Common Error Messages

### "ECONNREFUSED" or "Cannot connect"
- MongoDB is not running → Start it: `brew services start mongodb-community@7.0`
- Wrong port → Check .env file
- Firewall blocking → Check system settings

### "MongooseServerSelectionError"
- MongoDB not running
- Wrong connection string in .env
- Network issues

### "Port already in use"
- Another application is using the port
- Change port in .env and update frontend/script.js

### "CORS error" in browser
- Backend not running
- Wrong API URL in frontend
- Frontend not being served properly

---

## Step-by-Step Connection Test

1. **Start MongoDB:**
   ```bash
   brew services start mongodb-community@7.0
   ```

2. **Test MongoDB:**
   ```bash
   mongosh
   # Type: exit
   ```

3. **Start Backend:**
   ```bash
   cd /Users/tanishqpatil/Desktop/Assignment-5/backend
   npm start
   ```
   Should see: "Connected to MongoDB successfully"

4. **Test Backend API:**
   ```bash
   curl http://localhost:5000/api/posts
   ```

5. **Start Frontend:**
   ```bash
   cd /Users/tanishqpatil/Desktop/Assignment-5/frontend
   python3 -m http.server 5001
   ```

6. **Open Browser:**
   Go to: `http://localhost:5001`

---

## Still Not Working?

1. **Check all services:**
   ```bash
   # MongoDB
   brew services list | grep mongodb
   
   # Backend
   lsof -ti:5000
   
   # Frontend
   lsof -ti:5001
   ```

2. **Restart everything:**
   ```bash
   # Stop MongoDB
   brew services stop mongodb-community@7.0
   
   # Start MongoDB
   brew services start mongodb-community@7.0
   
   # Restart backend (Ctrl+C then npm start)
   # Restart frontend (Ctrl+C then python3 -m http.server 5001)
   ```

3. **Check logs:**
   - Backend: Look at terminal where `npm start` is running
   - MongoDB: `tail -f /usr/local/var/log/mongodb/mongo.log`

4. **Verify files:**
   - `.env` exists in backend folder
   - `API_BASE_URL` is correct in frontend/script.js
   - All dependencies installed: `npm install` in backend folder

