import { Router } from "express";
import * as tasks from "../controllers/taskController.js";

const router = Router();

router.get("/", tasks.getAll);
router.get("/:id", tasks.getOne);
router.post("/", tasks.create);
router.put("/:id", tasks.update);
router.delete("/:id", tasks.remove);

export default router;
