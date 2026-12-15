const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const webDir = path.join(root, 'www')

fs.rmSync(webDir, { recursive: true, force: true })
fs.mkdirSync(webDir, { recursive: true })

for (const file of ['index.html', 'manifest.json', 'service-worker.js', 'logo.png']) {
  fs.copyFileSync(path.join(root, file), path.join(webDir, file))
}
