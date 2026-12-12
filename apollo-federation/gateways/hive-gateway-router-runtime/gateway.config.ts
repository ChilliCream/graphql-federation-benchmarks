import { defineConfig } from "@graphql-hive/gateway";
import { createUnifiedGraphHandler } from "@graphql-hive/router-runtime";

export const gatewayConfig = defineConfig({
  unifiedGraphHandler: createUnifiedGraphHandler({ entityReuse: true }),
  propagateHeaders: {
    fromClientToSubgraphs({ request }) {
      return {
        authorization: request.headers.get("authorization"),
      };
    },
  },
});
