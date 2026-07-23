import { type Request, type Response } from "express";
import * as PlayerService from "../services/players-services.ts";
import type { StatisticsModel } from "../model/statistics.module.ts";

export const listPlayers = async (req: Request, res: Response) => {
  const httpResponse = await PlayerService.listPlayersService();
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
  const id = Number(req.params.id as string);
  const httpResponse = await PlayerService.getPlayerByIdService(id);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const createPlayer = async (req: Request, res: Response) => {
  const bodyValue = req.body;
  const httpResponse = await PlayerService.createPlayerService(bodyValue);

  if (httpResponse) {
    res.status(httpResponse.statusCode).json(httpResponse.body);
  }
};

export const deletePlayer = async (req: Request, res: Response) => {
  const id = Number(req.params.id as string);
  const httpResponse = await PlayerService.deletePlayerService(id);
  
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updatePlayer = async (req: Request, res: Response) => {
  const id = Number(req.params.id as string);
  const bodyValue: StatisticsModel = req.body;

  const httpResponse = await PlayerService.updatePlayerService(id, bodyValue);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};