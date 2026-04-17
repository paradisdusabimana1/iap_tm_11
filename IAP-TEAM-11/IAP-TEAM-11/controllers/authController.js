import fs from 'fs';

//  LOGIN
export const login = (req, res) => {
    const { name, password } = req.body;

    const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

    const user = users.find((u) => u.name === name);

    if (!user) {
        return res.status(404).json({ message: "user not found" });
    }

    if (user.password !== password) {
        return res.status(400).json({ message: "invalid password" });
    }

    res.json({
        message: "login successful",
        user,
    });
    res.redirect('/home');
};

//  SIGNUP
export const signup = (req, res) => {
    const { name, password } = req.body;

    const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

    const existingUser = users.find((u) => u.name === name);

    if (existingUser) {
        return res.status(400).json({ message: "user already exists" });
    }

    const newUser = { name, password };

    users.push(newUser);

    fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));

    res.status(201).json({
        message: "signup successful",
        user: newUser,
    });
     res.redirect('/login');
};