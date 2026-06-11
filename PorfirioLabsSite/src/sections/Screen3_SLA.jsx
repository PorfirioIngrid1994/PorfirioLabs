import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import BigNumber from '../components/BigNumber';
import RobotConsultant from '../components/RobotConsultant';
import ticketData from '../data/ticketData';
import './Screen3_SLA.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="chart-tooltip__value" style={{ color: p.color }}>
          {p.name}: <strong>{p.value}{p.name.includes('%') || p.name === 'SLA' ? '%' : ''}</strong>
        </p>
      ))}
    </div>
  );
};

export default function Screen3() {
  const { kpis, deptDistribution, responsavelSLA } = ticketData;

  return (
    <section className="screen screen3" id="screen-sla">
      <div className="section-container">
        <div className="screen3__header">
          <span className="screen3__badge">Analise de Dados</span>
          <h2>Indicadores de Performance (SLA)</h2>
          <p className="screen3__desc">
            Metricas consolidadas de tempo de atendimento e nivel de servico
            baseadas em 500 chamados analisados.
          </p>
        </div>

        <div className="screen3__kpis">
          <div className="screen3__kpi-card">
            <BigNumber value={kpis.totalChamados} label="Total de Chamados" />
          </div>
          <div className="screen3__kpi-card">
            <BigNumber value={kpis.tpaMedio} label="TPA Medio (horas)" suffix="h" delay={200} />
          </div>
          <div className="screen3__kpi-card">
            <BigNumber value={kpis.trMedio} label="TR Medio (horas)" suffix="h" delay={400} />
          </div>
          <div className="screen3__kpi-card">
            <BigNumber value={kpis.slaGeral} label="SLA Geral" suffix="%" delay={600} />
          </div>
        </div>

        <div className="screen3__charts">
          <div className="screen3__chart-block">
            <h3 className="screen3__chart-title">SLA por Departamento</h3>
            <div className="screen3__chart-wrapper">
              <ResponsiveContainer width="100%" height={340}>
                <BarChart data={deptDistribution} barCategoryGap="20%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#777' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#777' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="slaPercent" name="SLA" radius={[6, 6, 0, 0]}>
                    {deptDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.slaPercent >= 80 ? '#FF7F00' : '#2D2D2D'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="screen3__chart-block">
            <h3 className="screen3__chart-title">Performance por Analista</h3>
            <div className="screen3__chart-wrapper">
              <ResponsiveContainer width="100%" height={340}>
                <BarChart data={responsavelSLA} barCategoryGap="20%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#777' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#777' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="slaMedio" name="SLA" radius={[6, 6, 0, 0]}>
                    {responsavelSLA.map((entry, i) => (
                      <Cell key={i} fill={entry.slaMedio >= 80 ? '#FF7F00' : '#000'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <RobotConsultant
          insight={`Baseado na analise de ${kpis.totalChamados} chamados, o SLA geral esta em ${kpis.slaGeral}%. Os departamentos de RH (84%) e Financeiro (81%) lideram em conformidade. A analista Marina apresenta o melhor desempenho individual com 85% de SLA. Recomendo atenção ao departamento de TI (68%), que apresenta o maior gap de performance — possivelmente relacionado ao alto volume de incidentes de Hardware.`}
        />
      </div>
    </section>
  );
}
