# MongoDB Compass Setup & Connection Guide

MongoDB Compass is a graphical user interface (GUI) that makes it easy to view and manage your MongoDB database visually.

## Step 1: Install MongoDB Compass

### Option A: Using Homebrew (Recommended for macOS)

```bash
brew install --cask mongodb-compass
```

### Option B: Manual Download

1. Go to: https://www.mongodb.com/try/download/compass
2. Download the macOS version
3. Open the downloaded `.dmg` file
4. Drag MongoDB Compass to your Applications folder

## Step 2: Open MongoDB Compass

1. Open **Spotlight** (Cmd + Space)
2. Type "MongoDB Compass"
3. Press Enter

Or find it in your Applications folder.

## Step 3: Connect to Your Local MongoDB

When MongoDB Compass opens, you'll see a connection screen:

### Connection String Method (Easiest)

1. In the connection string field, enter:
   ```
   mongodb://localhost:27017
   ```

2. Click the **"Connect"** button

That's it! You're connected.

### Alternative: Fill in Connection Details

If you prefer to fill in the details manually:

1. Click "Fill in connection fields individually"
2. Set:
   - **Hostname:** `localhost`
   - **Port:** `27017`
   - **Authentication:** Leave as "None" (for local MongoDB)
3. Click **"Connect"**

## Step 4: View Your Database

After connecting, you'll see:

1. **Left Sidebar:** List of databases
   - Look for `blogdb` (or it might be created when you first add a post)

2. **Click on `blogdb`** to expand it

3. **Click on `blogposts`** collection (if it exists)

4. **View Your Data:**
   - You'll see all your blog posts in a nice table/grid view
   - Each row is a blog post
   - You can click on any post to see its full details

## Step 5: Explore Features

MongoDB Compass offers many features:

### View Data
- **Documents Tab:** See all your posts in a table
- **Schema Tab:** See the structure of your data
- **Indexes Tab:** See database indexes

### Filter Data
- Use the filter bar at the top to search for specific posts
- Example: `{ "author": "John Doe" }` to find posts by a specific author

### Edit Data
- Click on any document to edit it directly
- Click "Update" to save changes

### Add Data
- Click "INSERT DOCUMENT" to add a new post manually

### Delete Data
- Click on a document
- Click the trash icon to delete it

## Connection String Reference

### Local MongoDB (Default)
```
mongodb://localhost:27017
```

### With Specific Database
```
mongodb://localhost:27017/blogdb
```

### MongoDB Atlas (Cloud)
If you're using MongoDB Atlas, your connection string will look like:
```
mongodb+srv://username:password@cluster.mongodb.net/blogdb
```

## Troubleshooting

### "Cannot connect to MongoDB"
- Make sure MongoDB is running:
  ```bash
  brew services list | grep mongodb
  ```
- If not running, start it:
  ```bash
  brew services start mongodb-community@7.0
  ```

### "Connection timeout"
- Check if MongoDB is listening on port 27017:
  ```bash
  lsof -i :27017
  ```
- Make sure no firewall is blocking the connection

### Compass Won't Open
- Try installing via Homebrew instead of manual download
- Make sure you have the latest version of macOS

### Database Not Showing
- The database (`blogdb`) will only appear after you create your first blog post
- Make sure your backend server has created at least one post

## Quick Tips

1. **Save Connection:** After connecting, you can save the connection for quick access later
2. **Dark Mode:** Compass has a dark mode option in settings
3. **Export Data:** You can export your data as JSON or CSV
4. **Import Data:** You can import data from JSON files

## Visual Guide

```
┌─────────────────────────────────────┐
│  MongoDB Compass                    │
├─────────────────────────────────────┤
│                                     │
│  Connection String:                 │
│  ┌───────────────────────────────┐ │
│  │ mongodb://localhost:27017     │ │
│  └───────────────────────────────┘ │
│                                     │
│           [ Connect ]               │
│                                     │
└─────────────────────────────────────┘

After Connecting:

┌─────────────────────────────────────┐
│  Databases                           │
│  ├─ admin                            │
│  ├─ blogdb  ← Click here            │
│  │   └─ blogposts  ← Then here      │
│  └─ config                           │
└─────────────────────────────────────┘
```

## Next Steps

Once connected:
1. Create a blog post through your web app
2. Refresh Compass (or it will auto-refresh)
3. See your post appear in the `blogposts` collection!

