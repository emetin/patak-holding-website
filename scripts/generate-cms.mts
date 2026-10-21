import 'dotenv/config'
import config from '../src/payload.config.ts'
import { generateImportMap } from 'payload'
import { generateTypes } from 'payload/node'
const resolved = await config
await generateTypes(resolved)
await generateImportMap(resolved, { force: true, log: true })
