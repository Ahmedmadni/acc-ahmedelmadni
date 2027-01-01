import { mapGleimVolume2 } from "@/data/cma-gleim-vol2-mapper";
import unit11 from "@/data/cma-gleim-2025-vol2-unit-11.json";
import unit12 from "@/data/cma-gleim-2025-vol2-unit-12.json";
import unit13 from "@/data/cma-gleim-2025-vol2-unit-13.json";
import unit14 from "@/data/cma-gleim-2025-vol2-unit-14.json";
import unit15 from "@/data/cma-gleim-2025-vol2-unit-15.json";
import unit16 from "@/data/cma-gleim-2025-vol2-unit-16.json";
import unit17 from "@/data/cma-gleim-2025-vol2-unit-17.json";
import unit18 from "@/data/cma-gleim-2025-vol2-unit-18.json";
import unit19 from "@/data/cma-gleim-2025-vol2-unit-19.json";
import unit20 from "@/data/cma-gleim-2025-vol2-unit-20.json";

// Keep the legacy synchronous aggregate and the exact source-unit order.
export const CMA_GLEIM_2025_VOL2_QUESTIONS = [
  ...mapGleimVolume2(unit11),
  ...mapGleimVolume2(unit12),
  ...mapGleimVolume2(unit13),
  ...mapGleimVolume2(unit14),
  ...mapGleimVolume2(unit15),
  ...mapGleimVolume2(unit16),
  ...mapGleimVolume2(unit17),
  ...mapGleimVolume2(unit18),
  ...mapGleimVolume2(unit19),
  ...mapGleimVolume2(unit20),
];
