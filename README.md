# Payload CMS $exists Array Query Bug Reproduction

This is a minimal reproduction case for a bug in Payload CMS where using `$exists: true` (or `exists: true` in Payload's query syntax) on an array field causes an error.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Start MongoDB using Docker:
```bash
npm run up
```

This will start a MongoDB container using Docker Compose. The database will be available at `mongodb://localhost:27017/payload-exists-error`.

4. Run the reproduction script:
```bash
npm run reproduce
```

## Database Management

- **Start MongoDB**: `npm run up` or `npm run db:up`
- **Stop MongoDB**: `npm run down` or `npm run db:down`
- **View MongoDB logs**: `npm run db:logs`

The MongoDB container uses a named volume, so data persists between container restarts. To completely reset the database, stop the container and remove the volume:
```bash
npm run down
docker volume rm payload-exists-error_mongodb_data
```

## What This Reproduces

The script:
1. Creates test documents with different array field states:
   - Document with tags array containing items
   - Document without tags field
   - Document with empty tags array

2. Attempts to query using `$exists: true` on the `tags` array field:
```typescript
await payload.find({
  collection: 'test-items',
  where: {
    tags: {
      exists: true,
    },
  },
})
```

3. Also tests `$exists: false` to see if the issue is specific to `true` or affects both.

## Expected Behavior

The query should return documents where the `tags` field exists (regardless of whether it's empty or contains items).

## Actual Behavior

The query throws an error (details will be shown when you run the reproduction script).

## Collection Structure

The test collection `test-items` has:
- `title` (text, required)
- `tags` (array of objects with `tag` text field)
- `categories` (array of objects with `category` text field)

