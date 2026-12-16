// server.js - Main backend file for Okebo Restaurant

import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import pool from "./config/db.js";
import session from "express-session";
import MySQLStoreFactory from "express-mysql-session";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
//  The session store: where session data is saved, in MySQL.
//    The values come from .env, so no password is written in the code.
const MySQLStore = MySQLStoreFactory(session);

const sessionStore = new MySQLStore({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  createDatabaseTable: true, // creates the "sessions" table if it doesn't exist
});

// 4. The session middleware, using that store
app.use(
  session({
    key: "okebo_sid", // the cookie's name (logout must use the same name)
    secret: process.env.SESSION_SECRET, // signs the cookie
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true, // browser JavaScript can't read the cookie
      secure: false, // false because we use http://localhost; use true with HTTPS in production
      sameSite: "lax",
      maxAge: 1000 * 60 * 60, // one hour
    },
  }),
);

// --------------------------------------------------
// ADMIN AUTHORIZATION MIDDLEWARE
// --------------------------------------------------

// Only signed-in administrators can continue.
function requireAdmin(req, res, next) {
  // Check whether someone is signed in.
  if (!req.session || !req.session.user) {
    return res.status(401).json({
      message: "Please sign in to continue.",
    });
  }

  // Check whether the signed-in user is an administrator.
  if (req.session.user.role !== "admin") {
    return res.status(403).json({
      message: "You are not authorized to perform this action.",
    });
  }

  // The user is an administrator. Continue to the route.
  next();
}

// --------------------------------------------------
// ADMIN DASHBOARD
// --------------------------------------------------

// GET: Retrieve dashboard statistics.
app.get("/api/admin/dashboard", requireAdmin, async (req, res) => {
  try {
    // Count all orders.
    const [orders] = await pool.execute("SELECT COUNT(*) AS total FROM orders");

    // Count all reservations.
    const [reservations] = await pool.execute(
      "SELECT COUNT(*) AS total FROM reservations",
    );

    // Count all menu items, including unavailable ones.
    const [menuItems] = await pool.execute(
      "SELECT COUNT(*) AS total FROM menu_items",
    );

    // Count orders that are still pending.
    const [pendingOrders] = await pool.execute(
      "SELECT COUNT(*) AS total FROM orders WHERE status = 'pending'",
    );

    // Retrieve the next five upcoming reservations.
    const [upcomingReservations] = await pool.execute(
      `SELECT *
        FROM reservations
        WHERE reservation_date >= CURDATE()
        AND status IN ('pending', 'confirmed')
        ORDER BY reservation_date, reservation_time
        LIMIT 5`,
    );

    res.json({
      totalOrders: orders[0].total,
      totalReservations: reservations[0].total,
      totalMenuItems: menuItems[0].total,
      pendingOrders: pendingOrders[0].total,
      upcomingReservations,
    });
  } catch (error) {
    console.error("Dashboard error:", error);

    res.status(500).json({
      message: "Could not retrieve dashboard information.",
    });
  }
});

// --------------------------------------------------
// HELPER FUNCTIONS
// --------------------------------------------------

// Convert menu information from MySQL into the format
// expected by the React frontend.
function formatMenuItem(item) {
  return {
    ...item,
    id: item.menu_item_id,
    ingredients:
      typeof item.ingredients === "string"
        ? JSON.parse(item.ingredients)
        : item.ingredients || [],
    dietary:
      typeof item.dietary_info === "string"
        ? JSON.parse(item.dietary_info)
        : item.dietary_info || [],
    price: Number(item.price),
    available: Boolean(item.is_available),
  };
}

// --------------------------------------------------
// AI SENTIMENT ANALYSIS
// --------------------------------------------------

