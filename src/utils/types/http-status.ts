import type { HttpStatusCode } from "../../model/http.module.ts";

export const ok = async (data: any): Promise<HttpStatusCode> => {
  return { statusCode: 200, body: data, 

  };
}
export const noContent = async (): Promise<HttpStatusCode> => {
  return { statusCode: 204, body: null, 

  };
}
export const badRequest = async (): Promise<HttpStatusCode> => {
  return { statusCode: 400, body: null, 

  };
}
export const created = async (): Promise<HttpStatusCode> => {
  return { statusCode: 201, body: {
    message: "successful",
  }, 

  };
}