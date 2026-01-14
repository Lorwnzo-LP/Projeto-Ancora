import { Router } from "express";
import userRoutes from "../modules/users/user.routes";

const router = Router();

//Rota de health check
router.get("/health", (req, res, next) => {
    res.status(200).json({ status: "ok" });
    next()
});
router.use("/users", userRoutes);

router.get("/", (req, res) => {
    console.log("userRoutes =>", userRoutes)

    return res.status(200).json({ status: "ok" });
})
//Rotas de módulos (exemplo)
//router.use("/trainings", trainingRoutes);

export default router;