import "dotenv/config";
import app           from "./app.js";
import { connectDB } from "./config/db.js";
import { warmUp }    from "./services/pricePlan.service.js";

const PORT = process.env.PORT || 3000;

// 1. Connect to MongoDB
await connectDB();

// 2. Load all pricing plans into memory before accepting traffic.
//    After this, /calculate reads only from memory — no DB on the hot path.
await warmUp();

// 3. Start accepting requests
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});