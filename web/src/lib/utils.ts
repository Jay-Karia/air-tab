/// <reference types="chrome" />
/// <reference types="user-agent-data-types" />

export { cn } from "cn";

export type BrowserName = "Chrome" | "Edge" | "Firefox" | "Safari" | "Opera" | "Unknown";
export type OsName = "Windows" | "macOS" | "Linux" | "Android" | "iOS" | "Unknown";

export interface EnvInfo {
  browserName: BrowserName;
  osName: OsName;
}

export function getEnvInfo(ua: string = navigator.userAgent): EnvInfo {
  let browser: BrowserName = "Unknown";
  if (/Edg\//.test(ua)) browser = "Edge";
  else if (/OPR\//.test(ua)) browser = "Opera";
  else if (/Firefox\/|FxiOS\//.test(ua)) browser = "Firefox";
  else if (/Chrome\/|CriOS\//.test(ua)) browser = "Chrome";
  else if (/Safari\//.test(ua)) browser = "Safari";

  let os: OsName = "Unknown";
  if (/Android/.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/.test(ua)) os = "iOS";
  else if (/Windows/.test(ua)) os = "Windows";
  else if (/Mac OS X|Macintosh/.test(ua)) os = "macOS";
  else if (/Linux|X11/.test(ua)) os = "Linux";

  return { browserName: browser, osName: os };
}
