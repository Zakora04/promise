import express, { Request, Response, NextFunction } from "express";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  createdAt?: string;
  updatedAt?: string;
}

const app = express();
const port = 4000;
let users: User[] = [];


app.use(express.json());

app.get("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    return res
      .status(200)
      .json({ message: "Users fetched successfully", data: users });
  } catch (err) {
    next(err);
  }
});

app.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "All input fields required" });
    }

    // Check exists
    if (users.some((u) => u.email === email)) {
      return res.status(409).json({ message: "User already exists" });
    }

    const newUser: User = {
      id: users.length + 1,
      firstName,
      lastName,
      email,
      password,
    
    };
    users.push(newUser);

    return res
      .status(201)
      .json({ message: "User created successfully", data: newUser });
  } catch (err) {
    next(err);
  }
});

app.patch("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = users.find((e) => e.email === email);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (password) user.password = password;
    user.updatedAt = new Date().toISOString();

    return res
      .status(200)
      .json({ message: "User updated successfully", data: user });
  } catch (err) {
    next(err);
  }
});




app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
