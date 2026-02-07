const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory user storage (for demonstration purposes)
const users = [];

// Registration endpoint
app.post('/api/v1/auth/register', (req, res) => {
    const { username, email, password } = req.body;

    // Validation
    if (!username || !email || !password) {
        return res.status(400).json({
            message: 'Username, email, and password are required.'
        });
    }

    // Check if user already exists
    const userExists = users.find(user => user.email === email);
    if (userExists) {
        return res.status(409).json({
            message: 'User with this email already exists.'
        });
    }

    // Create new user (in production, hash the password)
    const newUser = {
        id: users.length + 1,
        username,
        email,
        password // In production, use bcrypt to hash this
    };

    users.push(newUser);

    res.status(201).json({
        message: 'User registered successfully!',
        user: {
            id: newUser.id,
            username: newUser.username,
            email: newUser.email
        }
    });
});

// Login endpoint (optional)
app.post('/api/v1/auth/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'Email and password are required.'
        });
    }

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({
            message: 'Invalid email or password.'
        });
    }

    res.json({
        message: 'Login successful!',
        user: {
            id: user.id,
            username: user.username,
            email: user.email
        }
    });
});

// Health check endpoint
app.get('/api/v1/health', (req, res) => {
    res.json({ status: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        message: 'Internal server error.'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
