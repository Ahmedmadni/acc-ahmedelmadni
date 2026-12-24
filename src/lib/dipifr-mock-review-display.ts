/** Paper 07 contains Arabic-Indic list prefixes; normalize only the ordinal
 * rendered in SHOW (never amounts, arithmetic, source strings or marks). */
export function normalizeShowOrdinal(text:string,paperNumber:number):string {
  if(paperNumber!==7)return text;
  return text.replace(/^(\s*\(?)([٠-٩]+)([.)،:–—-])/u,(_,before,digits,punct)=>before+[...digits].map(c=>String("٠١٢٣٤٥٦٧٨٩".indexOf(c))).join("")+punct);
}
