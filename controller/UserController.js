import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, "../data.json");



export const getUser = (req, res) => {
    try {
        res.status(200).json({
            
            data: req.users
        });
    } catch (err) {
        res.status(500).json({ msg: err });
    }
};


export const createUser = async (req, res) => {
    try {
        const users = req.users;
        const newUser = req.body;

        const newId =
            users.length > 0 ? users[users.length - 1].id + 1 : 1;

        const userWithId = { id: newId, ...newUser };
        users.push(userWithId);

        await fs.writeFile(req.dataPath, JSON.stringify(users, null, 2));

        res.status(201).json({ msg: "User created successfully", data: userWithId });
    } catch (error) {
        res.status(500).json({ msg: `Error: ${error}` });
    }
};


export const userlogin = (req, res) => {
    try {
        const { email, password } = req.body;
        const users = req.users;

        if (!email || !password) {
            return res
                .status(400)
                .json({ msg: "Email and password are required" });
        }

        const user = users.find((u) => u.email === email);

        if (!user) {
            return res.status(404).json({ msg: "Email not found" });
        }

        if (user.password !== password) {
            return res.status(400).json({ msg: "Invalid password" });
        }

        return res.status(200).json({ msg: "Login successful", user });
    } catch (error) {
        return res.status(500).json({ msg: `Error: ${error}` });
    }
};



export const deleteUser = async (req, res) => {
    try {
        const users = req.users;
        const user = req.user; 

        const filtered = users.filter((u) => u.id !== user.id);

        await fs.writeFile(req.dataPath, JSON.stringify(filtered, null, 2));

        res.status(200).json({ msg: "User deleted successfully" });
    } catch (error) {
        return res.status(500).json({ msg: `Error: ${error}` });
    }
};



export const updateuser = async (req, res) => {
    try {
        const users = req.users;
        const user = req.user; 
        const newData = req.body;

        const updatedUsers = users.map((u) =>
            u.id === user.id ? { ...u, ...newData } : u
        );

        await fs.writeFile(req.dataPath, JSON.stringify(updatedUsers, null, 2));

        return res.status(200).json({ msg: "User updated successfully" });
    } catch (error) {
        return res.status(500).json({ msg: `Server error: ${error}` });
    }
};



export const UserByid = (req, res) => {
    try {
        const user = req.user;
        res.status(200).json({ msg: "User found", data: user });
    } catch (err) {
        res.status(500).json({ msg: err });
    }
};
