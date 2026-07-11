import dotenv from "dotenv";

import app from "./app.js";
import { mongoClient } from "./src/Config/database.js";

dotenv.config();
const port = process.env.PORT || 5010;

mongoClient();

app.listen(port, () => {
    console.log(`server running on http://localhost:${port}`);
});
