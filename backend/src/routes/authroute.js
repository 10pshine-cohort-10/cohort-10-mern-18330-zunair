const router = require("express").Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const GlobalError = require("../utils/GlobalError");
const pool = require("../config/db");

const token = (user) => {
return jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
}

// register api

router.post('/register',async(req,res,next)=>{
try {
    const {username,email,password} = req.body;
    if(!username || !email || !password){
        return next(new GlobalError('enter required fields',400));
    }
    if(password.length < 6){
        return next(new GlobalError('password must be at least 6 characters',400));
    }   

    const [existinguser] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if(existinguser.length > 0){
        return next(new GlobalError('email already exists',400));
    }

    const hashedpassword = await bcrypt.hash(password,10);
    const [result] = await pool.execute('INSERT INTO users (name,email,password_hash) VALUES (?,?,?)',[username,email,hashedpassword]);
    const user = {
        id: result.insertId,
        name: username,
        email: email,
    }
    res.status(201).json({
        status: 'success',
        message: 'user registered successfully',
        data: {
            user,
            token: token(user),
        }
    });
}catch (error) {
    next(error);  
}});

router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body || {};
        if (typeof email !== 'string' || !email.trim() ||
            typeof password !== 'string' || !password) {
            return next(new GlobalError('Email and password are required', 400));
        }

        const [rows] = await pool.execute(
            'SELECT id, name, email, password_hash FROM users WHERE email = ? LIMIT 1',
            [email.trim()]
        );
        const account = rows[0];
        if (!account || !(await bcrypt.compare(password, account.password_hash))) {
            return next(new GlobalError('Invalid email or password', 401));
        }

        const user = { id: account.id, name: account.name, email: account.email };
        res.json({ status: 'success', data: { user, token: token(user) } });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
