import { defineCliConfig } from "sanity/cli";

const projectId = process.env.SANITY_PROJECT_ID || "o9s3c37w";

export default defineCliConfig({
  api: {
    projectId,
    dataset: "production",
  },
  studioHost: "prepadooacademy",
  deployment: {
    appId: "d7x3mbk6qe6ns5f9fwheocnv",
  },
});
