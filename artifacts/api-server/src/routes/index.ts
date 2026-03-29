import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import childrenRouter from "./children.js";
import screeningRouter from "./screening.js";
import awarenessRouter from "./awareness.js";
import institutionsRouter from "./institutions.js";
import testimonialsRouter from "./testimonials.js";
import braceletRouter from "./bracelet.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/children", childrenRouter);
router.use("/screening", screeningRouter);
router.use("/awareness", awarenessRouter);
router.use("/institutions", institutionsRouter);
router.use("/testimonials", testimonialsRouter);
router.use("/bracelet", braceletRouter);

export default router;
