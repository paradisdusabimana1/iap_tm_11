//  import fs from 'fs'

//  export const Login=(req,res)=>{
//      const {name ,password}=req.body;
//     const users=JSON.parse(fs.readFileSync("./users.json","utf-8"));
//     const user=users.find((u)=>u.name===name&&u.password===password);

//      if (user){
//          return res.status(404).json({message:"user not found"});
//      }
//      if(user.password !==password){
//          return res.status(400).json({message:"invalid password"});
//      }
//      res.json({
//          message:"login successful",
//          user,
//      });
//  };

import fs from 'fs';

export const signup = (req, res) => {
    const { name, password } = req.body;


    const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

    
    const existingUser = users.find((u) => u.name === name);

    if (existingUser) {
        return res.status(400).json({ message: "user already exists" });
    }
const usedpassword=users.find((u)=>u.password === password);
if(usedpassword){
    return res.status(400).json({message:"this password have been used"});
}

    const newUser = {
        name,
        password
    };


    users.push(newUser);


    fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));

    res.status(201).json({
        message: "signup successful",
        user: newUser
    });
};


















