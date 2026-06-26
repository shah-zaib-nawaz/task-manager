import { config } from "dotenv";
config({ path: ".env.local" });
import { getProjects } from "./db/queries";

async function main() {
  const projects = await getProjects();
  console.log("Projects found:", projects);
}

main();
