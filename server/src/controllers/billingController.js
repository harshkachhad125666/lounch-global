import { createBillWithItems, getBills } from "../models/billingModel.js";

export const createBill = async (req, res, next) => {
  try {
    const bill = await createBillWithItems({
      customerName: req.body.customerName,
      gstRate: req.body.gstRate,
      items: req.body.items,
      userId: req.user.id
    });

    res.status(201).json(bill);
  } catch (error) {
    next(error);
  }
};

export const listBills = async (req, res, next) => {
  try {
    const bills = await getBills();
    res.json(bills);
  } catch (error) {
    next(error);
  }
};
