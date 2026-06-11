import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, ComposedChart } from 'recharts';
import RobotConsultant from '../components/RobotConsultant';
import ticketData from '../data/ticketData';
import './Screen4_Pareto.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="chart-tooltip__value">
          {p.name}: <strong>{typeof p.value === 'number' ? (p.name.includes('%') ? p.value.toFixed(1) + '%' : p.value) : p.value}</strong>
        </p>
      ))}
    </div>
  );
};

export default function Screen4() {
  const { categoryPareto } = ticketData;

  return (
    <section className="screen screen4" id="screen-pareto">
      <div className="section-container">
        <div className="screen4__header">
          <span className="screen4__badge">Analise de Dados</span>
          <h2>Pareto de Categorias</h2>
          <p className="screen4__desc">
            Identificacao das categorias que concentram o maior volume de chamados,
            aplicando o principio 80/20 para direcionar esforcos.
          </p>
        </div>

        <div className="screen4__content">
          <div className="screen4__chart-block">
            <h3 className="screen4__chart-title">Distribuicao de Chamados por Categoria</h3>
            <div className="screen4__chart-wrapper">
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={categoryPareto} barCategoryGap="15%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#777' }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" tick={{ fontSize: 12, fill: '#777' }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fontSize: 12, fill: '#777' }} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar yAxisId="left" dataKey="count" name="Chamados" fill="#FF7F00" radius={[6, 6, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="cumulative" name="% Acumulado" stroke="#000" strokeWidth={2} dot={{ fill: '#000', r: 4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="screen4__ranking">
            <h3 className="screen4__chart-title">Top 5 Categorias</h3>
            <div className="screen4__ranking-list">
              {categoryPareto.slice(0, 5).map((cat, i) => (
                <div key={cat.name} className="screen4__rank-item">
                  <div className="screen4__rank-position">{i + 1}</div>
                  <div className="screen4__rank-info">
                    <span className="screen4__rank-name">{cat.name}</span>
                    <div className="screen4__rank-bar-bg">
                      <div
                        className="screen4__rank-bar-fill"
                        style={{ width: `${cat.percentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="screen4__rank-value">
                    <span className="screen4__rank-count">{cat.count}</span>
                    <span className="screen4__rank-pct">{cat.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <RobotConsultant
          insight="A analise de Pareto revela que apenas 3 categorias — Hardware (23.6%), Relatorio (19.6%) e Sistema (17.6%) — concentram 60.8% de todos os chamados. Isto indica uma oportunidade clara de otimizacao: investir em self-service para relatorios e preventiva de hardware pode reduzir significativamente o volume operacional."
        />
      </div>
    </section>
  );
}
