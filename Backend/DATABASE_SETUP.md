# Database Setup Guide

This guide will help you set up the MongoDB database locally for the Blog Application.

## Prerequisites

1. **MongoDB Community Server** - Download and install from [MongoDB Official Website](https://www.mongodb.com/try/download/community)
2. **Node.js** - Version 14 or higher
3. **npm** or **yarn** package manager

## Installation Steps

### 1. Install MongoDB

#### Windows:
- Download MongoDB Community Server from the official website
- Run the installer and follow the setup wizard
- Make sure to install MongoDB as a service
- MongoDB will run on `localhost:27017` by default

#### macOS (using Homebrew):
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

#### Linux (Ubuntu):
```bash
sudo apt update
sudo apt install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

### 2. Verify MongoDB Installation

Open a new terminal/command prompt and run:
```bash
mongosh
# or
mongo
```

You should see the MongoDB shell. Type `exit` to quit.

### 3. Install Dependencies

Navigate to the Backend directory and install dependencies:
```bash
cd mern-blog-v2/Backend
npm install
# or
yarn install
```

### 4. Set Up Environment Variables

The configuration file `Config/config.env` is already created with the following settings:
- Database: `mongodb://localhost:27017/blogapp`
- Port: `5000`
- JWT settings for authentication

### 5. Run Database Setup Script

Execute the database setup script to create the database and sample data:
```bash
node setupDatabase.js
```

This script will:
- Connect to MongoDB
- Create the `blogapp` database
- Create the following collections:
  - `users` - User accounts and authentication
  - `stories` - Blog posts and articles
  - `comments` - User comments on stories
- Insert sample data for testing

### 6. Start the Backend Server

```bash
npm start
# or
yarn start
```

The server will start on port 5000 and connect to the MongoDB database.

## Database Collections

### Users Collection
- **Fields**: username, email, password (hashed), photo, role, readList, timestamps
- **Indexes**: email (unique), username

### Stories Collection
- **Fields**: author (ref: User), title, content, image, slug, readtime, likes, comments, timestamps
- **Indexes**: title (unique), slug, author

### Comments Collection
- **Fields**: story (ref: Story), author (ref: User), content, likes, star rating, timestamps
- **Indexes**: story, author

## Sample Data

The setup script creates:
- **Admin User**: admin@blogapp.com / admin123
- **Regular User**: john@example.com / password123
- **Sample Stories**: Welcome post and Getting Started guide
- **Sample Comments**: With star ratings

## Troubleshooting

### MongoDB Connection Issues
1. Ensure MongoDB service is running
2. Check if port 27017 is available
3. Verify firewall settings

### Permission Issues
- On Windows, run PowerShell as Administrator
- On Linux/macOS, use `sudo` if needed

### Port Already in Use
- Change the PORT in `config.env` if 5000 is occupied
- Kill processes using the port: `netstat -ano | findstr :5000`

## Next Steps

After successful database setup:
1. Start the backend server
2. Start the frontend application
3. Test the application with the sample data
4. Create your own blog posts and users

## Security Notes

⚠️ **Important**: Change the JWT_SECRET_KEY in production environments. The current key is for development only.

For production:
- Use strong, unique JWT secrets
- Enable MongoDB authentication
- Use environment variables for sensitive data
- Consider using MongoDB Atlas for cloud hosting
