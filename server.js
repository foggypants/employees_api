const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://ayush121017_db_user:woBK0i7lEfdLYqAV@cluster0.blwsg1d.mongodb.net/?appName=Cluster0')

const db = mongoose.connection;
db.on('connected', () => {
    console.log('Database connected successfully');
});
db.on('error', (error) => {
    console.log('Database connection error:', error);
});
db.on('disconnected', () => {
    console.log('Database disconnected');
});
module.exports = db;


