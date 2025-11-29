const employee = [
  {
    id: 3,
    name: "Aarav Singh",
    email: "e@e.com",
    password: "123",
    tasks: [
      {
        title: "Update Product List",
        description: "Add new pet t-shirts to the store catalog.",
        date: "2025-11-25",
        category: "Product Management",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Check Inventory",
        description: "Verify stock availability for dog and cat shirts.",
        date: "2025-11-26",
        category: "Inventory",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
    ],
    taskCount: { total: 2, active: 1, newTask: 1, completed: 1, failed: 0 },
  },
  {
    id: 4,
    name: "Riya Sharma",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Reply to Customer Emails",
        description: "Respond to all pending customer queries.",
        date: "2025-11-25",
        category: "Customer Support",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Order Verification",
        description: "Cross-check all cash-on-delivery orders.",
        date: "2025-11-26",
        category: "Orders",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
    taskCount: { total: 2, active: 1, newTask: 1, completed: 0, failed: 1 },
  },
  {
    id: 5,
    name: "Kabir Mehta",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Upload Banner Images",
        description: "Add new home page promotional banners.",
        date: "2025-11-25",
        category: "Marketing",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { total: 1, active: 1, newTask: 1, completed: 0, failed: 0 },
  },
  {
    id: 6,
    name: "Ishita Verma",
    email: "employee6@example.com",
    password: "123",
    tasks: [
      {
        title: "Print Order Labels",
        description: "Generate shipping labels for today's orders.",
        date: "2025-11-25",
        category: "Shipping",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { total: 1, active: 0, newTask: 1, completed: 0, failed: 0 },
  },
  {
    id: 7,
    name: "Rohan Patel",
    email: "employee7@example.com",
    password: "123",
    tasks: [
      {
        title: "Review Return Requests",
        description: "Check all pending return/refund requests.",
        date: "2025-11-26",
        category: "Orders",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { total: 1, active: 1, newTask: 0, completed: 0, failed: 0 },
  },
  {
    id: 8,
    name: "Saanvi Kapoor",
    email: "employee8@example.com",
    password: "123",
    tasks: [
      {
        title: "Design New T-Shirt Templates",
        description: "Create 3 modern dog & cat t-shirt designs.",
        date: "2025-11-27",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { total: 1, active: 1, newTask: 1, completed: 0, failed: 0 },
  },
  {
    id: 9,
    name: "Arjun Nair",
    email: "employee9@example.com",
    password: "123",
    tasks: [
      {
        title: "Optimize Website Speed",
        description: "Fix slow loading issues on the homepage.",
        date: "2025-11-27",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { total: 1, active: 1, newTask: 0, completed: 0, failed: 0 },
  },
  {
    id: 10,
    name: "Megha Gupta",
    email: "employee10@example.com",
    password: "123",
    tasks: [
      {
        title: "Prepare Monthly Sales Report",
        description: "Create a detailed sales report for November.",
        date: "2025-11-30",
        category: "Reporting",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { total: 1, active: 0, newTask: 1, completed: 0, failed: 0 },
  },
];

const admin = [{ id: 1, email: "admin@example.com", password: "123" }];

export const setLoaclStorage = () => {
  localStorage.setItem("employee", JSON.stringify(employee));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLoaclStorage = () => {
  const employee = JSON.parse(localStorage.getItem("employee"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  return { employee, admin };
};
