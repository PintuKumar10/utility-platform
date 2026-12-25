import { useState } from 'react';

function cidrInfo(cidr: string) {
  const parts = cidr.trim().split('/');
  if (parts.length !== 2) throw new Error('Format must be IP/prefix, e.g. 192.168.1.0/24');
  const ipParts = parts[0].split('.').map(Number);
  if (ipParts.length !== 4 || ipParts.some(p => isNaN(p) || p < 0 || p > 255)) throw new Error('Invalid IP');
  const bits = parseInt(parts[1]);
  if (isNaN(bits) || bits < 0 || bits > 32) throw new Error('Prefix must be 0–32');
  const ipNum = ((ipParts[0] << 24) | (ipParts[1] << 16) | (ipParts[2] << 8) | ipParts[3]) >>> 0;
  const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0;
  const network = (ipNum & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const hostCount = bits >= 31 ? Math.pow(2, 32 - bits) : Math.pow(2, 32 - bits) - 2;
  const toIp = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
  return {
    network: toIp(network),
    broadcast: toIp(broadcast),
    firstHost: bits >= 31 ? toIp(network) : toIp((network + 1) >>> 0),
    lastHost: bits >= 31 ? toIp(broadcast) : toIp((broadcast - 1) >>> 0),
    mask: toIp(mask),
    hostCount: Math.max(0, hostCount),
  };
}

export default function CidrCalculator() {
  const [input, setInput] = useState('192.168.1.0/24');
  const [result, setResult] = useState<ReturnType<typeof cidrInfo> | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const calc = () => {
    try { setResult(cidrInfo(input)); setErr(null); }
    catch (e) { setErr((e as Error).message); setResult(null); }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="192.168.1.0/24"
          className="flex-1 px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <button onClick={calc} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Calculate</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {result && (
        <table className="w-full text-sm">
          <tbody>
            {[
              ['Network address', result.network],
              ['Broadcast address', result.broadcast],
              ['First usable host', result.firstHost],
              ['Last usable host', result.lastHost],
              ['Subnet mask', result.mask],
              ['Host count', result.hostCount.toLocaleString()],
            ].map(([k, v]) => (
              <tr key={k} className="border-b border-slate-200 dark:border-slate-700">
                <td className="py-2 font-medium w-1/2">{k}</td>
                <td className="py-2 font-mono">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
