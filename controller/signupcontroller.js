import { signUp } from "../model/usersdbschema.js";
import jwt from "jsonwebtoken";

const createUserRecord = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await signUp.findOne({
            username
        });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "username already exist" });

        }

        const newUser = new signUp({ username, email, password });
        if (newUser) {
            await newUser.save();
            console.log("New record Created", newUser);
            return res.status(201).json({ success: true, message: "user registered successfully", uesr: newUser });
        }

    } catch (error) {
        console.log("Error in createLoginRecord:", error.message);
        res.status(500).json({ success: false, message: "SERVER error" })
    }
}

const getUserRecord = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await signUp.findOne({ username, password });
        if (user) {

            const token = jwt.sign(
               {
                ID:user._id,
                username:user.username,
               },
                process.env.JWT_SECRET,
            );
            console.log("token",token);
            return res.status(200).json({ success: true, message: "user Login successful", user: user,token:token })
        }
        else {
            return res.status(401).json({ success: false, message: "Invalid username or password" });
        }
    }
    catch (error) {
    return res.status(500).json({ success: false, message: "Server Error" });

}
}
export { createUserRecord, getUserRecord }