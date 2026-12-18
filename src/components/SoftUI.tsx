import { useId, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Cpu, MemoryStick, HardDrive, Network } from "lucide-react";
import type { NodeBasicInfo } from "@/contexts/NodeListContext";
import type { LiveData } from "@/types/LiveData";
import { useNodeList } from "@/contexts/NodeListContext";
import { useLiveData } from "@/contexts/LiveDataContext";
import { formatBytes } from "@/utils/unitHelper";

export type RingTone = "orange" | "green" | "blue" | "purple";

type RingGaugeProps = {
  value: number;
  label: string;
  display?: string;
  sublabel?: string;
  tone: RingTone;
  size?: number;
  loading?: boolean;
  hideLabel?: boolean;
};

/** Soft UI ring gauge with track, rounded gradient arc and deep brown center value. */
export function RingGauge({
  value,
  label,
  display,
  sublabel,
  tone,
  size = 118,
  loading = false,
  hideLabel = false,
}: RingGaugeProps) {
  const gid = useId().replace(/:/g, "");
  const stroke = size >= 110 ? 10 : 7.5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const safeValue = Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
  const offset = circumference * (1 - (loading ? 0 : safeValue / 100));
  const shown = loading ? "—" : display ?? `${Math.round(safeValue)}%`;
  const long = shown.length > 6;

  return (
    <div
      className={`soft-ring soft-ring-${tone} ${size >= 110 ? "soft-ring-lg" : "soft-ring-sm"}`}
      role="img"
      aria-label={`${label}: ${shown}`}
      style={{ maxWidth: "100%" }}
    >
      <div className="soft-ring-svg-wrap" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
          <defs>
            <linearGradient id={`sf-g-${gid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={`var(--sf-${tone}-ring-soft)`} />
              <stop offset="100%" stopColor={`var(--sf-${tone}-ring)`} />
            </linearGradient>
          </defs>
          <circle
            className="soft-ring-track"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
          />
          <circle
            className="soft-ring-arc"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#sf-g-${gid})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </svg>
        <div className="soft-ring-center">
          <span className={`soft-ring-value${long ? " is-long" : ""}`}>{shown}</span>
        </div>
      </div>
      {!hideLabel && <div className="soft-ring-label">{label}</div>}
      {sublabel && <div className="soft-ring-sublabel">{sublabel}</div>}
    </div>
  );
}

type Aggregates = {
  cpu: number;
  memory: number;
  disk: number;
  trafficPercent: number | null;
  onlineCount: number;
  totalCount: number;
  memUsed: number;
  memTotal: number;
  diskUsed: number;
  diskTotal: number;
  trafficTotal: number;
  trafficLimit: number;
};

function aggregate(
  nodes: NodeBasicInfo[],
  liveData: LiveData | undefined,
  onlineSet: ReadonlySet<string>,
): Aggregates {
  let cpuSum = 0;
  let cpuCount = 0;
  let memUsed = 0;
  let memTotal = 0;
  let diskUsed = 0;
  let diskTotal = 0;
  let trafficUp = 0;
  let trafficDown = 0;
  let trafficLimit = 0;
  let onlineCount = 0;

  for (const node of nodes) {
    if (!onlineSet.has(node.uuid)) continue;
    onlineCount += 1;
    const rec = liveData?.data?.[node.uuid];
    if (!rec) continue;
    const cpuUsage = Number(rec.cpu?.usage);
    if (Number.isFinite(cpuUsage)) {
      cpuSum += cpuUsage;
      cpuCount += 1;
    }
    if (node.mem_total > 0) {
      const used = Number(rec.ram?.used);
      if (Number.isFinite(used)) {
        memUsed += Math.max(0, used);
        memTotal += node.mem_total;
      }
    }
    if (node.disk_total > 0) {
      const used = Number(rec.disk?.used);
      if (Number.isFinite(used)) {
        diskUsed += Math.max(0, used);
        diskTotal += node.disk_total;
      }
    }
    trafficUp += Number(rec.network?.totalUp) || 0;
    trafficDown += Number(rec.network?.totalDown) || 0;
    if (node.traffic_limit > 0) trafficLimit += node.traffic_limit;
  }

  const trafficTotal = trafficUp + trafficDown;
  return {
    cpu: cpuCount ? cpuSum / cpuCount : 0,
    memory: memTotal > 0 ? (memUsed / memTotal) * 100 : 0,
    disk: diskTotal > 0 ? (diskUsed / diskTotal) * 100 : 0,
    trafficPercent: trafficLimit > 0 ? (trafficTotal / trafficLimit) * 100 : null,
    onlineCount,
    totalCount: nodes.length,
    memUsed,
    memTotal,
    diskUsed,
    diskTotal,
    trafficTotal,
    trafficLimit,
  };
}

/** Overview KPI row: four large Soft UI ring gauges (CPU / Memory / Disk / Traffic). */
export function SoftKpiRings({
  nodes,
  liveData,
  onlineSet,
  loading = false,
}: {
  nodes: NodeBasicInfo[];
  liveData: LiveData;
  onlineSet: ReadonlySet<string>;
  loading?: boolean;
}) {
  const { t } = useTranslation();
  const stats = useMemo(
    () => aggregate(nodes, liveData, onlineSet),
    [nodes, liveData, onlineSet],
  );
  const cards = [
    {
      key: "cpu",
      tone: "orange" as const,
      icon: <Cpu size={18} />,
      title: "CPU",
      value: stats.cpu,
      display: `${Math.round(stats.cpu)}%`,
      sub: `${stats.onlineCount}/${stats.totalCount} ${t("nodeCard.online")}`,
    },
    {
      key: "memory",
      tone: "green" as const,
      icon: <MemoryStick size={18} />,
      title: t("nodeCard.ram"),
      value: stats.memory,
      display: `${Math.round(stats.memory)}%`,
      sub: `${formatBytes(stats.memUsed)} / ${formatBytes(stats.memTotal)}`,
    },
    {
      key: "disk",
      tone: "purple" as const,
      icon: <HardDrive size={18} />,
      title: t("nodeCard.disk"),
      value: stats.disk,
      display: `${Math.round(stats.disk)}%`,
      sub: `${formatBytes(stats.diskUsed)} / ${formatBytes(stats.diskTotal)}`,
    },
    {
      key: "traffic",
      tone: "blue" as const,
      icon: <Network size={18} />,
      title: t("nodeCard.totalTraffic"),
      value: stats.trafficPercent ?? 0,
      display: stats.trafficPercent === null ? "—" : `${Math.round(stats.trafficPercent)}%`,
      sub: `${formatBytes(stats.trafficTotal)}${stats.trafficLimit > 0 ? ` / ${formatBytes(stats.trafficLimit)}` : ""}`,
    },
  ];

  return (
    <section className={`soft-kpi-rings${loading ? " is-loading" : ""}`} aria-label="资源概览">
      {cards.map((card) => (
        <article className={`soft-card soft-kpi-card tone-${card.tone}`} key={card.key}>
          <div className="soft-kpi-head">
            <span className={`soft-icon-chip chip-${card.tone}`} aria-hidden="true">
              {card.icon}
            </span>
            <h2 className="soft-kpi-title">{card.title}</h2>
          </div>
          <RingGauge
            value={card.value}
            label={card.title}
            display={card.display}
            sublabel={card.sub}
            tone={card.tone}
            size={124}
            loading={loading}
            hideLabel
          />
        </article>
      ))}
    </section>
  );
}

/** Compact three-ring cluster rendered inside each node card. */
export function SoftNodeGauges({
  cpu,
  memory,
  disk,
  loading = false,
  memoryDetail,
  diskDetail,
}: {
  cpu: number;
  memory: number;
  disk: number;
  loading?: boolean;
  memoryDetail?: string;
  diskDetail?: string;
}) {
  const { t } = useTranslation();
  const clampPct = (value: number) =>
    Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
  return (
    <div className="soft-node-gauges">
      <div className="soft-node-gauge">
        <RingGauge value={cpu} label={t("admin.nodeDetail.cpu")} tone="orange" size={76} loading={loading} />
        <span className="soft-node-gauge-bar bar-orange" aria-hidden="true">
          <span style={{ width: `${loading ? 0 : clampPct(cpu)}%` }} />
        </span>
      </div>
      <div className="soft-node-gauge">
        <RingGauge value={memory} label={t("nodeCard.ram")} tone="green" size={76} loading={loading} />
        <span className="soft-node-gauge-bar bar-green" aria-hidden="true">
          <span style={{ width: `${loading ? 0 : clampPct(memory)}%` }} />
        </span>
        {!loading && memoryDetail && <span className="soft-node-gauge-sub">{memoryDetail}</span>}
      </div>
      <div className="soft-node-gauge">
        <RingGauge value={disk} label={t("nodeCard.disk")} tone="purple" size={76} loading={loading} />
        <span className="soft-node-gauge-bar bar-purple" aria-hidden="true">
          <span style={{ width: `${loading ? 0 : clampPct(disk)}%` }} />
        </span>
        {!loading && diskDetail && <span className="soft-node-gauge-sub">{diskDetail}</span>}
      </div>
    </div>
  );
}

/** Detail page: four large ring gauges fed by the live record for one node. */
export function SoftDetailGauges({ uuid }: { uuid: string }) {
  const { t } = useTranslation();
  const { nodeList } = useNodeList();
  const { live_data } = useLiveData();
  const node = useMemo(
    () => nodeList?.find((n) => n.uuid === uuid),
    [nodeList, uuid],
  );
  const rec = live_data?.data?.data?.[uuid];
  const loading = !live_data;
  const memPct = node && node.mem_total > 0 && rec ? (rec.ram.used / node.mem_total) * 100 : 0;
  const diskPct = node && node.disk_total > 0 && rec ? (rec.disk.used / node.disk_total) * 100 : 0;
  const trafficTotal = (rec?.network?.totalUp || 0) + (rec?.network?.totalDown || 0);
  const trafficPct = node && node.traffic_limit > 0 ? (trafficTotal / node.traffic_limit) * 100 : null;
  const trafficSub = node && rec
    ? node.traffic_limit > 0
      ? `${formatBytes(trafficTotal)} / ${formatBytes(node.traffic_limit)}`
      : `↑ ${formatBytes(rec.network.totalUp || 0)}  ↓ ${formatBytes(rec.network.totalDown || 0)}`
    : undefined;

  return (
    <section className="soft-card soft-detail-gauges" aria-label="节点资源使用">
      <div className="soft-detail-gauge-item">
        <RingGauge
          value={rec?.cpu?.usage ?? 0}
          label="CPU"
          tone="orange"
          size={128}
          loading={loading || !rec}
        />
      </div>
      <div className="soft-detail-gauge-item">
        <RingGauge
          value={memPct}
          label={t("nodeCard.ram")}
          sublabel={node && rec ? `${formatBytes(rec.ram.used)} / ${formatBytes(node.mem_total)}` : undefined}
          tone="green"
          size={128}
          loading={loading || !rec}
        />
      </div>
      <div className="soft-detail-gauge-item">
        <RingGauge
          value={diskPct}
          label={t("nodeCard.disk")}
          sublabel={node && rec ? `${formatBytes(rec.disk.used)} / ${formatBytes(node.disk_total)}` : undefined}
          tone="purple"
          size={128}
          loading={loading || !rec}
        />
      </div>
      <div className="soft-detail-gauge-item">
        <RingGauge
          value={trafficPct ?? 0}
          label={t("nodeCard.totalTraffic")}
          display={trafficPct === null ? formatBytes(trafficTotal) : `${Math.round(trafficPct)}%`}
          sublabel={trafficSub}
          tone="blue"
          size={128}
          loading={loading || !rec}
        />
      </div>
    </section>
  );
}
