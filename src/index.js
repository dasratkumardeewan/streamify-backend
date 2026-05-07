import connect_DB from "./db/index.js";
import { app } from "./app.js";

connect_DB()
  .then(() => {
    app.listen(process.env.PORT || 3000, () => {
      console.log("App is listening on Port: ", process.env.PORT || 3000);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed! ERROR: ", error?.message);
  });
