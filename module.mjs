// @ts-check
import { appRoot } from "@prisma/composer";
import hellofastService from "./service.mjs";

export default appRoot("hellofast", ({ provision }) => {
  provision(hellofastService);
});
