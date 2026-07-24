import "dotenv/config";

import { app } from "./app.js";
import { connectDB } from "./db/index.js";

const PORT = process.env.PORT;

await connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log("Server is running on PORT: ", process.env.PORT);
    });
  })
  .catch((err) => {
    console.log("MONGO DB connection error: ", err);
  });
