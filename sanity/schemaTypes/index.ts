import { type SchemaTypeDefinition } from 'sanity'
import { post } from './post'
import { referenceProject } from './referenceProject'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [post, referenceProject],
}