async function analyzeSentiment(reviewText) {
  // Send the customer review to the locally running Ollama model.
  const response = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "qwen3:8b",
      stream: false,
      format: "json",
      messages: [
        {
          role: "system",
          content: `You are a restaurant customer feedback analyst.
Analyse the customer's feedback and return valid JSON with exactly these fields:
{
  "overall_sentiment": "positive, negative, or neutral",
  "positive_points": ["positive feedback"],
  "negative_points": ["negative feedback"],
  "suggested_improvement": "a practical suggestion"
}
Classify the overall sentiment based on the customer's complete experience.
Return only the JSON object.`,
        },
        {
          role: "user",
          content: reviewText,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error("AI sentiment analysis failed.");
  }

  const data = await response.json();

  // Convert the AI's JSON response into a JavaScript object.
  return JSON.parse(data.message.content);
}

// --------------------------------------------------
// HOME ROUTE
// --------------------------------------------------

app.get("/", (req, res) => {
  res.send("Okebo Restaurant API is running!");
});

// --------------------------------------------------
// USER SIGNUP
// --------------------------------------------------

app.post("/api/signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check that the required fields were provided.
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({
        message: "Email and password must be text.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters.",
      });
    }

    // Check whether the email is already registered.
    const [existingUsers] = await pool.execute(
      "SELECT user_id FROM users WHERE email = ?",
      [email],
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        message: "This email is already registered.",
      });
    }

    // Hash the password before saving it.
    const passwordHash = await bcrypt.hash(password, 10);

    // Public signup always creates a customer account.
    const [result] = await pool.execute(
      "INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)",
      [email, passwordHash, "customer"],
    );

    res.status(201).json({
      message: "Account created successfully.",
      userId: result.insertId,
    });
  } catch (error) {
    console.error("Signup error:", error);

    res.status(500).json({
      message: "An error occurred during signup.",
    });
  }
});

// --------------------------------------------------
// USER SIGNIN
// --------------------------------------------------

app.post("/api/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    // Find the customer or admin using their email.
    const [users] = await pool.execute("SELECT * FROM users WHERE email = ?", [
      email,
    ]);

    if (users.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const user = users[0];

    // Compare the submitted password with the stored hash.
    const passwordMatches = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    // Create a fresh session after successful authentication.
    await new Promise((resolve, reject) => {
      req.session.regenerate((error) => {
        if (error) reject(error);
        else resolve();
      });
    });

    // Store the authenticated user's information in the session.
    req.session.user = {
      userId: user.user_id,
      email: user.email,
      role: user.role,
    };

    // Save the session in MySQL before responding.
    await new Promise((resolve, reject) => {
      req.session.save((error) => {
        if (error) reject(error);
        else resolve();
      });
    });

    res.json({
      message: "Signin successful.",
      user: req.session.user,
    });
  } catch (error) {
    console.error("Signin error:", error);

    res.status(500).json({
      message: "An error occurred during signin.",
    });
  }
});

// Check whether a user has an active session.
app.get("/api/profile", (req, res) => {
  // No session or no authenticated user.
  if (!req.session || !req.session.user) {
    return res.status(401).json({
      message: "Not authenticated.",
    });
  }

  // Return the authenticated user's information.
  res.json({
    user: req.session.user,
  });
});

// Ends the session: deletes it from MySQL and clears the browser's cookie
app.post("/api/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({ message: "Logout failed." });
    }

    // This name must match the "key" in your session options (okebo_sid)
    res.clearCookie("okebo_sid");
    res.json({ message: "Logout successful." });
  });
});

// --------------------------------------------------
// MENU ROUTES
// --------------------------------------------------

// GET: Retrieve available menu items.
app.get("/api/menu", async (req, res) => {
  try {
    const [items] = await pool.execute(
      "SELECT * FROM menu_items WHERE is_available = TRUE ORDER BY menu_item_id",
    );

    res.json(items.map(formatMenuItem));
  } catch (error) {
    console.error("Get menu error:", error);

    res.status(500).json({
      message: "Could not retrieve menu items.",
    });
  }
});

// GET: Retrieve all menu items, including unavailable ones.
app.get("/api/menu/all", requireAdmin, async (req, res) => {
  try {
    const [items] = await pool.execute(
      "SELECT * FROM menu_items ORDER BY menu_item_id",
    );

    res.json(items.map(formatMenuItem));
  } catch (error) {
    console.error("Get all menu error:", error);

    res.status(500).json({
      message: "Could not retrieve menu items.",
    });
  }
});

// POST: Add a new menu item.
app.post("/api/menu", requireAdmin, async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      ingredients,
      price,
      dietary,
      available,
    } = req.body;

    if (
      !name ||
      !category ||
      price === undefined ||
      !Array.isArray(ingredients) ||
      !Array.isArray(dietary) ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0
    ) {
      return res.status(400).json({
        message: "Please provide valid menu item information.",
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO menu_items
      (name, category, description, ingredients, price, dietary_info, is_available)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        category,
        description || "",
        JSON.stringify(ingredients),
        Number(price),
        JSON.stringify(dietary),
        available === undefined ? true : Boolean(available),
      ],
    );

    res.status(201).json({
      message: "Menu item added successfully.",
      menuItemId: result.insertId,
    });
  } catch (error) {
    console.error("Add menu item error:", error);

    res.status(500).json({
      message: "Could not add menu item.",
    });
  }
});

