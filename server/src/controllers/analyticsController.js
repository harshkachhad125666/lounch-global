import { getRevenueAnalytics, getSalesAnalytics, getSummaryAnalytics } from "../models/analyticsModel.js";

export const summary = async (req, res, next) => {
  try {
    const data = await getSummaryAnalytics();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const sales = async (req, res, next) => {
  try {
    const data = await getSalesAnalytics();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const revenue = async (req, res, next) => {
  try {
    const data = await getRevenueAnalytics();
    res.json(data);
  } catch (error) {
    next(error);
  }
};
