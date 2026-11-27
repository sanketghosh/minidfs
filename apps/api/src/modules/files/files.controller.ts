import { zodExpressValidator } from "@/middleware/zod-express-validator";
import { Router } from "express";
import z from "zod";

const router = Router();

const TestSchema = z.object({
  testName: z.string("Must be a string."),
  testEmail: z.email("Must be an email."),
});

router.post("/", zodExpressValidator(TestSchema), async (req, res) => {
  const {} = req.body;
});
