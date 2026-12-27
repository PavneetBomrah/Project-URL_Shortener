import mongoose from "mongoose";

const UserRouteSchema = new mongoose.Schema(
  {
    route: {
      type: String,
      unique: true,
    },
    destination: String,
    uses: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const UserRoute =
  mongoose.models.UserRoute || mongoose.model("UserRoute", UserRouteSchema);

export default UserRoute;
