import mongoose from "mongoose";
import fs from "fs";
import path from "path";

// In-Memory & Local File-based DB Fallback for Sandbox Environment
const DATA_DIR = path.join(process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

const FILES = {
  PROJECTS: path.join(DATA_DIR, "projects.json"),
  MESSAGES: path.join(DATA_DIR, "messages.json"),
  USERS: path.join(DATA_DIR, "users.json"),
};

// Default Dummy Data
const defaultProjects = [
  {
    title: "Ennilam (Blockchain Land Registry)",
    description: "A secure, decentralized land registry system using Ethereum smart contracts to prevent land-grabbing and fraudulent transactions.",
    techStack: ["Solidity", "React", "Node.js", "Web3.js", "Ethereum"],
    githubLink: "https://github.com/example/ennilam-blockchain",
    liveLink: "https://ennilam-demo.example.com",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=600&auto=format&fit=crop",
    tags: ["Blockchain", "Web3", "Security"]
  },
  {
    title: "Foodshare (Food Donation Platform)",
    description: "A real-time connecting platform for restaurants and donors to share excess food with shelters and NGO communities, reducing waste.",
    techStack: ["React", "Express.js", "MongoDB", "Tailwind CSS", "Socket.io"],
    githubLink: "https://github.com/example/foodshare",
    liveLink: "https://foodshare-demo.example.com",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=600&auto=format&fit=crop",
    tags: ["NGO", "Express", "React", "Real-time"]
  },
  {
    title: "College Admission Portal",
    description: "A high-performance student registration, application, document verification, and merit-based admission portal with automated notifications.",
    techStack: ["React", "Node.js", "Mongoose", "Tailwind CSS", "Nodemailer"],
    githubLink: "https://github.com/example/college-admission-portal",
    liveLink: "https://admission-portal.example.com",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600&auto=format&fit=crop",
    tags: ["Education", "Admin Panel", "Documents"]
  },
  {
    title: "E-Commerce Website",
    description: "A fully optimized digital storefront featuring catalog search, interactive filters, interactive checkout shopping cart, and Stripe integration.",
    techStack: ["React", "Express.js", "MongoDB", "Redux", "Stripe API"],
    githubLink: "https://github.com/example/ecommerce-store",
    liveLink: "https://ecommerce-demo.example.com",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=600&auto=format&fit=crop",
    tags: ["E-Commerce", "Payments", "Redux"]
  }
];

// Ensure fallback JSON files have initial data
function initializeJsonFile(filePath: string, initialData: any) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(initialData, null, 2));
  }
}
initializeJsonFile(FILES.PROJECTS, defaultProjects.map((p, i) => ({ ...p, _id: `p-${i + 1}`, createdAt: new Date() })));
initializeJsonFile(FILES.MESSAGES, []);
initializeJsonFile(FILES.USERS, []);

// Connection Flag and initialization
export let isMongoConnected = false;

export async function connectDB() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.log("No MONGODB_URI found. Falling back to local files database in /data/ directory.");
    isMongoConnected = false;
    return;
  }
  try {
    mongoose.set("strictQuery", false);
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected successfully to:", mongoUri);
    isMongoConnected = true;

    // Check if Projects collection is empty, if so, seed it
    const ProjectMongoose = mongoose.model("Project");
    const count = await ProjectMongoose.countDocuments();
    if (count === 0) {
      await ProjectMongoose.insertMany(defaultProjects);
      console.log("Database seeded with default projects.");
    }
  } catch (err: any) {
    console.error("MongoDB connection failed:", err?.message || err);
    console.log("Falling back to local data directory storage.");
    isMongoConnected = false;
  }
}

// True Mongoose Schemas (Only declared if we use mongoose, but let's define them statically)
const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: [{ type: String }],
  githubLink: { type: String, default: "" },
  liveLink: { type: String, default: "" },
  image: { type: String, default: "" },
  tags: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

const MessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

// Define Mongoose Models inside conditional checks or statically
let ProjectMongooseModel: any;
let MessageMongooseModel: any;
let UserMongooseModel: any;

try {
  ProjectMongooseModel = mongoose.model("Project", ProjectSchema);
  MessageMongooseModel = mongoose.model("Message", MessageSchema);
  UserMongooseModel = mongoose.model("User", UserSchema);
} catch (e) {
  ProjectMongooseModel = mongoose.model("Project");
  MessageMongooseModel = mongoose.model("Message");
  UserMongooseModel = mongoose.model("User");
}

