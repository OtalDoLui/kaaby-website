
import { useState } from 'react'
import {
  ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3, Menu, X,
  Users, Bell, ChartNoAxesCombined, Scissors, HeartPulse,
  BriefcaseBusiness, PawPrint, GraduationCap, Sparkles, ShieldCheck,
  CalendarCheck2
} from 'lucide-react'

const APP_URL = 'https://kaaby.vercel.app'
const CONTACT_EMAIL = 'irvynlabs@gmail.com'
const RESPONSIBLE_NAME = 'Luiz Calebe De Lima Ferreira Moura'

const features = [
  { icon: CalendarDays, title: 'Agenda centralizada', text: 'Organize horários, acompanhe compromissos e tenha uma visão mais clara da rotina.' },
  { icon: Users, title: 'Clientes e equipe', text: 'Reúna as informações importantes de clientes e profissionais em um só ambiente.' },
  { icon: Bell, title: 'Acompanhamento de agendamentos', text: 'Consulte atualizações e acompanhe o andamento dos atendimentos.' },
  { icon: ChartNoAxesCombined, title: 'Visão da operação', text: 'Tenha recursos para acompanhar serviços, equipe e aspectos da gestão.' },
]

const segments = [
  { icon: Scissors, name: 'Beleza e estética', text: 'Barbearias, salões e estúdios.' },
  { icon: HeartPulse, name: 'Saúde e bem-estar', text: 'Clínicas, consultórios e terapias.' },
  { icon: BriefcaseBusiness, name: 'Serviços profissionais', text: 'Profissionais com hora marcada.' },
  { icon: PawPrint, name: 'Pets', text: 'Serviços e cuidados para animais.' },
  { icon: GraduationCap, name: 'Educação', text: 'Aulas, sessões e atividades.' },
  { icon: Sparkles, name: 'Outras atividades', text: 'Rotinas organizadas por agendamento.' },
]

const faqs = [
  ['O que é o Kaaby?', 'O Kaaby é uma plataforma de gestão para negócios que trabalham com agendamentos, atendimentos, visitas e reservas.'],
  ['O Kaaby atende diferentes segmentos?', 'Sim. A plataforma foi pensada para diferentes tipos de negócio e oferece recursos que ajudam a organizar rotinas de atendimento.'],
  ['Como posso começar?', 'Acesse a plataforma pelo botão “Acessar Kaaby” e siga as etapas de cadastro disponíveis no aplicativo.'],
  ['Como funciona a assinatura?', 'Os planos disponíveis são mensal e anual. A contratação e o gerenciamento da assinatura são realizados pelos canais apresentados no aplicativo.'],
]

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <a className="brand" href="/" onClick={close} aria-label="Kaaby — início">
        <img src="/kaaby-logo.png" alt="Kaaby" />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? 'nav nav-open' : 'nav'}>
        <a href="/#recursos" onClick={close}>Recursos</a>
        <a href="/#segmentos" onClick={close}>Segmentos</a>
        <a href="/#planos" onClick={close}>Planos</a>
        <a href="/#duvidas" onClick={close}>Dúvidas</a>
        <a className="nav-cta" href={APP_URL} target="_blank" rel="noreferrer" onClick={close}>
          Acessar plataforma <ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/kaaby-logo.png" alt="Kaaby" />
          <p>Organização para sua rotina.<br />Clareza para o seu negócio.</p>
        </div>

        <div className="footer-column">
          <b>Explore</b>
          <a href="/#recursos">Recursos</a>
          <a href="/#segmentos">Segmentos</a>
          <a href="/#planos">Planos</a>
        </div>

        <div className="footer-column">
          <b>Institucional</b>
          <a href="/privacidade">Política de Privacidade</a>
          <a href="/termos">Termos de Uso</a>
          <a href="/exclusao-de-conta">Excluir conta e dados</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>Contato e suporte</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Kaaby. Todos os direitos reservados.</span>
        <span>kaaby.com.br</span>
      </div>
    </footer>
  )
}

