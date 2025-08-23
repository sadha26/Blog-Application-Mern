const mongoose = require('mongoose');
const User = require('./Models/user');
const Story = require('./Models/story');
const Comment = require('./Models/comment');

const MONGO_URI = 'mongodb://localhost:27017/blogapp';

const setupDatabase = async () => {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        
        console.log('✅ Connected to MongoDB successfully');
        console.log('📊 Database: blogapp');
        
        const db = mongoose.connection.db;
        const collections = await db.listCollections().toArray();
        console.log('\n📚 Existing collections:');
        collections.forEach(collection => {
            console.log(`   - ${collection.name}`);
        });
        
        await createSampleData();
        console.log('\n🎉 Database setup completed successfully!');
        
    } catch (error) {
        console.error('❌ Error setting up database:', error.message);
    } finally {
        await mongoose.connection.close();
        console.log('\n🔌 Database connection closed');
    }
};

const createSampleData = async () => {
    try {
        const userCount = await User.countDocuments();
        
        if (userCount === 0) {
            console.log('\n👥 Creating sample users...');
            
            const adminUser = await User.create({
                username: 'admin',
                email: 'admin@blogapp.com',
                password: 'admin123',
                role: 'admin'
            });
            
            const techWriter = await User.create({
                username: 'tech_guru',
                email: 'tech@example.com',
                password: 'password123'
            });
            
            const lifestyleBlogger = await User.create({
                username: 'lifestyle_expert',
                email: 'lifestyle@example.com',
                password: 'password123'
            });
            
            const foodBlogger = await User.create({
                username: 'food_lover',
                email: 'food@example.com',
                password: 'password123'
            });
            
            const travelWriter = await User.create({
                username: 'wanderlust',
                email: 'travel@example.com',
                password: 'password123'
            });
            
            console.log('   ✅ Sample users created');
            
            console.log('\n📝 Creating diverse blog posts...');
            
            const stories = [
                {
                    author: adminUser._id,
                    title: 'Welcome to Our Amazing Blog Platform',
                    content: 'Welcome to our cutting-edge blog platform! This is where creativity meets technology, and ideas come to life. Our platform offers beautiful responsive design, rich text editing capabilities, image uploads and management, user authentication and profiles, interactive comments and ratings, and reading lists and bookmarks. Whether you are a seasoned writer or just starting your blogging journey, this platform provides everything you need to share your stories with the world. Start writing today and join our growing community of passionate bloggers!',
                    readtime: 3
                },
                {
                    author: techWriter._id,
                    title: 'The Future of Web Development: What to Expect in 2024',
                    content: 'Web development is evolving at an unprecedented pace, and 2024 promises to bring even more exciting changes to the industry. AI-Powered Development Tools are revolutionizing how we write code. WebAssembly is finally gaining widespread adoption, enabling near-native performance for web applications. Progressive Web Apps continue to gain traction, blurring the line between web and native applications. The future is bright for web developers who stay adaptable and embrace these emerging technologies!',
                    readtime: 6
                },
                {
                    author: lifestyleBlogger._id,
                    title: '10 Simple Habits That Will Transform Your Daily Routine',
                    content: 'Creating a fulfilling daily routine does not have to be complicated. Sometimes the smallest changes can have the biggest impact on our lives. Here are 10 simple habits: Morning Gratitude, Mindful Breathing, Digital Detox Hour, Movement Breaks, Evening Reflection, Hydration First, Single-Tasking, Nature Connection, Learning Time, and Connection Time. Remember, consistency beats perfection. Start with one habit and gradually build from there.',
                    readtime: 8
                },
                {
                    author: foodBlogger._id,
                    title: 'Quick and Healthy Weeknight Dinners: 5 Recipes Under 30 Minutes',
                    content: 'After a long day at work, the last thing you want to do is spend hours in the kitchen. These five healthy dinner recipes are perfect for busy weeknights: One-Pan Mediterranean Chicken, Asian-Inspired Stir-Fry, Mediterranean Quinoa Bowl, Sheet Pan Salmon, and Vegetarian Tacos. These recipes prove that healthy eating does not have to be time-consuming or complicated!',
                    readtime: 7
                },
                {
                    author: travelWriter._id,
                    title: 'Hidden Gems: 5 Underrated European Cities You Must Visit',
                    content: 'While Paris, Rome, and Barcelona are undoubtedly amazing, Europe has so many hidden treasures waiting to be discovered. Here are five underrated European cities: Porto in Portugal, Ljubljana in Slovenia, Ghent in Belgium, Valencia in Spain, and Bergen in Norway. These hidden gems offer the perfect blend of discovery and adventure for travelers looking to go beyond the typical tourist trail.',
                    readtime: 10
                }
            ];
            
            const createdStories = [];
            for (const storyData of stories) {
                const story = await Story.create(storyData);
                createdStories.push(story);
                console.log(`   ✅ Created: "${story.title}"`);
            }
            
            console.log('   ✅ All blog posts created');
            
            console.log('\n💬 Creating engaging comments...');
            
            const commentData = [
                {
                    story: createdStories[0]._id,
                    author: techWriter._id,
                    content: 'This platform looks amazing! The features you mentioned are exactly what I need for my tech blog.',
                    star: 5
                },
                {
                    story: createdStories[1]._id,
                    author: adminUser._id,
                    content: 'Excellent insights! AI-powered development tools are indeed changing the game. Great article!',
                    star: 5
                },
                {
                    story: createdStories[2]._id,
                    author: travelWriter._id,
                    content: 'These habits are so practical! I especially love the morning gratitude practice.',
                    star: 5
                },
                {
                    story: createdStories[3]._id,
                    author: lifestyleBlogger._id,
                    content: 'These recipes look delicious and healthy! Perfect for my busy schedule.',
                    star: 5
                },
                {
                    story: createdStories[4]._id,
                    author: foodBlogger._id,
                    content: 'Porto is absolutely magical! I visited last year and fell in love with the city.',
                    star: 5
                }
            ];
            
            for (const commentDataItem of commentData) {
                await Comment.create(commentDataItem);
            }
            
            console.log('   ✅ All comments created');
            
            for (const story of createdStories) {
                const commentCount = await Comment.countDocuments({ story: story._id });
                await Story.findByIdAndUpdate(story._id, { commentCount });
            }
            
        } else {
            console.log('\n📊 Database already contains data, skipping sample data creation');
        }
        
    } catch (error) {
        console.error('❌ Error creating sample data:', error.message);
    }
};

setupDatabase();