// Wrapper interface to unify operations between Mongoose and local JSON files
export const ProjectModel = {
  async find() {
    if (isMongoConnected) {
      return await ProjectMongooseModel.find().sort({ createdAt: -1 });
    } else {
      const data = JSON.parse(fs.readFileSync(FILES.PROJECTS, "utf-8"));
      return data;
    }
  },

  async findById(id: string) {
    if (isMongoConnected) {
      return await ProjectMongooseModel.findById(id);
    } else {
      const data = JSON.parse(fs.readFileSync(FILES.PROJECTS, "utf-8"));
      return data.find((item: any) => item._id === id);
    }
  },

  async create(payload: any) {
    if (isMongoConnected) {
      return await ProjectMongooseModel.create(payload);
    } else {
      const data = JSON.parse(fs.readFileSync(FILES.PROJECTS, "utf-8"));
      const newItem = {
        _id: `p-${Date.now()}`,
        ...payload,
        createdAt: new Date(),
      };
      data.unshift(newItem);
      fs.writeFileSync(FILES.PROJECTS, JSON.stringify(data, null, 2));
      return newItem;
    }
  },

  async findByIdAndUpdate(id: string, payload: any) {
    if (isMongoConnected) {
      return await ProjectMongooseModel.findByIdAndUpdate(id, payload, { new: true });
    } else {
      const data = JSON.parse(fs.readFileSync(FILES.PROJECTS, "utf-8"));
      const index = data.findIndex((item: any) => item._id === id);
      if (index !== -1) {
        data[index] = { ...data[index], ...payload };
        fs.writeFileSync(FILES.PROJECTS, JSON.stringify(data, null, 2));
        return data[index];
      }
      return null;
    }
  },

  async findByIdAndDelete(id: string) {
    if (isMongoConnected) {
      return await ProjectMongooseModel.findByIdAndDelete(id);
    } else {
      const data = JSON.parse(fs.readFileSync(FILES.PROJECTS, "utf-8"));
      const filtered = data.filter((item: any) => item._id !== id);
      fs.writeFileSync(FILES.PROJECTS, JSON.stringify(filtered, null, 2));
      return { success: true };
    }
  }
};

export const MessageModel = {
  async find() {
    if (isMongoConnected) {
      return await MessageMongooseModel.find().sort({ createdAt: -1 });
    } else {
      const data = JSON.parse(fs.readFileSync(FILES.MESSAGES, "utf-8"));
      return data;
    }
  },

  async create(payload: any) {
    if (isMongoConnected) {
      return await MessageMongooseModel.create(payload);
    } else {
      const data = JSON.parse(fs.readFileSync(FILES.MESSAGES, "utf-8"));
      const newItem = {
        _id: `m-${Date.now()}`,
        ...payload,
        createdAt: new Date(),
      };
      data.unshift(newItem);
      fs.writeFileSync(FILES.MESSAGES, JSON.stringify(data, null, 2));
      return newItem;
    }
  },

  async findByIdAndDelete(id: string) {
    if (isMongoConnected) {
      return await MessageMongooseModel.findByIdAndDelete(id);
    } else {
      const data = JSON.parse(fs.readFileSync(FILES.MESSAGES, "utf-8"));
      const filtered = data.filter((item: any) => item._id !== id);
      fs.writeFileSync(FILES.MESSAGES, JSON.stringify(filtered, null, 2));
      return { success: true };
    }
  }
};

export const UserModel = {
  async findOne(query: { username: string }) {
    if (isMongoConnected) {
      return await UserMongooseModel.findOne({ username: query.username });
    } else {
      const data = JSON.parse(fs.readFileSync(FILES.USERS, "utf-8"));
      return data.find((user: any) => user.username === query.username) || null;
    }
  },

  async create(payload: any) {
    if (isMongoConnected) {
      return await UserMongooseModel.create(payload);
    } else {
      const data = JSON.parse(fs.readFileSync(FILES.USERS, "utf-8"));
      const newUser = {
        _id: `u-${Date.now()}`,
        username: payload.username,
        password: payload.password,
      };
      data.push(newUser);
      fs.writeFileSync(FILES.USERS, JSON.stringify(data, null, 2));
      return newUser;
    }
  }
};
