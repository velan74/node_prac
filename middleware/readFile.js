import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, '../data.json');

export const ReadUsers = async (req, res, next) => {
    try {
        const data = await fs.readFile(dataPath, "utf-8");
        req.users = JSON.parse(data); 
        req.dataPath = dataPath;        
        next();
    } catch (error) {
        res.status(500).json({ msg: "Unable to read user file", error });
    }
};
