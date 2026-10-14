import { mkdir } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import path from 'node:path'
import { MongoMemoryReplSet } from 'mongodb-memory-server'
import 'dotenv/config'

const dataDir = path.resolve('.local/mongodb')
await mkdir(dataDir, { recursive: true })
process.env.MONGOMS_DOWNLOAD_DIR = path.resolve('.local/mongodb-binaries')
const mongo = await MongoMemoryReplSet.create({
  binary: { version: '7.0.14' },
  instanceOpts: [{ port: 27018, dbPath: dataDir, storageEngine: 'wiredTiger' }],
  replSet: { name: 'patak-local', count: 1, storageEngine: 'wiredTiger', ip: '127.0.0.1' },
})
console.log('Yerel MongoDB hazır. Veriler .local/mongodb klasöründe saklanır.')
const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '--hostname', '127.0.0.1'], {
  stdio: 'inherit',
  env: { ...process.env, DATABASE_URL: mongo.getUri('patak-website') },
})
let isStopping = false
async function stop() {
  if (isStopping) return
  isStopping = true
  child.kill()
  await mongo.stop()
}
process.on('SIGINT', stop)
process.on('SIGTERM', stop)
child.on('exit', async (code) => {
  await stop()
  process.exitCode = code ?? 0
})
