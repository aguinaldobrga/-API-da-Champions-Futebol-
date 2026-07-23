import {type Request, type Response} from "express";
import * as ClubsService  from "../services/clubs-services.ts";

export const getClubs = async (req: Request, res: Response) => {
  const response = await ClubsService.listClubsService();

  res.status(response.statusCode).json(response.body);
};