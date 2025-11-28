import fs from "fs/promises"
import path  from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, '../data.json');



export const FindId= async(req,res,next)=>{
    try{
const ID = req.params.id
if(!ID){
return res.status(404).json({msg:'user ID is required'})
}
const data = await fs.readFile(dataPath,'utf-8')
const users = JSON.parse(data)
const user= users.find(u=>u.id === Number(ID))

if(!user){
return res.status(404).json({msg:'user not found'})
}
req.user= user 
next();
    }
    catch(err){
        res.status(500).json({ msg: "Server error in midd", error: err });

    }

}