// Request only the page bytes needed from each immutable source pack. Keep a
// correct HTTP 200 path for static hosts/proxies that ignore Range requests.
export type SourceRange = { start: number; end: number };
type Location = { file: string; offset: number; length: number };
export function planSourceRanges(locations: readonly Location[]): Map<string, SourceRange> {
  const ranges = new Map<string, SourceRange>();
  for (const {file,offset,length} of locations) {
    const end = offset + length - 1;
    if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(length) ||
        length < 1 || !Number.isSafeInteger(end)) throw new Error("Invalid source byte range");
    const previous = ranges.get(file);
    ranges.set(file, previous ? {start:Math.min(previous.start,offset),end:Math.max(previous.end,end)} : {start:offset,end});
  }
  return ranges;
}

export async function fetchSourceRange(url: string, range: SourceRange, signal: AbortSignal, fetcher: typeof fetch = fetch): Promise<ArrayBuffer> {
  const {start,end} = range;
  const response = await fetcher(url, {signal,headers:{Range:`bytes=${start}-${end}`}});
  if (!response.ok) throw new Error("Source page unavailable");
  const data = await response.arrayBuffer();
  if (response.status === 206) {
    const match = /^bytes (\d+)-(\d+)\/(\d+|\*)$/i.exec(response.headers.get("content-range") ?? "");
    if (!match || Number(match[1]) !== start || Number(match[2]) !== end ||
        data.byteLength !== end-start+1 || (match[3] !== "*" && Number(match[3]) <= end)) {
      throw new Error("Invalid source partial response");
    }
    return data;
  }
  if (response.status !== 200 || data.byteLength <= end) throw new Error("Truncated source pack");
  return data.slice(start,end+1);
}