// PUT: Update an existing menu item.
app.put("/api/menu/:id", requireAdmin, async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      ingredients,
      price,
      dietary,
      available,
    } = req.body;

    if (
      !name ||
      !category ||
      price === undefined ||
      !Array.isArray(ingredients) ||
      !Array.isArray(dietary) ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0
    ) {
      return res.status(400).json({
        message: "Please provide valid menu item information.",
      });
    }

    const [result] = await pool.execute(
      `UPDATE menu_items
       SET name = ?, category = ?, description = ?,
           ingredients = ?, price = ?, dietary_info = ?,
           is_available = ?
       WHERE menu_item_id = ?`,
      [
        name,
        category,
        description || "",
        JSON.stringify(ingredients),
        Number(price),
        JSON.stringify(dietary),
        available === undefined ? true : Boolean(available),
        req.params.id,
      ],
    );

    if (result.affectedRows === 0) {
      const [existing] = await pool.execute(
        "SELECT menu_item_id FROM menu_items WHERE menu_item_id = ?",
        [req.params.id],
      );

      if (existing.length === 0) {
        return res.status(404).json({
          message: "Menu item not found.",
        });
      }
    }

    res.json({
      message: "Menu item updated successfully.",
    });
  } catch (error) {
    console.error("Update menu item error:", error);

    res.status(500).json({
      message: "Could not update menu item.",
    });
  }
});

// DELETE: Delete a menu item.
app.delete("/api/menu/:id", requireAdmin, async (req, res) => {
  try {
    const [result] = await pool.execute(
      "DELETE FROM menu_items WHERE menu_item_id = ?",
      [req.params.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Menu item not found.",
      });
    }

    res.json({
      message: "Menu item deleted successfully.",
    });
  } catch (error) {
    console.error("Delete menu item error:", error);

    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(409).json({
        message:
          "This item is already part of an order. Mark it unavailable instead.",
      });
    }

    res.status(500).json({
      message: "Could not delete menu item.",
    });
  }
});

// --------------------------------------------------
// REVIEW ROUTES
// --------------------------------------------------

// POST: Submit a customer review and analyse its sentiment.
app.post("/api/reviews", async (req, res) => {
  try {
    const { customer_name, customer_email, rating, review_text } = req.body;

    // Validate the submitted review.
    const numericRating = Number(rating);

    if (
      !customer_name?.trim() ||
      !customer_email?.trim() ||
      !Number.isInteger(numericRating) ||
      numericRating < 1 ||
      numericRating > 5 ||
      !review_text?.trim()
    ) {
      return res.status(400).json({
        message: "Please provide valid review information.",
      });
    }

    // Save the original review before calling the AI.
    const [result] = await pool.execute(
      `INSERT INTO reviews
        (customer_name, customer_email, rating, review_text)
        VALUES (?, ?, ?, ?)`,
      [
        customer_name.trim(),
        customer_email.trim(),
        numericRating,
        review_text.trim(),
      ],
    );

    const reviewId = result.insertId;

    try {
      // Ask Ollama to analyse the customer's review.
      const analysis = await analyzeSentiment(review_text.trim());

      const sentiment = analysis.overall_sentiment?.toLowerCase();

      // Make sure the AI returned an acceptable sentiment.
      if (
        !["positive", "negative", "neutral"].includes(sentiment) ||
        !Array.isArray(analysis.positive_points) ||
        !Array.isArray(analysis.negative_points) ||
        typeof analysis.suggested_improvement !== "string"
      ) {
        throw new Error("AI returned an invalid analysis.");
      }

      // Save the AI analysis in MySQL.
      await pool.execute(
        `UPDATE reviews
          SET overall_sentiment = ?,
              positive_points = ?,
              negative_points = ?,
              suggested_improvement = ?,
              analysis_status = 'completed'
          WHERE review_id = ?`,
        [
          sentiment,
          JSON.stringify(analysis.positive_points),
          JSON.stringify(analysis.negative_points),
          analysis.suggested_improvement,
          reviewId,
        ],
      );

      return res.status(201).json({
        message: "Review submitted and analysed successfully.",
        reviewId,
        analysisStatus: "completed",
        analysis,
      });
    } catch (aiError) {
      // The review remains saved even if AI analysis fails.
      console.error("Sentiment analysis error:", aiError);

      await pool.execute(
        "UPDATE reviews SET analysis_status = 'failed' WHERE review_id = ?",
        [reviewId],
      );

      return res.status(201).json({
        message: "Review saved, but AI analysis could not be completed.",
        reviewId,
        analysisStatus: "failed",
      });
    }
  } catch (error) {
    console.error("Submit review error:", error);

    res.status(500).json({
      message: "Could not submit your review.",
    });
  }
});

