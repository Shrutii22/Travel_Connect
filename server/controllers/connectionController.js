const Connection = require("../models/Connection");

exports.sendRequest = async (req, res) => {

  try {

    const sender = req.user.id;
    const receiver = req.params.userId;

    // Check if user is trying to send request to themselves
    if (sender === receiver) {
      return res.status(400).json({ message: "You cannot send a connection request to yourself" });
    }

    // Check if a request already exists between these users
    const existingRequest = await Connection.findOne({
      $or: [
        { sender, receiver },
        { sender: receiver, receiver: sender }
      ],
      status: "pending"
    });

    if (existingRequest) {
      return res.status(400).json({ message: "A connection request already exists between you and this user" });
    }

    // Check if they are already connected
    const existingConnection = await Connection.findOne({
      $or: [
        { sender, receiver },
        { sender: receiver, receiver: sender }
      ],
      status: "accepted"
    });

    if (existingConnection) {
      return res.status(400).json({ message: "You are already connected to this user" });
    }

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