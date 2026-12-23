import type { ReactNode } from "react";

type Series = {
  label: string;
  value: number;
  display: string;
  tone: "primary" | "secondary";
  chartDisplay?: string;
};

type FigureRow = {
  label: string;
  series: Series[];
};

type BarFigureProps = {
  title: string;
  description: string;
  unit: string;
  max: number;
  rows: FigureRow[];
  source: string;
  note: string;
  decimals?: number;
};

function BarFigure({
  title,
  description,
  unit,
  max,
  rows,
  source,
  note,
  decimals = 2,
}: BarFigureProps) {
  const width = 720;
  const labelWidth = 174;
  const chartWidth = 430;
  const chartHeight = rows.length * 62 + 40;
  const ticks = 4;
  const seriesLabels = rows[0]?.series.map((series) => series.label) ?? [];

  if (!Number.isFinite(max) || max <= 0 || rows.length === 0) {
    throw new Error(`Research figure "${title}" requires a positive axis maximum and at least one row.`);
  }

  for (const row of rows) {
    const labels = row.series.map((series) => series.label);
    if (
      labels.length !== seriesLabels.length ||
      labels.some((label, index) => label !== seriesLabels[index])
    ) {
      throw new Error(`Research figure "${title}" has inconsistent data series.`);
    }
    for (const series of row.series) {
      if (!Number.isFinite(series.value) || series.value < 0 || series.value > max) {
        throw new Error(`Research figure "${title}" contains a value outside its plotted axis.`);
      }
    }
  }

  return (
    <figure className="research-figure">
      <figcaption className="research-figure-heading">
        <div>
          <p className="eyebrow">OBSERVATORY FIGURE</p>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <span className="research-figure-unit">{unit}</span>
      </figcaption>

      <div className="research-figure-chart">
        <svg
          aria-label={title}
          className="research-figure-svg"
          role="img"
          viewBox={`0 0 ${width} ${chartHeight}`}
        >
          <title>{title}</title>
          <desc>{description} Horizontal bars show the values listed in the adjacent data table.</desc>
          {Array.from({ length: ticks + 1 }, (_, index) => {
            const x = labelWidth + (chartWidth * index) / ticks;
            const tickValue = (max * index) / ticks;
            return (
              <g key={index}>
                <line
                  className="figure-grid-line"
                  x1={x}
                  x2={x}
                  y1="8"
                  y2={chartHeight - 26}
                />
                <text className="figure-axis-label" x={x} y={chartHeight - 7} textAnchor="middle">
                  {tickValue.toFixed(decimals)}
                </text>
              </g>
            );
          })}
          {rows.map((row, rowIndex) => {
            const y = rowIndex * 62 + 12;
            const grouped = row.series.length > 1;
            return (
              <g key={row.label}>
                <text className="figure-category-label" x="0" y={y + (grouped ? 20 : 28)}>
                  {row.label}
                </text>
                {row.series.map((series, seriesIndex) => {
                  const barY = y + (grouped ? seriesIndex * 21 : 8);
                  const barWidth = Math.max(0, (series.value / max) * chartWidth);
                  return (
                    <g key={series.label}>
                      <rect
                        className={`figure-bar figure-bar-${series.tone}`}
                        x={labelWidth}
                        y={barY}
                        width={barWidth}
                        height="13"
                        rx="1"
                      />
                      <text
                        className="figure-value-label"
                        x={labelWidth + chartWidth + 12}
                        y={barY + 10}
                      >
                        {series.chartDisplay ?? series.display}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {rows.some((row) => row.series.length > 1) ? (
        <div className="research-figure-legend" aria-label="Chart legend">
          <span><i className="figure-legend-primary" /> {seriesLabels[0]}</span>
          <span><i className="figure-legend-secondary" /> {seriesLabels[1]}</span>
        </div>
      ) : null}

      <div className="research-figure-table-wrap" role="region" aria-label={`${title} data table`} tabIndex={0}>
        <table className="research-figure-table">
          <thead>
            <tr>
              <th scope="col">Category</th>
              {rows[0]?.series.map((series) => (
                <th scope="col" key={series.label}>{series.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.series.map((series) => (
                  <td key={series.label}>{series.display}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="research-figure-source"><strong>Source:</strong> {source}</p>
      <p className="research-figure-note">{note}</p>
    </figure>
  );
}

function M79M81Figure() {
  return (
    <BarFigure
      title="Evaluation loss across learning rates"
      description="Five-seed aggregate evaluation mean squared error, with sample standard deviation shown in the data table."
      unit="Mean evaluation MSE · lower is better"
      max={0.00025}
      decimals={5}
      source="ARENA-P8-M79-M81, section 4 (M81 aggregate results)."
      note="The plotted bars show mean evaluation MSE. Sample SD values are retained in the table. Five selected seeds are a modest robustness check, not a universal learning-rate ranking; M80's single-seed best rate differed."
      rows={[
        { label: "Learning rate 0.01", series: [{ label: "Mean evaluation MSE", value: 0.000223, display: "0.000223 ± 0.000228", chartDisplay: "0.000223", tone: "primary" }] },
        { label: "Learning rate 0.05", series: [{ label: "Mean evaluation MSE", value: 0.00009, display: "0.000090 ± 0.000085", chartDisplay: "0.000090", tone: "primary" }] },
        { label: "Learning rate 0.1", series: [{ label: "Mean evaluation MSE", value: 0.000079, display: "0.000079 ± 0.000071", chartDisplay: "0.000079", tone: "primary" }] },
        { label: "Learning rate 0.2", series: [{ label: "Mean evaluation MSE", value: 0.000128, display: "0.000128 ± 0.000122", chartDisplay: "0.000128", tone: "primary" }] },
      ]}
    />
  );
}

function M82Figure() {
  return (
    <BarFigure
      title="Teacher-action distribution"
      description="Training and evaluation action counts recorded in the demonstration dataset."
      unit="Examples · count"
      max={30000}
      decimals={0}
      source="ARENA-P8-M82, section 2 (class distribution)."
      note="The dataset is imbalanced, particularly for AVOID_BOUNDARY. These are teacher-label frequencies, not model accuracy or policy-performance measurements."
      rows={[
        { label: "SEEK_RESOURCE", series: [
          { label: "Training", value: 27282, display: "27,282", tone: "primary" },
          { label: "Evaluation", value: 13549, display: "13,549", tone: "secondary" },
        ]},
        { label: "AVOID_AGENT", series: [
          { label: "Training", value: 11094, display: "11,094", tone: "primary" },
          { label: "Evaluation", value: 4983, display: "4,983", tone: "secondary" },
        ]},
        { label: "AVOID_BOUNDARY", series: [
          { label: "Training", value: 2530, display: "2,530", tone: "primary" },
          { label: "Evaluation", value: 1364, display: "1,364", tone: "secondary" },
        ]},
        { label: "IDLE", series: [
          { label: "Training", value: 9494, display: "9,494", tone: "primary" },
          { label: "Evaluation", value: 5304, display: "5,304", tone: "secondary" },
        ]},
      ]}
    />
  );
}

function M83Figure() {
  return (
    <BarFigure
      title="Resources collected per agent by seed"
      description="Seed-level mean resources collected per agent for the rule-based and imitation neural policies."
      unit="Mean resources per agent"
      max={36}
      decimals={0}
      source="ARENA-P8-M83, section 4 (individual seed averages)."
      note="Each bar is a seed-level average across ten episodes per policy. The five seed groups are not 50 independent replications; the study uses one scenario family and reports no significance test or confidence interval."
      rows={[
        { label: "Seed 42", series: [
          { label: "Rule-based", value: 20.0533, display: "20.0533", tone: "primary" },
          { label: "Imitation neural", value: 25.8333, display: "25.8333", tone: "secondary" },
        ]},
        { label: "Seed 123", series: [
          { label: "Rule-based", value: 22, display: "22.0000", tone: "primary" },
          { label: "Imitation neural", value: 33.3033, display: "33.3033", tone: "secondary" },
        ]},
        { label: "Seed 7", series: [
          { label: "Rule-based", value: 19.24, display: "19.2400", tone: "primary" },
          { label: "Imitation neural", value: 27.9533, display: "27.9533", tone: "secondary" },
        ]},
        { label: "Seed 99", series: [
          { label: "Rule-based", value: 25.04, display: "25.0400", tone: "primary" },
          { label: "Imitation neural", value: 28.42, display: "28.4200", tone: "secondary" },
        ]},
        { label: "Seed 2026", series: [
          { label: "Rule-based", value: 21.9267, display: "21.9267", tone: "primary" },
          { label: "Imitation neural", value: 23.3133, display: "23.3133", tone: "secondary" },
        ]},
      ]}
    />
  );
}

function M86Figure() {
  return (
    <BarFigure
      title="Resource collection across training windows"
      description="Mean resources collected per episode, first averaged within each seed and then across five seed-level averages."
      unit="Resources per episode · mean ± sample SD"
      max={30}
      decimals={0}
      source="ARENA-P8-M84-M86, section 5 (recovered M86 training results)."
      note="The late-window mean is higher than the early-window mean, but exploration remained active (final epsilon ≈ 0.366). These are training episodes, not frozen greedy-policy evaluation; the chart does not establish policy superiority or convergence."
      rows={[
        { label: "Early · episodes 1–20", series: [{ label: "Mean resources", value: 18.42, display: "18.42 ± 3.24", chartDisplay: "18.42", tone: "primary" }] },
        { label: "Middle · episodes 41–60", series: [{ label: "Mean resources", value: 18.45, display: "18.45 ± 9.71", chartDisplay: "18.45", tone: "primary" }] },
        { label: "Late · episodes 81–100", series: [{ label: "Mean resources", value: 23.58, display: "23.58 ± 6.55", chartDisplay: "23.58", tone: "primary" }] },
      ]}
    />
  );
}

export function ResearchFigures({ recordSlug }: { recordSlug: string }) {
  let figures: ReactNode = null;

  switch (recordSlug) {
    case "arena-p8-m79-m81":
      figures = <M79M81Figure />;
      break;
    case "arena-p8-m82":
      figures = <M82Figure />;
      break;
    case "arena-p8-m83":
      figures = <M83Figure />;
      break;
    case "arena-p8-m84-m86":
      figures = <M86Figure />;
      break;
    default:
      return null;
  }

  return (
    <section className="research-figures" aria-labelledby="research-figures-title">
      <div className="research-figures-intro">
        <p className="eyebrow">VISUAL ANALYSIS / EVIDENCE-LINKED</p>
        <h2 id="research-figures-title">Explore the recorded results.</h2>
        <p>
          These Observatory-rendered figures are derived from values stated in
          the canonical evidence record. They are explanatory views, not
          replacements for the original experiment outputs.
        </p>
      </div>
      {figures}
    </section>
  );
}
