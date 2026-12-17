export type Page = "main" | "connect-device"
export type PairingState = "not-connected" | "connected"
export type DeviceDetails = {
  browser?: string
  os?: string
}
export type CheckServerResponse = {
  connected: boolean
  browserName?: string
  osName?: string
}
