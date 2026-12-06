export function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/(\p{Script=Latin})\p{M}+/gu, '$1')  
    .normalize('NFC')                             
    .replace(/[ʻʼ’‘`´]/g, "'")                    
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}