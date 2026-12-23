import { defineCliConfig } from 'sanity/cli'
import { dataset, projectId } from './src/sanity/project'

export default defineCliConfig({
  api: { projectId, dataset },
  // `npm run typegen` reads the schema, then writes a type for every query in
  // src/sanity/lib/queries.ts. The output isn't committed: dev, check and
  // build each make it first.
  typegen: {
    path: './src/**/*.{ts,tsx,astro}',
    schema: 'schema.json',
    generates: './src/sanity/sanity.types.ts',
  },
})
