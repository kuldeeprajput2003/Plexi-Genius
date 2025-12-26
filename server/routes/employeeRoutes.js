const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/emloyeeController");

router.use(auth);
router.post("/", controller.createEmployee);
router.get("/", controller.getEmployees);
router.put("/:id", controller.updateEmployee);
router.delete("/:id", controller.deleteEmployee);

module.exports = router;
