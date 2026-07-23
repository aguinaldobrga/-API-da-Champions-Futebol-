import * as HttpResponse from "../utils/types/http-status.ts";
import * as RepositoryClubs from "../repositories/clubs-repository.ts";

export const listClubsService = async () => {
  const data = await RepositoryClubs.findAllClubs();
  const response = HttpResponse.ok(data);

  return response;
};