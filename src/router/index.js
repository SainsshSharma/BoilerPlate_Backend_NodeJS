import { Router } from "express";
const router = Router();


import { sampleRouter } from "./sampleRouter.js";
router.use("/sample/",sampleRouter)

export default router;
