import * as service from "../services/rawData.service.js";
import { prisma } from "../config/prisma.js";
import fs from "fs";

export const upload = async (req, res) => {
  try {
    const data = await service.createRawData(req.file, req.body.order_start);

    res.status(201).json({
      success: true,
      message: "File imported successfully.",
      data,
    });
  } catch (err) {
    res.status(422).json({ success: false, message: err.message });
  }
};

export const list = async (req, res) => {
  const data = await prisma.rawData.findMany({
    select: {
      id: true,
      file_name: true,
      type: true,
      order_start: true,
      order_end: true,
      created_at: true,
    },
  });
  res.json({ success: true, data });
};

export const detail = async (req, res) => {
  const data = await prisma.rawData.findUnique({
    where: { id: Number(req.params.id) },
  });

  const result = {
    ...data,
    company_id: null,
    store_id: null,
  };

  res.json({ success: true, data: result });
};

export const remove = async (req, res) => {
  const data = await prisma.rawData.findUnique({
    where: { id: Number(req.params.id) },
  });

  if (data?.input_path) fs.unlinkSync(data.input_path);

  await prisma.rawData.delete({
    where: { id: Number(req.params.id) },
  });

  res.json({ success: true, message: "File deleted successfully." });
};

export const download = async (req, res) => {
  const data = await prisma.rawData.findUnique({
    where: { id: Number(req.params.id) },
  });

  res.download(data.input_path, data.file_name);
};

export const updateOutput = async (req, res) => {
  const data = await prisma.rawData.update({
    where: { id: Number(req.params.id) },
    data: { output_path: req.body.output_path },
    select: {
      id: true,
      output_path: true,
    },
  });

  res.json({
    success: true,
    message: "Output path updated.",
    data,
  });
};
