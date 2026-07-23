import type { PlayerModel } from "../model/player.module.ts";
import type { StatisticsModel } from "../model/statistics.module.ts";


const database : PlayerModel[] =[
  { 
    "id": 1, 
        "name": "Lionel Messi", 
    "club": "Inter Miami", 
    "nationality": "Argentina", 
    "position": "Forward", 
    "statistics": { 
      "Overall": 93, 
      "Pace": 80, 
      "Shooting": 92, 
      "Passing": 91, 
      "Dribbling": 95, 
      "Defending": 34, 
      "Physical": 65 
    } 
  }, 
  { 
    "id": 2, 
    "name": "Cristiano Ronaldo", 
    "club": "Al Nassr", 
    "nationality": "Portugal", 
    "position": "Forward", 
    "statistics": { 
      "Overall": 88, 
      "Pace": 81, 
      "Shooting": 92, 
      "Passing": 78, 
      "Dribbling": 84, 
      "Defending": 34, 
      "Physical": 75 
    } 
  },
    {
    "id": 3,
    "name": "Kylian Mbappé",
    "club": "Real Madrid",
    "nationality": "France",
    "position": "Forward",
    "statistics": {
      "Overall": 92,
      "Pace": 97,
      "Shooting": 90,
      "Passing": 81,
      "Dribbling": 92,
      "Defending": 36,
      "Physical": 78
    }
  },
  {
    "id": 4,
    "name": "Erling Haaland",
    "club": "Manchester City",
    "nationality": "Norway",
    "position": "Forward",
    "statistics": {
      "Overall": 91,
      "Pace": 88,
      "Shooting": 94,
      "Passing": 70,
      "Dribbling": 81,
      "Defending": 45,
      "Physical": 90
    }
  },
  {
    "id": 5,
    "name": "Vinícius Júnior",
    "club": "Real Madrid",
    "nationality": "Brazil",
    "position": "Forward",
    "statistics": {
      "Overall": 90,
      "Pace": 95,
      "Shooting": 84,
      "Passing": 81,
      "Dribbling": 92,
      "Defending": 29,
      "Physical": 69
    }
  },
  {
    "id": 6,
    "name": "Jude Bellingham",
    "club": "Real Madrid",
    "nationality": "England",
    "position": "Midfielder",
    "statistics": {
      "Overall": 90,
      "Pace": 80,
      "Shooting": 83,
      "Passing": 86,
      "Dribbling": 88,
      "Defending": 78,
      "Physical": 84
    }
  },
  {
    "id": 7,
    "name": "Kevin De Bruyne",
    "club": "Manchester City",
    "nationality": "Belgium",
    "position": "Midfielder",
    "statistics": {
      "Overall": 91,
      "Pace": 74,
      "Shooting": 86,
      "Passing": 94,
      "Dribbling": 87,
      "Defending": 65,
      "Physical": 78
    }
  },
  {
    "id": 8,
    "name": "Harry Kane",
    "club": "Bayern Munich",
    "nationality": "England",
    "position": "Forward",
    "statistics": {
      "Overall": 90,
      "Pace": 69,
      "Shooting": 93,
      "Passing": 84,
      "Dribbling": 83,
      "Defending": 49,
      "Physical": 82
    }
  },
  {
    "id": 9,
    "name": "Lautaro Martínez",
    "club": "Inter Milan",
    "nationality": "Argentina",
    "position": "Forward",
    "statistics": {
      "Overall": 89,
      "Pace": 83,
      "Shooting": 89,
      "Passing": 75,
      "Dribbling": 86,
      "Defending": 45,
      "Physical": 82
    }
  },
  {
    "id": 10,
    "name": "Mohamed Salah",
    "club": "Liverpool",
    "nationality": "Egypt",
    "position": "Forward",
    "statistics": {
      "Overall": 90,
      "Pace": 89,
      "Shooting": 88,
      "Passing": 82,
      "Dribbling": 89,
      "Defending": 45,
      "Physical": 76
    }
  },
  {
    "id": 11,
    "name": "Robert Lewandowski",
    "club": "Barcelona",
    "nationality": "Poland",
    "position": "Forward",
    "statistics": {
      "Overall": 89,
      "Pace": 75,
      "Shooting": 91,
      "Passing": 79,
      "Dribbling": 85,
      "Defending": 44,
      "Physical": 84
    }
  }
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const createPlayer = async (player: PlayerModel): Promise<void> => {
  database.push(player);
};

export const deletePlayerById = async (id: number): Promise<boolean> => {
  const index = database.findIndex((player) => player.id === id);

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }

  return false; 
};

export const updatePlayerById = async (id: number, statistics: StatisticsModel): Promise<PlayerModel | undefined> => {
  const playerIndex = database.findIndex((player) => player.id === id);

  if (playerIndex === -1) {
    return undefined;
  }

  const player = database[playerIndex];

  if (!player || !statistics) {
    return undefined;
  }

  player.statistics = statistics;

  return player;
};


