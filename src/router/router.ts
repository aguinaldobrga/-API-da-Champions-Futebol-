import { Router } from "express";
import * as PlayerController from "../controllers/players.controller.ts";
import * as ClubsController from "../controllers/clubs.controller.ts";

const router = Router();

router.get("/players", PlayerController.listPlayers);
router.post("/players", PlayerController.createPlayer);

router.get("/players/:id", PlayerController.getPlayerById);
router.delete("/players/:id", PlayerController.deletePlayer);

router.patch("/players/:id", PlayerController.updatePlayer);

router.get("/clubs", ClubsController.getClubs);

export default router;