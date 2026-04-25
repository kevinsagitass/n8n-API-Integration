import { prisma } from "../config/prisma.js";
import XLSX from "xlsx";
import { formatOrder } from "../utils/order.util.js";
import fs from "fs";

export const createRawData = async (file, order_start) => {
  let type = "ads";
  let orderStartFormatted = null;
  let orderEndFormatted = null;

  if (order_start) {
    if (order_start < 100) {
      if (file?.path) fs.unlinkSync(file.path);
      throw new Error(`Order number minimal 100`);
    }

    type = "raw";
    const formatted = formatOrder(order_start);

    const exists = await prisma.rawData.findFirst({
      where: { order_start: formatted },
    });

    if (exists) {
      if (file?.path) fs.unlinkSync(file.path);
      throw new Error(`Order number start ${formatted} sudah digunakan.`);
    }

    const workbook = XLSX.readFile(file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet).length;

    const maxRows = Math.min(rows, 50);

    orderStartFormatted = formatted;
    orderEndFormatted = formatOrder(Number(order_start) + maxRows - 1);

    const data = await prisma.rawData.create({
      data: {
        file_name: file.originalname,
        type,
        input_path: file.path,
        order_start: orderStartFormatted,
        order_end: orderEndFormatted,
      },
    });

    return {
      ...data,
      company_id: null,
      store_id: null,
    };
  }

  return await prisma.rawData.create({
    data: {
      file_name: file.originalname,
      type,
      input_path: file.path,
      order_start: orderStartFormatted,
      order_end: orderEndFormatted,
    },
    select: {
      id: true,
      type: true,
      order_start: true,
      order_end: true,
    },
  });
};
