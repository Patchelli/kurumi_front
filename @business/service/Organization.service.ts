import { clientRequest } from "./base/httpHandler.service";

const reset = () => clientRequest<boolean>({ url: "Organization/reset", method: "post" });

export const organizationService = { reset };
