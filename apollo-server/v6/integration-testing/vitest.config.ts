import { defineConfig } from 'vitest/config';

// Vitest's default resolve conditions include `development`, which would load
// a second copy of `graphql` for the test file. Pin them to Node.js's own
// conditions instead; see "Testing with Vitest" in the Apollo Server 6
// migration guide.
const nodeConditions = ['node', 'module-sync'];

export default defineConfig({
  resolve: { conditions: nodeConditions },
  ssr: {
    resolve: {
      conditions: nodeConditions,
      externalConditions: nodeConditions,
    },
  },
});
