import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import RobotConsultant from '../components/RobotConsultant';
import ticketData from '../data/ticketData';
import './Screen5_Evolution.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="chart-tooltip__value" style={{ color: p.color }}>
          {p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  );
};

export default function Screen5() {
  const { monthlyEvolution, statusDistribution, kpis } = ticketData;

  return (
    <section className="screen screen5" id="screen-evolution">
      <div className="section-container">
        <div className="screen5__header">
          <span className="screen5__badge">Analise de Dados</span>
          <h2>Evolucao Temporal</h2>
          <p className="screen5__desc">
            Visao longitudinal do comportamento dos chamados ao longo de 17 meses,
            revelando tendencias e sazonalidades operacionais.
          </p>
        </div>

        <div className="screen5__content">
          <div className="screen5__chart-block screen5__chart-block--main">
            <h3 className="screen5__chart-title">Volume Mensal: Abertos vs Resolvidos</h3>
            <div className="screen5__chart-wrapper">
              <ResponsiveContainer width="100%" height={380}>
                <AreaChart data={monthlyEvolution}>
                  <defs>
                    <linearGradient id="gradAbertos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF7F00" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#FF7F00" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradResolvidos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#000000" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#000000" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#777' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#777' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="abertos" name="Abertos" stroke="#FF7F00" strokeWidth={2.5} fill="url(#gradAbertos)" dot={{ fill: '#FF7F00', r: 3 }} />
                  <Area type="monotone" dataKey="resolvidos" name="Resolvidos" stroke="#000" strokeWidth={2} fill="url(#gradResolvidos)" dot={{ fill: '#000', r: 3 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="screen5__chart-block screen5__chart-block--side">
            <h3 className="screen5__chart-title">Distribuicao por Status</h3>
            <div className="screen5__chart-wrapper screen5__pie-wrapper">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {statusDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="screen5__pie-legend">
                {statusDistribution.map((s) => (
                  <div key={s.name} className="screen5__legend-item">
                    <span className="screen5__legend-dot" style={{ background: s.fill }} />
                    <span className="screen5__legend-name">{s.name}</span>
                    <span className="screen5__legend-value">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <RobotConsultant
          insight={`A evolucao temporal mostra uma tendencia positiva clara: o volume de chamados abertos caiu ${Math.abs(kpis.tendencia)}% nos ultimos 3 meses, enquanto a taxa de resolucao se manteve estavel. O cruzamento dos dados indica que maio/2026 teve o menor volume de abertura do periodo (18 chamados), sinalizando que as acoes corretivas implementadas estao gerando resultado operacional.`}
        />
      </div>
    </section>
  );
}
