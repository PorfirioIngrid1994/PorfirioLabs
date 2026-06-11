import Carousel from '../components/Carousel';
import './Screen1_Institutional.css';

const clients = [
  { name: 'TechNova Corp', icon: '◆' },
  { name: 'Meridian Group', icon: '◆' },
  { name: 'Atlas Industries', icon: '◆' },
  { name: 'Vertex Solutions', icon: '◆' },
  { name: 'Pinnacle Systems', icon: '◆' },
  { name: 'Horizon Digital', icon: '◆' },
  { name: 'CoreBridge Inc', icon: '◆' },
  { name: 'Nexus Partners', icon: '◆' },
];

const services = [
  { name: 'Auditoria Operacional', description: 'Service Desk & ITSM', icon: '▣' },
  { name: 'Data Analytics', description: 'KPIs & Dashboards', icon: '▣' },
  { name: 'Automação de Processos', description: 'RPA & Workflows', icon: '▣' },
  { name: 'Consultoria ITIL', description: 'Melhoria Contínua', icon: '▣' },
  { name: 'Gestão de SLA', description: 'Monitoramento & Reports', icon: '▣' },
  { name: 'Business Intelligence', description: 'Power BI & Grafana', icon: '▣' },
];

const techStack = [
  { category: 'Data & Analytics', items: [
    { name: 'Python', icon: 'Py' },
    { name: 'Power BI', icon: 'PBI' },
    { name: 'Grafana', icon: 'Gr' },
    { name: 'Pandas', icon: 'Pd' },
  ]},
  { category: 'Cloud & Infra', items: [
    { name: 'Azure', icon: 'Az' },
    { name: 'AWS', icon: 'AW' },
    { name: 'Docker', icon: 'Dk' },
    { name: 'Linux', icon: 'Lx' },
  ]},
  { category: 'ITSM & Processos', items: [
    { name: 'ServiceNow', icon: 'SN' },
    { name: 'ITIL v4', icon: 'IT' },
    { name: 'Jira', icon: 'Jr' },
    { name: 'Confluence', icon: 'Cf' },
  ]},
  { category: 'Desenvolvimento', items: [
    { name: 'React', icon: 'Re' },
    { name: 'Node.js', icon: 'Nd' },
    { name: 'PostgreSQL', icon: 'PG' },
    { name: 'Git', icon: 'Gt' },
  ]},
];

export default function Screen1({ onStartReport }) {
  return (
    <section className="screen screen1" id="screen-institutional">
      <div className="section-container">
        <div className="screen1__hero">
          <div className="screen1__badge">Operational Excellence</div>
          <h1 className="screen1__title">
            Porfírio<span className="accent-text">Labs</span>
          </h1>
          <p className="screen1__subtitle">
            A PorfírioLabs não apenas desenvolve tecnologia… ela traduz problemas complexos em soluções simples e funcionais.
          </p>
          <div className="screen1__divider" />
          
          <div className="screen1__action">
            <button className="screen1__btn-start" onClick={onStartReport}>
              Venha conhecer os resultados da sua empresa
            </button>
          </div>
        </div>

        <div className="screen1__about">
          <div className="screen1__about-section">
            <h2 className="screen1__section-title">Sobre a PorfírioLabs</h2>
            <p>A PorfírioLabs é uma empresa de tecnologia focada no desenvolvimento de soluções inteligentes voltadas para automação de processos, análise de dados e inovação digital. Fundada com o propósito de transformar dados em decisões estratégicas, a empresa atua ajudando organizações a ganharem eficiência, clareza e vantagem competitiva em um mundo cada vez mais orientado por dados.</p>
            <p>Com uma abordagem prática e orientada a resultados, a PorfírioLabs combina tecnologias modernas com criatividade para desenvolver ferramentas que simplificam operações complexas e potencializam o crescimento de seus clientes.</p>
          </div>

          <div className="screen1__grid">
            <div className="screen1__grid-item">
              <h3 className="screen1__grid-title">Missão</h3>
              <p>Transformar dados em valor real por meio de soluções tecnológicas inteligentes, acessíveis e eficientes, impulsionando empresas rumo à inovação e à tomada de decisões estratégicas.</p>
            </div>
            <div className="screen1__grid-item">
              <h3 className="screen1__grid-title">Visão</h3>
              <p>Ser referência em soluções de automação e inteligência de dados na América Latina, reconhecida pela inovação, confiabilidade e impacto positivo nos negócios dos clientes.</p>
            </div>
            <div className="screen1__grid-item screen1__grid-item--full">
              <h3 className="screen1__grid-title">Valores</h3>
              <ul className="screen1__values-list">
                <li><strong>Inovação com propósito:</strong> tecnologia deve resolver problemas reais</li>
                <li><strong>Clareza acima de complexidade:</strong> simplificar é poder</li>
                <li><strong>Foco em resultados:</strong> entregar valor tangível sempre</li>
                <li><strong>Colaboração:</strong> grandes ideias nascem em conjunto</li>
                <li><strong>Aprendizado contínuo:</strong> evolução constante faz parte do DNA</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="screen1__ecosystem">
          <h2 className="screen1__section-title">Ecossistema de Ferramentas</h2>
          <p className="screen1__ecosystem-desc">
            Combinamos as melhores tecnologias do mercado para entregar análises de alta precisão e dashboards que transformam operações.
          </p>
          <div className="screen1__eco-grid">
            {techStack.map((group) => (
              <div key={group.category} className="screen1__eco-group">
                <h3 className="screen1__eco-group-title">{group.category}</h3>
                <div className="screen1__eco-items">
                  {group.items.map((tech) => (
                    <div key={tech.name} className="screen1__eco-card">
                      <div className="screen1__eco-card-icon">{tech.icon}</div>
                      <span className="screen1__eco-card-name">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="screen1__carousels">
          <Carousel items={clients} title="Clientes que confiam em nossas análises" direction="left" />
          <Carousel items={services} title="Serviços Ofertados" direction="right" />
        </div>
      </div>
    </section>
  );
}
