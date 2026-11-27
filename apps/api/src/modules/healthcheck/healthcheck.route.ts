import { HTTP_STATUS } from "@minidfs/helpers";
import express, { type Request, type Response } from "express";

const router = express.Router();

router.get("/healthcheck", (_req: Request, res: Response) => {
  return res.status(HTTP_STATUS.OK).json({
    message: "Everything in API is working fine.",
  });
});

export default router;
