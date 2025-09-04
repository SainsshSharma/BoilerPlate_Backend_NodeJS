import { Router } from "express";
import { validate } from "../middleware/validator.js";
import { userRegistrationSchema } from "../middleware/zodSchema/UserSchema.js";
import { ApiResponse, sendResponse } from "../../Utils/APIResponse.js";
import asynHandler from "../../Utils/AsyncHandler.js";
import { eventSchema } from "../middleware/zodSchema/validation.js";
import { getClientEvents } from "../controller/sampleController.js";

const router = Router();

router.get(
  "/health-checkup",

  asynHandler(async (req, res) => {
    return sendResponse(
      res,
      new ApiResponse(200, null, "Everything is Working Fineee")
    );
  })
);

router.post(
  "/sample-api",
  validate(userRegistrationSchema),
  asynHandler(async (req, res) => {
    return sendResponse(res, new ApiResponse(200, req.body));
  })
);

router.post("/get-data",validate(eventSchema),asynHandler(getClientEvents))
export { router as sampleRouter};
