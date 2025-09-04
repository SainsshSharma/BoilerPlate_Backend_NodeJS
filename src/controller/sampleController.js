import { ApiResponse, sendResponse } from "../../Utils/APIResponse.js";
import SampleServ from "../service/sampleService.js";

export async function getClientEvents(req, res) {

  const result = await SampleServ.getSampleService(req.body.event);
  sendResponse(res, new ApiResponse(200, result));
  
}
