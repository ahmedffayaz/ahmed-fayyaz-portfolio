import mongoose from "mongoose";
import { Portfolio } from "../models/Portfolio.js";

export async function getPortfolio(_request, response, next) {
  if (mongoose.connection.readyState !== 1) {
    response.set("Cache-Control", "no-store");
    return response.status(503).json({ message: "Portfolio database is unavailable." });
  }

  try {
    const portfolio = await Portfolio.findOne({ key: "main" })
      .select("-__v -key")
      .lean();

    if (!portfolio) {
      response.set("Cache-Control", "no-store");
      return response.status(404).json({ message: "Portfolio content was not found in the database." });
    }

    response.set("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
    return response.json({ data: portfolio });
  } catch (error) {
    response.set("Cache-Control", "no-store");
    return next(error);
  }
}
