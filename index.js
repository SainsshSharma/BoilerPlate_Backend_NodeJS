import { config as dotenvConfig } from "dotenv";
import connectServer from "./app.js";
import { DB, DBConnect } from "./DB/DBConnection.js";
import logger from "./Utils/Logger.js";

dotenvConfig();

 function main() {
  return new Promise(async(res, rej) => {
    try {
      await DB.intialize();
      res(DB);
    } catch (err) {
      rej(err);
    }
  });
}

DBConnect()
  .then((e) => {
    logger.info("DB Connected Succesfully");
    main()
      .then(() => {
        connectServer();
      })
      .catch((err) => {
        logger.error("Error intializing the DB ", err);
        process.exit(2)
      });
  })
  .catch((e) => {
    logger.error("Error Connecting DB ", e);
    process.exit(1);
  });
