export const authenticate = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) return res.status(401).json({ message: "Unauthorized" });

  const token = header.split(" ")[1];

  if (token !== process.env.API_KEY)
    return res.status(401).json({ message: "Unauthorized" });

  next();
};