// GET: Retrieve all customer reviews (admin only).
app.get("/api/reviews", requireAdmin, async (req, res) => {
  try {
    const [reviews] = await pool.execute(
      `SELECT *
        FROM reviews
        ORDER BY created_at DESC`,
    );

    // Convert JSON columns into JavaScript arrays.
    const formattedReviews = reviews.map((review) => ({
      ...review,
      positive_points:
        typeof review.positive_points === "string"
          ? JSON.parse(review.positive_points)
          : review.positive_points || [],
      negative_points:
        typeof review.negative_points === "string"
          ? JSON.parse(review.negative_points)
          : review.negative_points || [],
    }));

    res.json(formattedReviews);
  } catch (error) {
    console.error("Get reviews error:", error);

    res.status(500).json({
      message: "Could not retrieve customer reviews.",
    });
  }
});

// --------------------------------------------------
// ORDER ROUTES
// --------------------------------------------------

// POST: Create a new order.

app.post("/api/orders", async (req, res) => {
  let connection;

  try {
    const {
      customer_name,
      customer_email,
      customer_phone,
      order_type,
      delivery_address,
      order_notes,
      items,
    } = req.body;

    // Get the signed-in user's ID from the session.
    // If the customer is a guest, userId will be null.
    const userId = req.session?.user?.userId ?? null;

    // Validate the customer's information and order details.
    if (
      !customer_name?.trim() ||
      !customer_email?.trim() ||
      !customer_phone?.trim() ||
      !["pickup", "delivery"].includes(order_type) ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide valid customer and order information.",
      });
    }

    // Delivery orders must have an address.
    if (order_type === "delivery" && !delivery_address?.trim()) {
      return res.status(400).json({
        message: "Delivery address is required.",
      });
    }

    connection = await pool.getConnection();

    // Start a transaction.
    await connection.beginTransaction();

    let totalAmount = 0;
    const orderItems = [];

    // Retrieve the actual prices from the database.
    for (const item of items) {
      const menuItemId = Number(item.menu_item_id);
      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(menuItemId) ||
        menuItemId < 1 ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        throw new Error("Each order item must have a valid ID and quantity.");
      }

      const [menuItems] = await connection.execute(
        `SELECT menu_item_id, price
         FROM menu_items
         WHERE menu_item_id = ? AND is_available = TRUE`,
        [menuItemId],
      );

      if (menuItems.length === 0) {
        throw new Error(`Menu item ${menuItemId} is not available.`);
      }

      const unitPrice = Number(menuItems[0].price);

      totalAmount += unitPrice * quantity;

      orderItems.push({
        menu_item_id: menuItemId,
        quantity,
        unit_price: unitPrice,
      });
    }

    // Save the main order, including customer contact details.
    const [orderResult] = await connection.execute(
      `INSERT INTO orders
       (user_id, customer_name, customer_email, customer_phone,
        order_type, delivery_address, order_notes, total_amount)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        customer_name.trim(),
        customer_email.trim(),
        customer_phone.trim(),
        order_type,
        order_type === "delivery" ? delivery_address.trim() : null,
        order_notes || null,
        totalAmount,
      ],
    );

    const orderId = orderResult.insertId;
    // Remember guest orders in the current browser session.
    if (!userId) {
      if (!req.session.guestOrderIds) {
        req.session.guestOrderIds = [];
      }

      req.session.guestOrderIds.push(orderId);
    }

    // Save each dish belonging to this order.
    for (const item of orderItems) {
      await connection.execute(
        `INSERT INTO order_items
         (order_id, menu_item_id, quantity, unit_price)
         VALUES (?, ?, ?, ?)`,
        [orderId, item.menu_item_id, item.quantity, item.unit_price],
      );
    }

    // Save everything together.
    await connection.commit();

    res.status(201).json({
      message: "Order placed successfully.",
      orderId,
      totalAmount,
    });
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Create order error:", error);

    res.status(error.statusCode || 400).json({
      message: error.message || "Could not place order.",
    });
  } finally {
    if (connection) {
      connection.release();
    }
  }
});

// GET: Retrieve all orders belonging to the signed-in customer.
app.get("/api/orders", async (req, res) => {
  try {
    // Make sure the customer is signed in.
    const userId = req.session?.user?.userId;

    if (!userId) {
      return res.status(401).json({
        message: "Please sign in to view your orders.",
      });
    }

    // Retrieve only this customer's orders.
    const [orders] = await pool.execute(
      `SELECT
        order_id,
        order_type,
        total_amount,
        status,
        created_at
       FROM orders
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [userId],
    );

    // Convert database amounts into JavaScript numbers.
    const customerOrders = orders.map((order) => ({
      ...order,
      total_amount: Number(order.total_amount),
    }));

    res.json(customerOrders);
  } catch (error) {
    console.error("Get customer orders error:", error);

    res.status(500).json({
      message: "Could not retrieve your orders.",
    });
  }
});

