import { mapGleimVolume1 } from "@/data/cma-gleim-vol1-mapper";
import unit1 from "@/data/cma-gleim-2025-vol1-unit-1.json";
import unit2 from "@/data/cma-gleim-2025-vol1-unit-2.json";
import unit3 from "@/data/cma-gleim-2025-vol1-unit-3.json";
import unit4 from "@/data/cma-gleim-2025-vol1-unit-4.json";
import unit5 from "@/data/cma-gleim-2025-vol1-unit-5.json";
import unit6 from "@/data/cma-gleim-2025-vol1-unit-6.json";
import unit7 from "@/data/cma-gleim-2025-vol1-unit-7.json";
import unit8 from "@/data/cma-gleim-2025-vol1-unit-8.json";
import unit9 from "@/data/cma-gleim-2025-vol1-unit-9.json";
import unit10 from "@/data/cma-gleim-2025-vol1-unit-10.json";
export { hasCompleteArabic } from "@/data/cma-gleim-source.shared";

// Keep the legacy synchronous aggregate and the exact source-unit order.
export const CMA_GLEIM_2025_VOL1_QUESTIONS = [
  ...mapGleimVolume1(unit1),
  ...mapGleimVolume1(unit2),
  ...mapGleimVolume1(unit3),
  ...mapGleimVolume1(unit4),
  ...mapGleimVolume1(unit5),
  ...mapGleimVolume1(unit6),
  ...mapGleimVolume1(unit7),
  ...mapGleimVolume1(unit8),
  ...mapGleimVolume1(unit9),
  ...mapGleimVolume1(unit10),
];
