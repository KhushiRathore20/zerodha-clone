const { model } = require("mongoose");
const { positionsSchema } = require("../schemas/PositionsSchema");

const PositionModel = model("Position", positionsSchema);

module.exports = { PositionModel };