import * as entriesService from "../services/entriesService.js";

export const index = async (req, res) => {
  const entries = await entriesService.listEntriesForAdmin();
  res.status(200).json(entries);
};
