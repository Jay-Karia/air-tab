interface NavigatorUAData {
  readonly brands: Array<{ brand: string; version: string }>;
  readonly platform: string;
}

interface Navigator {
  readonly userAgentData?: NavigatorUAData;
}
