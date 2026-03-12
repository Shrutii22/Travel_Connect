const Connection = require("../models/Connection");

exports.sendRequest = async (req, res) => {

  try {

    const sender = req.user.id;
    const receiver = req.params.userId;

    const request = new Connection({
      sender,
      receiver
    });

    await request.save();

    res.json({ message: "Connection request sent" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

};
exports.acceptRequest = async (req, res) => {

  try {

    const requestId = req.params.requestId;

    const request = await Connection.findById(requestId);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.status = "accepted";

    await request.save();

    res.json({ message: "Connection accepted" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

};
exports.getPendingRequests = async (req, res) => {
  try {

    const requests = await Connection.find({
      receiver: req.user.id,
      status: "pending"
    }).populate("sender", "name email profilePicture location");

    res.json(requests);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.getSentRequests = async (req, res) => {
  try {

    const requests = await Connection.find({
      sender: req.user.id,
      status: "pending"
    }).populate("receiver", "name email profilePicture location");

    res.json(requests);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.getConnections = async (req, res) => {

  try {

    const connections = await Connection.find({
      status: "accepted",
      $or: [
        { sender: req.user.id },
        { receiver: req.user.id }
      ]
    })
    .populate("sender", "name email profilePicture location")
    .populate("receiver", "name email profilePicture location");

    res.json(connections);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

};
exports.rejectRequest = async (req, res) => {

  try {

    const request = await Connection.findById(req.params.requestId);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (request.receiver.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Connection.findByIdAndDelete(req.params.requestId);

    res.json({ message: "Connection request rejected" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

};