app.get("/api/orders/:id", async (req, res) => {
  try {
    // Find the requested order.
    const [orders] = await pool.execute(
      "SELECT * FROM orders WHERE order_id = ?",
      [req.params.id],
    );

    if (orders.length === 0) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    const order = orders[0];

    // Check who is requesting the order.
    const userId = req.session?.user?.userId;
    const isAdmin = req.session?.user?.role === "admin";

    // Check whether this guest placed the order in this session.
    const guestOrderIds = req.session?.guestOrderIds || [];

    const isOwner = userId && Number(order.user_id) === Number(userId);

    const isGuestOwner =
      order.user_id === null && guestOrderIds.includes(Number(order.order_id));

    // Only the owner, guest who placed the order, or an admin can access it.
    if (!isAdmin && !isOwner && !isGuestOwner) {
      return res.status(403).json({
        message: "You are not authorized to view this order.",
      });
    }

    // Retrieve the dishes belonging to this order.
    const [items] = await pool.execute(
      `SELECT oi.*, mi.name
       FROM order_items oi
       JOIN menu_items mi ON oi.menu_item_id = mi.menu_item_id
       WHERE oi.order_id = ?`,
      [req.params.id],
    );

    // Convert database numeric values into JavaScript numbers.
    order.total_amount = Number(order.total_amount);

    order.items = items.map((item) => ({
      ...item,
      unit_price: Number(item.unit_price),
    }));

    res.json(order);
  } catch (error) {
    console.error("Get order error:", error);

    res.status(500).json({
      message: "Could not retrieve order.",
    });
  }
});

// PUT: Update an order's status.
app.put("/api/orders/:id", requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "confirmed",
      "preparing",
      "ready",
      "delivered",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status.",
      });
    }

    const [result] = await pool.execute(
      "UPDATE orders SET status = ? WHERE order_id = ?",
      [status, req.params.id],
    );

    if (result.affectedRows === 0) {
      const [existing] = await pool.execute(
        "SELECT order_id FROM orders WHERE order_id = ?",
        [req.params.id],
      );

      if (existing.length === 0) {
        return res.status(404).json({
          message: "Order not found.",
        });
      }
    }

    res.json({
      message: "Order status updated successfully.",
    });
  } catch (error) {
    console.error("Update order error:", error);

    res.status(500).json({
      message: "Could not update order.",
    });
  }
});

