import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import db from '../db.js'
import transporter from '../mailer.js';

export const signup = async(req,res) => {
    const { name, lastname,  email, password } = req.body;
    if (!name || !lastname || !email || !password){
        return res.status(400).json({error: "All fields are required"});
    }
   if (!email.endsWith('@gmail.com')){
       return  res.status(400).json({error: "Email must be a valid gmail address"});
   } 
   try {
    const hased = await bcrypt.hash(password,10);
    await db.query('INSERT INTO users (name, lastname, email, password) VALUES($1,$2,$3,$4)', 
        [name, lastname, email, hased] 
    );
    res.json({message: "Signup Successful"});
   } catch (error) {
    res.status(400).json({error: "Username or email already exists"});
   }
};

export const login = async (req, res) =>{
    const {email, password}= req.body;
    if(!email || !password)
    return res.status(400).json({error: "Email and password are required"});
    if (!email.endsWith('@gmail.com'))
    return res.status(400).json({error: "Only @gmail.com emails are allowed"});
    const result = await db.query('SELECT * FROM users WHERE email=$1', [email]);
    if (result.rows.length === 0)
        return res.status(400).json({error: "Invalid Credentials"});
        const valid = await bcrypt.compare(password, result.rows[0].password);
        if(!valid)
            return res.status(400).json({error: "Invalid credentials"});
        const token = jwt.sign(
            {id: result.rows[0].id, email: result.rows[0].email},
            process.env.JWT_SECRET,
            {expiresIn: "1hr"}
        );
        res.json({message: "Login Successful", token});
    };

 export const requestReset = async (req,res) => {
    const { email } = req.body;
    const result = await db.query('SELECT * FROM users WHERE email=$1',
    [email]);
    if (result.rows.length === 0 )
        return res.status(400).json({error: "Email not found"});
        const token = crypto.randomBytes(20).toString('hex');
        const expiry = new Date(Date.now() + 3500000 );
        await db.query(
            'UPDATE users SET reset_token=$1, reset_token_expiry=$2 WHERE email=$3',
            [token,expiry,email]
        );
        const resetLink = `${process.env.FRONTEND_URL}/reset-password/${token}`;
        await transporter.sendMail({
            to: email,
            subject: 'password Reset',
            html: `<p>Click <a href="${resetLink}">here</a> to reset your password </p>`
        });
        res.json({message: "Password reset link sent to your email"});
 };

 export const resetPassword = async (req,res) => {
    const {email, token, newPassword} = req.body;
    const result = await db.query(
        'SELECT reset_token, reset_token_expiry FROM users WHERE email=$1',
        [email]
    );
    const user = result.rows[0];
    if (
        user && 
        user.reset_token === token && 
        user.reset_token_expiry > new Date()
    ) {
        const hashed = await bcrypt.hash(newPassword, 10);
        await db.query(
            'UPDATE users SET password=$1, reset_token=NULL, reset_token_expiry=NULL WHERE email=$2',
            [hashed, email]
        );
        res.json({message: "password has been reset successfull."});
    } else {
        res.status(400).json({error: "Invalid or expired token"});
    }
 };

 export const profile = (req, res) =>{
    const auth = req.headers.authorization;
    if(!auth) return res.status(401).json({error: "no token  "});
    try {
        const decoded = jwt.verify(auth.split(" ")[0], process.env.JWT_SECRET);
        res.json({message: "profile data", user: decoded});
    } catch (error) {
        res.status(401).json({error: "Invalid token "});
    }
 };
