const os = require("os")
const { getDefaultConfig } = require("expo/metro-config")

const config = getDefaultConfig(__dirname)
const previous = config.server?.enhanceMiddleware

function lanAddresses() {
  const skip = /virtual|vethernet|wsl|hyper-v|docker|vbox|loopback|bluetooth|npcap|tunnel/i
  const found = []
  for (const [name, entries] of Object.entries(os.networkInterfaces())) {
    if (skip.test(name)) continue
    for (const entry of entries || []) {
      const ipv4 = entry.family === "IPv4" || entry.family === 4
      if (!ipv4 || entry.internal) continue
      found.push({ name, address: entry.address })
    }
  }
  const rank = (address) => (address.startsWith("192.168.") ? 0 : address.startsWith("10.") ? 1 : 2)
  found.sort((left, right) => rank(left.address) - rank(right.address) || left.name.localeCompare(right.name))
  return found
}

config.server.enhanceMiddleware = (middleware, server) => {
  const wrapped = previous ? previous(middleware, server) : middleware
  return (req, res, next) => {
    const path = (req.url || "").split("?")[0]
    if (path !== "/qrcode/host.json") return wrapped(req, res, next)
    res.setHeader("Content-Type", "application/json")
    res.end(JSON.stringify({ addresses: lanAddresses() }))
  }
}

module.exports = config