// DELETE: Delete an order.
app.delete("/api/orders/:id", requireAdmin, async (req, res) => {
  try {
    const [result] = await pool.execute(
      "DELETE FROM orders WHERE order_id = ?",
      [req.params.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    res.json({
      message: "Order deleted successfully.",
    });
  } catch (error) {
    console.error("Delete order error:", error);

    res.status(500).json({
      message: "Could not delete order.",
    });
  }
});

// --------------------------------------------------
// RESERVATION ROUTES
// --------------------------------------------------

// POST: Create a reservation.
// Customers can submit a reservation without signing in.
app.post("/api/reservations", async (req, res) => {
  try {
    const {
      customer_name,
      email,
      phone,
      reservation_date,
      reservation_time,
      number_of_guests,
      occasion,
      special_request,
    } = req.body;

    // Get the logged-in user's ID from the session.
    // If the visitor is a guest, this will be null.
    const userId = req.session?.user?.userId ?? null;

    if (
      !customer_name ||
      !email ||
      !phone ||
      !reservation_date ||
      !reservation_time ||
      !number_of_guests
    ) {
      return res.status(400).json({
        message: "Please complete all required reservation fields.",
      });
    }

    const guests = Number(number_of_guests);

    if (!Number.isInteger(guests) || guests < 1 || guests > 50) {
      return res.status(400).json({
        message: "Number of guests must be between 1 and 50.",
      });
    }

    const allowedOccasions = ["dining", "birthday", "corporate", "other"];

    const selectedOccasion = occasion || "dining";

    if (!allowedOccasions.includes(selectedOccasion)) {
      return res.status(400).json({
        message: "Invalid reservation occasion.",
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO reservations
       (user_id, customer_name, email, phone, reservation_date,
        reservation_time, number_of_guests, occasion, special_request)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        customer_name,
        email,
        phone,
        reservation_date,
        reservation_time,
        guests,
        selectedOccasion,
        special_request || null,
      ],
    );

    res.status(201).json({
      message: "Reservation request submitted successfully.",
      reservationId: result.insertId,
    });
  } catch (error) {
    console.error("Create reservation error:", error);

    res.status(500).json({
      message: "Could not submit reservation.",
    });
  }
});

// GET: Retrieve all reservations.
app.get("/api/reservations", requireAdmin, async (req, res) => {
  try {
    const [reservations] = await pool.execute(
      "SELECT * FROM reservations ORDER BY reservation_date, reservation_time",
    );

    res.json(reservations);
  } catch (error) {
    console.error("Get reservations error:", error);

    res.status(500).json({
      message: "Could not retrieve reservations.",
    });
  }
});

// PUT: Update a reservation.
app.put("/api/reservations/:id", requireAdmin, async (req, res) => {
  try {
    const {
      customer_name,
      email,
      phone,
      reservation_date,
      reservation_time,
      number_of_guests,
      occasion,
      special_request,
      status,
    } = req.body;

    const allowedStatuses = ["pending", "confirmed", "cancelled"];

    if (
      !customer_name ||
      !email ||
      !phone ||
      !reservation_date ||
      !reservation_time ||
      !number_of_guests ||
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        message: "Please provide valid reservation information.",
      });
    }

    const [result] = await pool.execute(
      `UPDATE reservations
       SET customer_name = ?, email = ?, phone = ?,
           reservation_date = ?, reservation_time = ?,
           number_of_guests = ?, occasion = ?,
           special_request = ?, status = ?
       WHERE reservation_id = ?`,
      [
        customer_name,
        email,
        phone,
        reservation_date,
        reservation_time,
        number_of_guests,
        occasion || "dining",
        special_request || null,
        status,
        req.params.id,
      ],
    );

    if (result.affectedRows === 0) {
      const [existing] = await pool.execute(
        "SELECT reservation_id FROM reservations WHERE reservation_id = ?",
        [req.params.id],
      );

      if (existing.length === 0) {
        return res.status(404).json({
          message: "Reservation not found.",
        });
      }
    }

    res.json({
      message: "Reservation updated successfully.",
    });
  } catch (error) {
    console.error("Update reservation error:", error);

    res.status(500).json({
      message: "Could not update reservation.",
    });
  }
});

// DELETE: Delete a reservation.
app.delete("/api/reservations/:id", requireAdmin, async (req, res) => {
  try {
    const [result] = await pool.execute(
      "DELETE FROM reservations WHERE reservation_id = ?",
      [req.params.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Reservation not found.",
      });
    }

    res.json({
      message: "Reservation deleted successfully.",
    });
  } catch (error) {
    console.error("Delete reservation error:", error);

    res.status(500).json({
      message: "Could not delete reservation.",
    });
  }
});

// --------------------------------------------------
// START THE SERVER
// --------------------------------------------------

app.listen(PORT, () => {
  console.log(`Okebo Restaurant API is running on port ${PORT}`);
});
