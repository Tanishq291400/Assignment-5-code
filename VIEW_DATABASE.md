# How to View Your Database

There are several ways to view your MongoDB database and the blog posts stored in it.

## Method 1: MongoDB Shell (Command Line) - Recommended

### Step 1: Connect to MongoDB Shell

Open a terminal and run:
```bash
mongosh
```

You should see something like:
```
Current Mongosh Log ID: ...
Connecting to: mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000
Using MongoDB: 7.0.x
Using Mongosh: x.x.x
```

### Step 2: Switch to Your Database

```javascript
use blogdb
```

### Step 3: View All Collections

```javascript
show collections
```

You should see `blogposts` (or similar) listed.

### Step 4: View All Blog Posts

```javascript
db.blogposts.find().pretty()
```

This will display all blog posts in a readable format.

### Step 5: Count Posts

```javascript
db.blogposts.countDocuments()
```

### Step 6: Find a Specific Post

```javascript
// Find by title
db.blogposts.find({ title: "Your Post Title" }).pretty()

// Find by author
db.blogposts.find({ author: "John Doe" }).pretty()

// Find by ID (replace with actual ID)
db.blogposts.findById(ObjectId("your-post-id-here"))
```

### Step 7: View Posts in a More Readable Format

```javascript
// View only title and author
db.blogposts.find({}, { title: 1, author: 1, createdAt: 1 }).pretty()

// Sort by creation date (newest first)
db.blogposts.find().sort({ createdAt: -1 }).pretty()
```

### Step 8: Exit MongoDB Shell

```javascript
exit
```

---

## Method 2: MongoDB Compass (GUI Tool) - Visual Interface

MongoDB Compass is a graphical tool that makes it easier to view and manage your database.

### Install MongoDB Compass

**macOS:**
```bash
brew install --cask mongodb-compass
```

Or download from: https://www.mongodb.com/try/download/compass

### Connect to Your Database

1. Open MongoDB Compass
2. Use the connection string: `mongodb://localhost:27017`
3. Click "Connect"
4. Click on `blogdb` database
5. Click on `blogposts` collection
6. You'll see all your posts in a nice table/grid view!

---

## Method 3: View Data Through the API

You can also view data by making API calls:

### Using curl (Terminal)

```bash
# Get all posts
curl http://localhost:5000/api/posts

# Get a specific post (replace ID)
curl http://localhost:5000/api/posts/YOUR_POST_ID
```

### Using Browser

1. Make sure your backend server is running (`npm start` in backend folder)
2. Open your browser and go to: `http://localhost:5000/api/posts`
3. You'll see all posts in JSON format

---

## Quick Reference Commands

Here are the most useful MongoDB shell commands:

```javascript
// Connect to MongoDB
mongosh

// Switch to your database
use blogdb

// View all collections
show collections

// View all posts (pretty format)
db.blogposts.find().pretty()

// View first post
db.blogposts.findOne()

// Count total posts
db.blogposts.countDocuments()

// Delete all posts (be careful!)
db.blogposts.deleteMany({})

// Delete a specific post
db.blogposts.deleteOne({ _id: ObjectId("post-id-here") })

// Update a post
db.blogposts.updateOne(
  { _id: ObjectId("post-id-here") },
  { $set: { title: "New Title" } }
)

// Exit
exit
```

---

## Example: Complete Session

```bash
$ mongosh
> use blogdb
switched to db blogdb
> show collections
blogposts
> db.blogposts.find().pretty()
[
  {
    _id: ObjectId("65a1b2c3d4e5f6g7h8i9j0k1"),
    title: "My First Blog Post",
    content: "This is the content...",
    author: "John Doe",
    createdAt: ISODate("2024-01-15T10:30:00.000Z"),
    updatedAt: ISODate("2024-01-15T10:30:00.000Z")
  }
]
> exit
```

---

## Troubleshooting

### "mongosh: command not found"
- Make sure MongoDB is installed
- Try restarting your terminal
- On some systems, the command might be `mongo` instead of `mongosh`

### "Cannot connect to MongoDB"
- Make sure MongoDB is running: `brew services list | grep mongodb`
- Start MongoDB: `brew services start mongodb-community@7.0`

### "Database doesn't exist"
- The database will be created automatically when you first save a post
- If you haven't created any posts yet, the database won't exist yet

---

## Pro Tips

1. **Use `.pretty()`** - Makes JSON output much more readable
2. **Use Compass for visual browsing** - Great for exploring data
3. **Use API for programmatic access** - Perfect for testing your endpoints
4. **Use shell for quick queries** - Fastest way to check data

