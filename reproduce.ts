import { getPayload } from 'payload'
import config from './payload.config'
import dotenv from 'dotenv'

dotenv.config()

async function reproduce() {
  console.log('Setting up Payload...')
  const payload = await getPayload({ config })

  try {
    console.log('\n=== Creating test documents ===')
    
    // Create a document with tags array
    const docWithTags = await payload.create({
      collection: 'test-items',
      data: {
        title: 'Document with tags',
        tags: [
          { tag: 'tag1' },
          { tag: 'tag2' },
        ],
      },
    })
    console.log('Created document with tags:', docWithTags.id)

    // Create a document without tags array
    const docWithoutTags = await payload.create({
      collection: 'test-items',
      data: {
        title: 'Document without tags',
      },
    })
    console.log('Created document without tags:', docWithoutTags.id)

    // Create a document with empty tags array
    const docWithEmptyTags = await payload.create({
      collection: 'test-items',
      data: {
        title: 'Document with empty tags',
        tags: [],
      },
    })
    console.log('Created document with empty tags:', docWithEmptyTags.id)

    console.log('\n=== Testing $exists: true query on array field ===')
    
    try {
      // This is the problematic query - using $exists: true on an array field
      const result = await payload.find({
        collection: 'test-items',
        where: {
          tags: {
            exists: true,
          },
        },
      })
      
      console.log('Query succeeded! Found', result.docs.length, 'documents')
      console.log('Documents:', result.docs.map(d => ({ id: d.id, title: d.title, tags: d.tags })))
    } catch (error) {
      console.error('\n❌ ERROR REPRODUCED:')
      console.error('Error type:', error.constructor.name)
      console.error('Error message:', error.message)
      console.error('Stack trace:', error.stack)
    }

    console.log('\n=== Testing $exists: false query on array field ===')
    
    try {
      const result = await payload.find({
        collection: 'test-items',
        where: {
          tags: {
            exists: false,
          },
        },
      })
      
      console.log('Query succeeded! Found', result.docs.length, 'documents')
      console.log('Documents:', result.docs.map(d => ({ id: d.id, title: d.title, tags: d.tags })))
    } catch (error) {
      console.error('\n❌ ERROR REPRODUCED:')
      console.error('Error type:', error.constructor.name)
      console.error('Error message:', error.message)
      console.error('Stack trace:', error.stack)
    }

    console.log('\n=== Testing normal query (for comparison) ===')
    
    try {
      const result = await payload.find({
        collection: 'test-items',
      })
      
      console.log('Query succeeded! Found', result.docs.length, 'documents')
    } catch (error) {
      console.error('Unexpected error:', error.message)
    }

  } catch (error) {
    console.error('Fatal error:', error)
  } finally {
    process.exit(0)
  }
}

reproduce()

