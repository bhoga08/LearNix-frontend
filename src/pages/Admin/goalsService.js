
import axios from "axios";

// Future backend base URL
const API_BASE_URL = "https://my-project-nsjg.onrender.com/api/admin/goals";

// Demo data for frontend development
let demoGoals = [
  {
    _id: "G001",
    title: "Complete React Course",
    userName: "Rahul Sharma",
    description: "Complete React fundamentals, hooks and projects.",
    dueDate: "2027-01-15",
    status: "In Progress",
    priority: "High",
    createdAt: "2026-12-01"
  },
  {
    _id: "G002",
    title: "Learn JavaScript",
    userName: "Aman Kumar",
    description: "Learn JavaScript ES6 and advanced concepts.",
    dueDate: "2027-01-10",
    status: "Completed",
    priority: "Medium",
    createdAt: "2026-11-20"
  },
  {
    _id: "G003",
    title: "Build Portfolio Website",
    userName: "Priya Singh",
    description: "Create a responsive personal portfolio.",
    dueDate: "2027-01-20",
    status: "Pending",
    priority: "High",
    createdAt: "2026-12-05"
  },
  {
    _id: "G004",
    title: "Learn Node.js",
    userName: "Karan Verma",
    description: "Understand Express and REST API development.",
    dueDate: "2027-02-05",
    status: "In Progress",
    priority: "Medium",
    createdAt: "2026-12-07"
  },
  {
    _id: "G005",
    title: "Database Management",
    userName: "Simran Kaur",
    description: "Practice MongoDB queries and database design.",
    dueDate: "2027-01-25",
    status: "Pending",
    priority: "Low",
    createdAt: "2026-12-08"
  },
  {
    _id: "G006",
    title: "Complete CSS Projects",
    userName: "Arjun Singh",
    description: "Build responsive layouts using modern CSS.",
    dueDate: "2026-12-28",
    status: "Completed",
    priority: "Medium",
    createdAt: "2026-11-15"
  },
  {
    _id: "G007",
    title: "Learn MongoDB",
    userName: "Neha Sharma",
    description: "Learn collections, aggregation and CRUD operations.",
    dueDate: "2027-02-10",
    status: "In Progress",
    priority: "High",
    createdAt: "2026-12-09"
  },
  {
    _id: "G008",
    title: "Build MERN Application",
    userName: "Vikas Kumar",
    description: "Develop a complete application using MERN stack.",
    dueDate: "2027-03-01",
    status: "Pending",
    priority: "High",
    createdAt: "2026-12-10"
  }
];

// -------------------------------------
// DEMO MODE
// -------------------------------------

const USE_DEMO_DATA = true;

const wait = (ms = 200) =>
  new Promise(resolve => setTimeout(resolve, ms));

const clone = data => JSON.parse(JSON.stringify(data));

const generateId = () =>
  `G${Date.now()}${Math.floor(Math.random() * 1000)}`;

// -------------------------------------
// GET ALL GOALS
// -------------------------------------

export const getGoals = async () => {
  if (USE_DEMO_DATA) {
    await wait();
    return clone(demoGoals);
  }

  // Backend integration:
  // const response = await axios.get(API_BASE_URL, {
  //   withCredentials: true
  // });
  // return response.data.goals || [];

  return [];
};

// -------------------------------------
// CREATE GOAL
// -------------------------------------

export const createGoal = async goalData => {
  if (USE_DEMO_DATA) {
    await wait();

    const newGoal = {
      ...goalData,
      _id: generateId(),
      createdAt: new Date().toISOString().slice(0, 10)
    };

    demoGoals = [newGoal, ...demoGoals];

    return clone(newGoal);
  }

  // Backend integration:
  // const response = await axios.post(API_BASE_URL, goalData, {
  //   withCredentials: true
  // });
  // return response.data.goal;

  throw new Error("Backend API is not connected yet.");
};

// -------------------------------------
// UPDATE GOAL
// -------------------------------------

export const updateGoal = async (id, goalData) => {
  if (USE_DEMO_DATA) {
    await wait();

    demoGoals = demoGoals.map(goal =>
      goal._id === id
        ? { ...goal, ...goalData }
        : goal
    );

    return clone(demoGoals.find(goal => goal._id === id));
  }

  // Backend integration:
  // const response = await axios.put(`${API_BASE_URL}/${id}`, goalData, {
  //   withCredentials: true
  // });
  // return response.data.goal;

  throw new Error("Backend API is not connected yet.");
};

// -------------------------------------
// DELETE GOAL
// -------------------------------------

export const deleteGoal = async id => {
  if (USE_DEMO_DATA) {
    await wait();

    demoGoals = demoGoals.filter(goal => goal._id !== id);

    return true;
  }

  // Backend integration:
  // await axios.delete(`${API_BASE_URL}/${id}`, {
  //   withCredentials: true
  // });

  throw new Error("Backend API is not connected yet.");
};
