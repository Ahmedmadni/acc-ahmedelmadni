import { mapGleimVolume1 } from "@/data/cma-gleim-vol1-mapper";
import { mapGleimVolume2 } from "@/data/cma-gleim-vol2-mapper";
import type { GleimSourceRecord } from "@/data/cma-gleim-source.shared";
import type { CmaLocalQuestion } from "@/data/cma-question-bank";

type UnitModule = {default: readonly GleimSourceRecord[]};
// Explicit import paths allow the bundler to discover every source unit.
// Do not import the synchronous volume aggregates here.
const unitImports: Record<number, () => Promise<UnitModule>> = {
  1: () => import("@/data/cma-gleim-2025-vol1-unit-1.json"),
  2: () => import("@/data/cma-gleim-2025-vol1-unit-2.json"),
  3: () => import("@/data/cma-gleim-2025-vol1-unit-3.json"),
  4: () => import("@/data/cma-gleim-2025-vol1-unit-4.json"),
  5: () => import("@/data/cma-gleim-2025-vol1-unit-5.json"),
  6: () => import("@/data/cma-gleim-2025-vol1-unit-6.json"),
  7: () => import("@/data/cma-gleim-2025-vol1-unit-7.json"),
  8: () => import("@/data/cma-gleim-2025-vol1-unit-8.json"),
  9: () => import("@/data/cma-gleim-2025-vol1-unit-9.json"),
  10: () => import("@/data/cma-gleim-2025-vol1-unit-10.json"),
  11: () => import("@/data/cma-gleim-2025-vol2-unit-11.json"),
  12: () => import("@/data/cma-gleim-2025-vol2-unit-12.json"),
  13: () => import("@/data/cma-gleim-2025-vol2-unit-13.json"),
  14: () => import("@/data/cma-gleim-2025-vol2-unit-14.json"),
  15: () => import("@/data/cma-gleim-2025-vol2-unit-15.json"),
  16: () => import("@/data/cma-gleim-2025-vol2-unit-16.json"),
  17: () => import("@/data/cma-gleim-2025-vol2-unit-17.json"),
  18: () => import("@/data/cma-gleim-2025-vol2-unit-18.json"),
  19: () => import("@/data/cma-gleim-2025-vol2-unit-19.json"),
  20: () => import("@/data/cma-gleim-2025-vol2-unit-20.json"),
};
const cache=new Map<number,Promise<readonly CmaLocalQuestion[]>>();

/** Independent unit loading for the staged bank migration.
 * Existing whole-bank consumers continue using the synchronous aggregate.
 * Failed loads are evicted to allow a retry. */
export function loadGleimUnit(unit:number):Promise<readonly CmaLocalQuestion[]>{
  if(!Number.isInteger(unit)||unit<1||unit>20)return Promise.reject(new Error("Unknown Gleim study unit"));
  const cached=cache.get(unit);
  if(cached)return cached;
  const pending=unitImports[unit]().then(module=>{
    const records=module.default;
    if(!Array.isArray(records)||records.some(item=>item.unit!==unit))throw Error("Mismatched study-unit source");
    return unit<=10?mapGleimVolume1(records):mapGleimVolume2(records);
  }).catch(error=>{
    cache.delete(unit);
    throw error;
  });
  cache.set(unit,pending);
  return pending;
}
