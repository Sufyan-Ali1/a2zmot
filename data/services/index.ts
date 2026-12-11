import { fullServiceData } from "./full-service";
import { interimServiceData } from "./interim-service";
import { computerDiagnosticsData } from "./computer-diagnostics";
import { engineDiagnosticsData } from "./engine-diagnostics";
import { engineOilChangeData } from "./engine-oil-change";
import { clutchGearboxData } from "./clutch-gearbox";
import { suspensionData } from "./suspension";
import { brakesData } from "./brakes";
import { exhaustData } from "./exhaust";
import { wheelTyresData } from "./wheel-tyres";
import { batteriesData } from "./batteries";
import { cambeltData } from "./cambelt";
import type { ServiceDetailData } from "./types";

export const serviceDetailsData: readonly ServiceDetailData[] = [
  fullServiceData,
  interimServiceData,
  computerDiagnosticsData,
  engineDiagnosticsData,
  engineOilChangeData,
  clutchGearboxData,
  suspensionData,
  brakesData,
  exhaustData,
  wheelTyresData,
  batteriesData,
  cambeltData,
];

export function getServiceDetails(slug: string) {
  return serviceDetailsData.find((service) => service.slug === slug);
}