function Home() {
  const [faq, setFaq] = useState(0)

  return (
    <>
      <section className="hero wrap" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><i /> GESTÃO PARA NEGÓCIOS QUE ATENDEM</div>
          <h1>Mais organização.<br /><em>Uma rotina mais leve.</em></h1>
          <p className="hero-lead">
            Agendamentos, clientes, profissionais e atendimentos reunidos em uma plataforma feita para acompanhar o ritmo do seu negócio.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href={APP_URL} target="_blank" rel="noreferrer">
              Conhecer o Kaaby <ArrowUpRight size={18} />
            </a>
            <a className="btn btn-secondary" href="#recursos">Explorar recursos</a>
          </div>

          <div className="hero-note"><ShieldCheck size={17} /> Sua operação em um só lugar.</div>
        </div>

        <div className="hero-art">
          <div className="art-glow" />
          <div className="panel">
            <div className="panel-head">
              <span className="panel-brand"><span className="panel-dot" /> KAABY</span>
              <span className="panel-date">PAINEL DE GESTÃO</span>
            </div>

            <div className="panel-title">
              <div>
                <small>ORGANIZAÇÃO DA ROTINA</small>
                <h3>Visão geral</h3>
              </div>
              <span className="today">Hoje</span>
            </div>

            <div className="panel-stats">
              <div><small>Agenda</small><b><CalendarCheck2 /> Organizada</b></div>
              <div><small>Equipe</small><b><Users /> Integrada</b></div>
            </div>

            <div className="schedule">
              <div className="schedule-head">
                <b>Próximos horários</b>
                <span>VISUAL ILUSTRATIVO</span>
              </div>
              {[
                ['09:00', 'Atendimento'],
                ['10:30', 'Atendimento'],
                ['14:00', 'Atendimento']
              ].map(([time, label]) => (
                <div className="schedule-row" key={time}>
                  <span className="schedule-time">{time}</span>
                  <span className="schedule-line" />
                  <span>{label}</span>
                  <i />
                </div>
              ))}
            </div>

            <div className="panel-foot">
              <span><i /> Exemplo ilustrativo</span>
              <span>kaaby.com.br</span>
            </div>
          </div>

          <div className="floating-card">
            <span><CalendarDays /></span>
            <div><b>Agenda centralizada</b><small>Mais clareza no seu dia</small></div>
            <Check />
          </div>
        </div>
      </section>

      <section className="trust">
        <div>
          <small>UMA PLATAFORMA</small>
          <b>Para diferentes rotinas e negócios</b>
        </div>
        <span><CalendarDays /> Agendamentos</span>
        <span><Users /> Equipes</span>
        <span><Clock3 /> Atendimentos</span>
      </section>

      <section className="section wrap" id="recursos">
        <div className="section-heading">
          <div className="eyebrow">MAIS CONTROLE, MENOS COMPLICAÇÃO</div>
          <h2>O essencial para <em>organizar sua operação.</em></h2>
          <p>Recursos para acompanhar o dia a dia do negócio sem depender de informações espalhadas.</p>
        </div>

        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text }, i) => (
            <article className="feature" key={title}>
              <div className="feature-top">
                <span><Icon /></span>
                <small>0{i + 1}</small>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="segment-section" id="segmentos">
        <div className="wrap section">
          <div className="section-heading">
            <div className="eyebrow">FLEXÍVEL PARA SUA REALIDADE</div>
            <h2>Seu segmento.<br /><em>Seu jeito de trabalhar.</em></h2>
            <p>O Kaaby foi pensado para negócios que organizam atendimentos, horários, visitas ou reservas.</p>
          </div>

          <div className="segment-grid">
            {segments.map(({ icon: Icon, name, text }) => (
              <div className="segment" key={name}>
                <Icon />
                <div><b>{name}</b><small>{text}</small></div>
                <ArrowUpRight />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap pricing" id="planos">
        <div className="section-heading">
          <div className="eyebrow">PLANOS KAABY</div>
          <h2>Escolha como <em>começar.</em></h2>
          <p>Planos para acompanhar o momento da sua empresa. A contratação é feita pela plataforma.</p>
        </div>

        <div className="pricing-grid">
          <article className="price-card">
            <span className="plan-kicker">MENSAL</span>
            <h3>Flexibilidade para começar</h3>
            <div className="price">R$ 27,99 <small>/mês</small></div>
            <p>Para quem prefere acompanhar o negócio mês a mês.</p>
            <a className="btn btn-secondary" href={APP_URL} target="_blank" rel="noreferrer">
              Acessar plataforma <ArrowUpRight />
            </a>
          </article>

          <article className="price-card featured">
            <span className="featured-label">MELHOR VALOR NO ANO</span>
            <span className="plan-kicker">ANUAL</span>
            <h3>Mais tranquilidade no ano</h3>
            <div className="price">R$ 199,90 <small>/ano</small></div>
            <p>Uma opção anual para manter sua gestão organizada.</p>
            <a className="btn btn-primary" href={APP_URL} target="_blank" rel="noreferrer">
              Acessar plataforma <ArrowUpRight />
            </a>
          </article>
        </div>

        <p className="pricing-note">
          Condições especiais Kaaby Founders disponíveis para empresas elegíveis, conforme regras apresentadas na plataforma.
        </p>
      </section>

      <section className="closing">
        <div className="wrap closing-inner">
          <div className="eyebrow">DÊ O PRÓXIMO PASSO</div>
          <h2>Cuide do seu negócio.<br /><em>Deixe a rotina mais organizada.</em></h2>
          <p>Conheça o Kaaby e descubra uma nova forma de acompanhar sua operação.</p>
          <a className="btn btn-light" href={APP_URL} target="_blank" rel="noreferrer">
            Acessar o Kaaby <ArrowUpRight />
          </a>
        </div>
      </section>

      <section className="section wrap faq" id="duvidas">
        <div className="section-heading">
          <div className="eyebrow">PERGUNTAS FREQUENTES</div>
          <h2>Ficou com alguma <em>dúvida?</em></h2>
        </div>

        <div className="faq-list">
          {faqs.map(([q, a], i) => (
            <div className="faq-item" key={q}>
              <button onClick={() => setFaq(faq === i ? -1 : i)}>
                <span>{q}</span>
                <ChevronDown className={faq === i ? 'rotated' : ''} />
              </button>
              {faq === i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function LegalPage({ type }) {
  const privacy = type === 'privacy'

  return (
    <main className="legal wrap">
      <div className="eyebrow">KAABY · DOCUMENTOS LEGAIS</div>
      <h1>{privacy ? 'Política de Privacidade' : 'Termos de Uso'}</h1>
      <p className="legal-updated">Última atualização: 22 de dezembro de 2026</p>

      {privacy ? (
        <>
          <p>
            Esta Política de Privacidade descreve como o aplicativo e a plataforma Kaaby podem tratar informações pessoais quando você cria uma conta ou utiliza recursos de gestão de empresas, profissionais, clientes, serviços, agendamentos, atendimentos e notificações. Este documento é voltado inicialmente aos usuários no Brasil e considera especialmente a Lei Geral de Proteção de Dados Pessoais (LGPD).
          </p>

          <h2>1. Responsável pelo serviço e contato</h2>
          <p>
            O Kaaby é um produto desenvolvido e disponibilizado por <strong>{RESPONSIBLE_NAME}</strong>, pessoa física responsável pelo serviço neste momento.
          </p>
          <p>
            Para dúvidas, solicitações relacionadas à privacidade, exercício de direitos ou exclusão de conta e dados, entre em contato pelo e-mail <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <p>
            O papel de cada parte no tratamento de dados pode variar conforme a funcionalidade utilizada. Quando uma empresa usuária insere informações de seus próprios clientes e profissionais, essa empresa pode ser a responsável pelas decisões sobre esses dados, enquanto o Kaaby fornece a plataforma tecnológica e trata as informações conforme as instruções e funcionalidades contratadas, quando aplicável.
          </p>

          <h2>2. Quais informações podem ser tratadas</h2>
          <p>
            <strong>Cadastro e autenticação:</strong> nome, endereço de e-mail, identificador da conta, tipo de perfil e informações fornecidas durante o cadastro. Se você escolher entrar com o Google, os dados de perfil disponibilizados pelo Google poderão ser utilizados para autenticar e identificar sua conta. O Kaaby não solicita a senha da sua conta Google.
          </p>
          <p>
            <strong>Dados da empresa e da equipe:</strong> nome e informações de identificação da empresa, dados de profissionais e membros convidados, funções, permissões e informações necessárias à organização da operação.
          </p>
          <p>
            <strong>Dados de clientes, serviços e agenda:</strong> informações inseridas pelos usuários para gerir clientes, serviços, profissionais, agendamentos, horários, status e histórico de atendimentos. Isso pode incluir nome, contato e observações registradas pelo próprio negócio.
          </p>
          <p>
            <strong>Dados de gestão:</strong> informações operacionais e financeiras inseridas pelos usuários, como valores de serviços, receitas, despesas e informações relacionadas a recursos de fidelidade ou indicação, quando utilizados.
          </p>
          <p>
            <strong>Notificações:</strong> se você autorizar notificações no dispositivo ou navegador, poderão ser tratados dados técnicos de inscrição push, endpoint e chaves criptográficas, além das informações necessárias para direcionar uma notificação à conta correta.
          </p>
          <p>
            <strong>Dados técnicos:</strong> informações geradas durante o uso, como registros de autenticação, eventos de funcionamento, endereço IP e informações do navegador ou dispositivo, quando disponibilizadas pelos serviços utilizados para operar a plataforma.
          </p>

          <h2>3. Para que utilizamos as informações</h2>
          <ul>
            <li>Criar, autenticar e administrar contas e perfis de acesso;</li>
            <li>Disponibilizar agenda, cadastro de clientes, serviços, profissionais e recursos de gestão;</li>
            <li>Permitir que empresas e profissionais autorizados consultem e atualizem informações conforme suas permissões;</li>
            <li>Enviar notificações solicitadas ou habilitadas pelo usuário;</li>
            <li>Verificar o acesso aos recursos e planos contratados;</li>
            <li>Prestar suporte e responder solicitações;</li>
            <li>Prevenir fraude, uso indevido e acessos não autorizados;</li>
            <li>Cumprir obrigações legais e exercer ou defender direitos.</li>
          </ul>

          <h2>4. Compartilhamento de informações</h2>
          <p>
            O Kaaby não comercializa dados pessoais. As informações poderão ser compartilhadas quando necessário para operar a plataforma, atender às finalidades descritas nesta política ou cumprir obrigações legais.
          </p>
          <ul>
            <li>
              <strong>Usuários autorizados da empresa:</strong> proprietários, administradores, profissionais e outros membros podem acessar informações conforme suas funções e permissões.
            </li>
            <li>
              <strong>Supabase:</strong> serviços de infraestrutura utilizados pelo Kaaby para funcionalidades como autenticação, banco de dados e armazenamento.
            </li>
            <li>
              <strong>Google:</strong> quando o usuário escolhe autenticação Google ou contrata uma assinatura pela Google Play, os serviços do Google participam dos respectivos processos, conforme suas próprias condições e políticas.
            </li>
            <li>
              <strong>Serviços de notificações:</strong> quando notificações push estão habilitadas, dados técnicos e informações necessárias à entrega podem ser encaminhados aos serviços responsáveis pelo envio.
            </li>
            <li>
              <strong>Autoridades:</strong> informações poderão ser fornecidas quando houver obrigação legal ou solicitação válida de autoridade competente.
            </li>
          </ul>
          <p>
            Os fornecedores de tecnologia podem utilizar infraestrutura localizada em diferentes países. Quando houver transferência internacional de dados pessoais, ela deverá observar os requisitos e mecanismos previstos na legislação aplicável.
          </p>

          <h2>5. Dados inseridos por empresas usuárias</h2>
          <p>
            Empresas que utilizam o Kaaby podem inserir informações de seus clientes, profissionais e atendimentos. Essas empresas são responsáveis por avaliar a finalidade e a base legal para inserir tais dados, fornecer os avisos necessários aos titulares e administrar as permissões de seus usuários.
          </p>
          <p>
            Se você é cliente ou profissional de uma empresa que utiliza o Kaaby e deseja exercer direitos sobre informações inseridas por ela, poderá ser necessário entrar em contato diretamente com essa empresa.
          </p>

          <h2>6. Assinaturas e pagamentos</h2>
          <p>
            Quando uma assinatura é adquirida pela Google Play, o processamento da compra e do pagamento segue os procedimentos e as políticas do Google. O Kaaby poderá utilizar informações necessárias para reconhecer o plano, o estado da assinatura, a vigência e a elegibilidade de acesso.
          </p>
          <p>
            O Kaaby não solicita o número completo do cartão de pagamento para realizar esse processo quando a compra é efetuada pela Google Play.
          </p>

          <h2>7. Armazenamento, segurança e retenção</h2>
          <p>
            As informações são mantidas pelo período necessário às finalidades do tratamento, à operação da plataforma, ao cumprimento de obrigações legais e à proteção de direitos. Os períodos podem variar conforme a categoria de dado, a funcionalidade utilizada e as responsabilidades envolvidas.
          </p>
          <p>
            São adotadas medidas técnicas e organizacionais destinadas a proteger as informações e limitar acessos indevidos. Nenhum sistema conectado à internet pode garantir segurança absoluta.
          </p>
          <p>
            Após uma solicitação de exclusão, algumas informações poderão ser conservadas quando houver fundamento legal para isso. Cópias técnicas e backups também poderão seguir ciclos próprios de retenção dos fornecedores de infraestrutura.
          </p>

          <h2>8. Seus direitos</h2>
          <p>
            Nos termos da LGPD, você poderá solicitar, conforme aplicável:
          </p>
          <ul>
            <li>Confirmação da existência de tratamento de dados;</li>
            <li>Acesso aos dados pessoais;</li>
            <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
            <li>Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;</li>
            <li>Portabilidade, observados os requisitos legais e regulamentares;</li>
            <li>Informações sobre compartilhamento de dados;</li>
            <li>Revogação do consentimento, quando essa for a base legal utilizada;</li>
            <li>Demais direitos previstos na legislação aplicável.</li>
          </ul>
          <p>
            Para fazer uma solicitação, escreva para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, descrevendo o pedido e informando que se trata de uma solicitação relacionada a dados pessoais. Poderemos solicitar informações razoáveis para confirmar sua identidade.
          </p>

          <h2>9. Exclusão de conta e dados</h2>
          <p>
            Você pode solicitar a exclusão da sua conta e dos dados pessoais associados por meio da página <a href="/exclusao-de-conta">Exclusão de conta e dados</a> ou pelo e-mail <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <p>
            A exclusão poderá não abranger informações que precisem ser mantidas por obrigação legal, prevenção a fraude, segurança ou exercício regular de direitos. Dados inseridos por uma empresa usuária poderão depender também de solicitação à empresa responsável por esses registros.
          </p>
          <p>
            A exclusão da conta não cancela automaticamente assinaturas contratadas pela Google Play. O cancelamento deve ser realizado nas configurações de assinaturas da própria Google Play.
          </p>

          <h2>10. Crianças e adolescentes</h2>
          <p>
            O Kaaby é uma plataforma de gestão para negócios. Empresas que utilizem o serviço para organizar atendimentos de crianças ou adolescentes devem assegurar que possuem autorização ou outra base legal adequada e que o tratamento observa o melhor interesse e as regras específicas aplicáveis a esse público.
          </p>

          <h2>11. Cookies e tecnologias locais</h2>
          <p>
            O aplicativo e a versão web podem utilizar armazenamento local e tecnologias necessárias para manter a sessão de autenticação, lembrar configurações e permitir o funcionamento dos recursos. O navegador ou dispositivo também pode utilizar mecanismos próprios para notificações push.
          </p>
          <p>
            A remoção de dados do navegador pode encerrar a sessão ou desativar preferências locais, mas não necessariamente exclui informações mantidas nos servidores.
          </p>

          <h2>12. Alterações nesta política</h2>
          <p>
            Esta política poderá ser atualizada para refletir mudanças no Kaaby, nos fornecedores, nas funcionalidades ou na legislação. A versão vigente ficará disponível nesta página, acompanhada da data de atualização.
          </p>

          <h2>13. Contato</h2>
          <p>
            Para dúvidas, solicitações ou reclamações relacionadas à privacidade e aos dados pessoais, entre em contato com o responsável pelo serviço:
          </p>
          <p>
            <strong>{RESPONSIBLE_NAME}</strong><br />
            E-mail: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </>
      ) : (
        <>
          <p>
            Estes Termos de Uso regulam o acesso e a utilização do aplicativo e da plataforma Kaaby. Ao criar uma conta ou utilizar o serviço, você declara que leu e aceita as condições abaixo.
          </p>

          <h2>1. Aceitação</h2>
          <p>
            Ao acessar ou utilizar o Kaaby, você declara que leu e aceita estes Termos de Uso. Caso não concorde com as condições, não deverá utilizar a plataforma.
          </p>

          <h2>2. O serviço</h2>
          <p>
            O Kaaby é uma plataforma de gestão destinada a negócios que organizam agendamentos, atendimentos, visitas e reservas. Os recursos disponíveis podem variar conforme o perfil da conta, o plano contratado e as atualizações do produto.
          </p>

          <h2>3. Cadastro e conta</h2>
          <p>
            O usuário deve fornecer informações corretas e manter a confidencialidade de suas credenciais. O titular da conta é responsável pelas atividades realizadas por meio de seu acesso e por manter atualizados os dados cadastrais.
          </p>

          <h2>4. Uso por empresas e profissionais</h2>
          <p>
            Empresas e administradores são responsáveis pelos dados que inserem na plataforma, pelos convites e permissões concedidos à equipe e pela legitimidade do tratamento de informações de seus clientes e profissionais.
          </p>

          <h2>5. Planos e pagamentos</h2>
          <p>
            Os preços e condições vigentes são apresentados na plataforma e nos canais de contratação disponíveis. Assinaturas, cobranças, renovações, cancelamentos e reembolsos seguem as condições informadas no canal de compra utilizado, inclusive as regras da Google Play quando a contratação ocorrer por esse canal.
          </p>

          <h2>6. Uso permitido</h2>
          <p>
            É proibido utilizar o Kaaby para atividades ilícitas, tentar acessar contas ou dados sem autorização, interferir no funcionamento do serviço, explorar vulnerabilidades ou inserir conteúdo que viole direitos de terceiros.
          </p>

          <h2>7. Disponibilidade e atualizações</h2>
          <p>
            O Kaaby poderá receber atualizações, correções e alterações de funcionalidades. Embora busquemos manter o serviço disponível, podem ocorrer interrupções para manutenção, falhas técnicas ou fatores fora do nosso controle.
          </p>

          <h2>8. Responsabilidades</h2>
          <p>
            O usuário é responsável pela exatidão das informações inseridas e pelas decisões tomadas com base nos registros da plataforma. O Kaaby é uma ferramenta de apoio à gestão e não substitui obrigações profissionais, regulatórias, fiscais ou legais do negócio.
          </p>

          <h2>9. Suspensão e encerramento</h2>
          <p>
            O acesso poderá ser suspenso ou encerrado em caso de violação destes termos, uso abusivo, risco à segurança ou necessidade legal. O usuário pode solicitar o encerramento de sua conta pela página <a href="/exclusao-de-conta">Exclusão de conta e dados</a> ou pelos canais de suporte.
          </p>

          <h2>10. Propriedade intelectual</h2>
          <p>
            A marca, identidade visual, software e demais elementos próprios do Kaaby são protegidos pela legislação aplicável. O uso da plataforma não transfere ao usuário direitos de propriedade intelectual sobre esses elementos.
          </p>

          <h2>11. Privacidade</h2>
          <p>
            O tratamento de informações pessoais está descrito na <a href="/privacidade">Política de Privacidade do Kaaby</a>, que integra estes Termos de Uso.
          </p>

          <h2>12. Legislação aplicável</h2>
          <p>
            Estes Termos são inicialmente destinados à utilização do Kaaby no Brasil e serão interpretados conforme a legislação brasileira, respeitadas as normas obrigatórias aplicáveis ao usuário.
          </p>

          <h2>13. Alterações e contato</h2>
          <p>
            Estes termos poderão ser atualizados. Dúvidas podem ser encaminhadas ao responsável pelo serviço, Luiz Calebe De Lima Ferreira Moura, pelo e-mail <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </>
      )}

      <a className="back-link" href="/">← Voltar para o site</a>
    </main>
  )
}

function AccountDeletionPage() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [details, setDetails] = useState('')
  const [requestType, setRequestType] = useState('account')
  const [sent, setSent] = useState(false)

  const submitRequest = (event) => {
    event.preventDefault()

    const subject = encodeURIComponent(
      requestType === 'account'
        ? 'Solicitação de exclusão de conta Kaaby'
        : 'Solicitação de exclusão de dados Kaaby'
    )

    const body = encodeURIComponent(
      `Olá, equipe Kaaby.\n\nSolicito ${
        requestType === 'account'
          ? 'a exclusão da minha conta e dos dados pessoais associados'
          : 'a exclusão dos dados especificados abaixo, sem encerrar minha conta'
      }.\n\nNome: ${name}\nE-mail vinculado à conta: ${email}\nDetalhes: ${
        details || 'Não informado'
      }\n\nConfirmo que esta solicitação se refere à minha conta ou aos dados sobre os quais tenho autorização para solicitar a exclusão.`
    )

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <main className="legal deletion-page wrap">
      <div className="eyebrow">KAABY · PRIVACIDADE E DADOS</div>
      <h1>Exclusão de conta e dados</h1>
      <p className="legal-updated">Como solicitar a exclusão das suas informações no Kaaby</p>

      <div className="deletion-intro">
        <ShieldCheck />
        <p>
          Você pode solicitar a exclusão da sua conta Kaaby e dos dados pessoais associados. Também pode pedir a exclusão de dados específicos sem encerrar sua conta.
        </p>
      </div>

      <h2>Como fazer a solicitação</h2>
      <ol className="deletion-steps">
        <li>Preencha o formulário desta página com seu nome e o e-mail vinculado à conta Kaaby.</li>
        <li>Escolha se deseja excluir a conta inteira ou apenas determinados dados.</li>
        <li>O botão abrirá seu aplicativo de e-mail com a solicitação preparada. Envie a mensagem para {CONTACT_EMAIL}.</li>
        <li>A equipe responsável poderá entrar em contato para confirmar sua identidade e esclarecer o pedido antes de processá-lo.</li>
      </ol>

      <form className="deletion-form" onSubmit={submitRequest}>
        <h2>Enviar solicitação</h2>

        <label>
          Tipo de solicitação
          <select value={requestType} onChange={(e) => setRequestType(e.target.value)}>
            <option value="account">Excluir minha conta e os dados associados</option>
            <option value="data">Excluir dados específicos sem excluir minha conta</option>
          </select>
        </label>

        <label>
          Nome completo
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={120}
            placeholder="Seu nome"
          />
        </label>

        <label>
          E-mail vinculado à conta Kaaby
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            maxLength={160}
            placeholder="voce@exemplo.com"
          />
        </label>

        <label>
          Quais dados deseja excluir? <span>(opcional para exclusão completa)</span>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={4}
            placeholder="Descreva os dados específicos, se aplicável."
          />
        </label>

        <button className="btn btn-primary" type="submit">
          Preparar e-mail de solicitação <ArrowUpRight size={17} />
        </button>

        {sent && (
          <p className="deletion-feedback" role="status">
            Seu aplicativo de e-mail deve ter sido aberto com a solicitação. Envie a mensagem para concluir o pedido. Se não abrir, escreva diretamente para {CONTACT_EMAIL}.
          </p>
        )}
      </form>

      <h2>Quais dados podem ser excluídos</h2>
      <p>
        Após a validação do pedido, poderão ser excluídos ou desvinculados os dados pessoais associados à conta que sejam elegíveis para exclusão, como informações de perfil, dados de acesso e registros relacionados à utilização da plataforma, observadas a titularidade, as permissões e as responsabilidades aplicáveis.
      </p>
      <p>
        Se você utiliza o Kaaby como cliente ou profissional de uma empresa, alguns dados podem ter sido inseridos e ser administrados pela empresa responsável. Nesse caso, talvez seja necessário solicitar também à empresa a exclusão dos registros que ela controla.
      </p>

      <h2>Dados que podem ser mantidos</h2>
      <p>
        Determinadas informações poderão ser mantidas quando necessário para cumprir obrigações legais ou regulatórias, atender solicitações de autoridades, prevenir fraudes, manter a segurança do serviço ou permitir o exercício regular de direitos.
      </p>
      <p>
        Informações mantidas por esses motivos serão limitadas ao necessário para a finalidade que justifica sua conservação. Cópias técnicas e backups poderão seguir os ciclos de retenção dos serviços de infraestrutura utilizados.
      </p>
      <p>
        A exclusão da conta não cancela automaticamente cobranças ou assinaturas contratadas pela Google Play. O cancelamento deve ser feito nas configurações de assinaturas da própria Google Play.
      </p>

      <h2>Prazo de processamento</h2>
      <p>
        As solicitações serão analisadas após o recebimento e poderão exigir confirmação de identidade ou esclarecimentos adicionais. O tratamento do pedido observará os prazos e requisitos previstos na legislação aplicável.
      </p>
      <p>
        Para mais detalhes sobre o tratamento de dados, consulte a <a href="/privacidade">Política de Privacidade</a>. Dúvidas podem ser enviadas para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <a className="back-link" href="/">← Voltar para o site</a>
    </main>
  )
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const legal = path === '/privacidade'
    ? 'privacy'
    : path === '/termos'
      ? 'terms'
      : null

  const deletion = path === '/exclusao-de-conta'

  return (
    <div className="site-shell">
      <Header />
      {deletion
        ? <AccountDeletionPage />
        : legal
          ? <LegalPage type={legal} />
          : <Home />}
      <Footer />
    </div>
  )
}
