import { prisma } from "../../../lib/prisma";
import { validateNotice } from "../../../lib/validateNotice";

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      // Urgent-first ordering is done here, in the Prisma query, not in the
      // browser. Priority is declared Normal-then-Urgent in schema.prisma,
      // so a native MySQL enum sorts Urgent above Normal when ordered desc.
      const notices = await prisma.notice.findMany({
        orderBy: [{ priority: "desc" }, { publishDate: "desc" }],
      });
      return res.status(200).json(notices);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch notices." });
    }
  }

  if (req.method === "POST") {
    const result = validateNotice(req.body || {});
    if (!result.valid) {
      return res.status(400).json({ errors: result.errors });
    }

    try {
      const notice = await prisma.notice.create({ data: result.data });
      return res.status(201).json(notice);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to create notice." });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed.` });
}
