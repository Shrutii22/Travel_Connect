const express = require("express");
const router = express.Router();

const { sendRequest, acceptRequest , getPendingRequests,
  getSentRequests,
  getConnections,rejectRequest} = require("../controllers/connectionController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/request/:userId", authMiddleware, sendRequest);
router.post("/reject/:requestId", authMiddleware, rejectRequest);

router.post("/accept/:requestId", authMiddleware, acceptRequest);
router.get("/requests", authMiddleware, getPendingRequests);
router.get("/sent", authMiddleware, getSentRequests);
router.get("/friends", authMiddleware, getConnections);



module.exports = router;