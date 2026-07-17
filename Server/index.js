require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
const seedData = require("./utils/seeder");

const PORT = process.env.PORT || 5000;

// Connect to database
connectDB()
  .then(async () => {
    // Seed initial data if needed
   

    // Start server
    app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error(`Database startup failed: ${err.message}`);
    process.exit(1);
  });
