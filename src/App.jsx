import { useState } from 'react'
import {
  ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3, Menu, X,
  Users, Bell, ChartNoAxesCombined, Scissors, HeartPulse,
  BriefcaseBusiness, PawPrint, GraduationCap, Sparkles, ShieldCheck,
  Smartphone, CalendarCheck2, Building2, LockKeyhole
} from 'lucide-react'

const APP_URL = 'https://kaaby.vercel.app'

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
  return <header className="header">
    <a className="brand" href="/" onClick={close} aria-label="Kaaby — início"><img src="/kaaby-logo.png" alt="Kaaby" /></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menu">{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav nav-open' : 'nav'}>
      <a href="/#recursos" onClick={close}>Recursos</a><a href="/#segmentos" onClick={close}>Segmentos</a>
      <a href="/#planos" onClick={close}>Planos</a><a href="/#duvidas" onClick={close}>Dúvidas</a>
      <a className="nav-cta" href={APP_URL} target="_blank" rel="noreferrer" onClick={close}>Acessar plataforma <ArrowUpRight size={16}/></a>
    </nav>
  </header>
}

function Footer() {
  return <footer className="footer"><div className="footer-top">
    <div className="footer-brand"><img src="/kaaby-logo.png" alt="Kaaby"/><p>Organização para sua rotina.<br/>Clareza para o seu negócio.</p></div>
    <div className="footer-column"><b>Explore</b><a href="/#recursos">Recursos</a><a href="/#segmentos">Segmentos</a><a href="/#planos">Planos</a></div>
    <div className="footer-column"><b>Institucional</b><a href="/privacidade">Política de Privacidade</a><a href="/termos">Termos de Uso</a><a href="/exclusao-de-conta">Excluir conta e dados</a><a href="mailto:suporte@kaaby.com.br">Contato e suporte</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Kaaby. Todos os direitos reservados.</span><span>kaaby.com.br</span></div></footer>
}

function Home() {
  const [faq, setFaq] = useState(0)
  return <>
    <section className="hero wrap" id="inicio">
      <div className="hero-copy">
        <div className="eyebrow"><i/> GESTÃO PARA NEGÓCIOS QUE ATENDEM</div>
        <h1>Mais organização.<br/><em>Uma rotina mais leve.</em></h1>
        <p className="hero-lead">Agendamentos, clientes, profissionais e atendimentos reunidos em uma plataforma feita para acompanhar o ritmo do seu negócio.</p>
        <div className="hero-actions"><a className="btn btn-primary" href={APP_URL} target="_blank" rel="noreferrer">Conhecer o Kaaby <ArrowUpRight size={18}/></a><a className="btn btn-secondary" href="#recursos">Explorar recursos</a></div>
        <div className="hero-note"><ShieldCheck size={17}/> Sua operação em um só lugar.</div>
      </div>
      <div className="hero-art">
        <div className="art-glow"/>
        <div className="panel">
          <div className="panel-head"><span className="panel-brand"><span className="panel-dot"/> KAABY</span><span className="panel-date">PAINEL DE GESTÃO</span></div>
          <div className="panel-title"><div><small>ORGANIZAÇÃO DA ROTINA</small><h3>Visão geral</h3></div><span className="today">Hoje</span></div>
          <div className="panel-stats"><div><small>Agenda</small><b><CalendarCheck2/> Organizada</b></div><div><small>Equipe</small><b><Users/> Integrada</b></div></div>
          <div className="schedule"><div className="schedule-head"><b>Próximos horários</b><span>VISUAL ILUSTRATIVO</span></div>{[['09:00','Atendimento'],['10:30','Atendimento'],['14:00','Atendimento']].map(([time,label])=><div className="schedule-row" key={time}><span className="schedule-time">{time}</span><span className="schedule-line"/><span>{label}</span><i/></div>)}</div>
          <div className="panel-foot"><span><i/> Exemplo ilustrativo</span><span>kaaby.com.br</span></div>
        </div>
        <div className="floating-card"><span><CalendarDays/></span><div><b>Agenda centralizada</b><small>Mais clareza no seu dia</small></div><Check/></div>
      </div>
    </section>
    <section className="trust"><div><small>UMA PLATAFORMA</small><b>Para diferentes rotinas e negócios</b></div><span><CalendarDays/> Agendamentos</span><span><Users/> Equipes</span><span><Clock3/> Atendimentos</span></section>
    <section className="section wrap" id="recursos"><div className="section-heading"><div className="eyebrow">MAIS CONTROLE, MENOS COMPLICAÇÃO</div><h2>O essencial para <em>organizar sua operação.</em></h2><p>Recursos para acompanhar o dia a dia do negócio sem depender de informações espalhadas.</p></div><div className="feature-grid">{features.map(({icon:Icon,title,text},i)=><article className="feature" key={title}><div className="feature-top"><span><Icon/></span><small>0{i+1}</small></div><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="segment-section" id="segmentos"><div className="wrap section"><div className="section-heading"><div className="eyebrow">FLEXÍVEL PARA SUA REALIDADE</div><h2>Seu segmento.<br/><em>Seu jeito de trabalhar.</em></h2><p>O Kaaby foi pensado para negócios que organizam atendimentos, horários, visitas ou reservas.</p></div><div className="segment-grid">{segments.map(({icon:Icon,name,text})=><div className="segment" key={name}><Icon/><div><b>{name}</b><small>{text}</small></div><ArrowUpRight/></div>)}</div></div></section>
    <section className="section wrap pricing" id="planos"><div className="section-heading"><div className="eyebrow">PLANOS KAABY</div><h2>Escolha como <em>começar.</em></h2><p>Planos para acompanhar o momento da sua empresa. A contratação é feita pela plataforma.</p></div><div className="pricing-grid">
      <article className="price-card"><span className="plan-kicker">MENSAL</span><h3>Flexibilidade para começar</h3><div className="price">R$ 27,99 <small>/mês</small></div><p>Para quem prefere acompanhar o negócio mês a mês.</p><a className="btn btn-secondary" href={APP_URL} target="_blank" rel="noreferrer">Acessar plataforma <ArrowUpRight/></a></article>
      <article className="price-card featured"><span className="featured-label">MELHOR VALOR NO ANO</span><span className="plan-kicker">ANUAL</span><h3>Mais tranquilidade no ano</h3><div className="price">R$ 199,90 <small>/ano</small></div><p>Uma opção anual para manter sua gestão organizada.</p><a className="btn btn-primary" href={APP_URL} target="_blank" rel="noreferrer">Acessar plataforma <ArrowUpRight/></a></article>
    </div><p className="pricing-note">Condições especiais Kaaby Founders disponíveis para empresas elegíveis, conforme regras apresentadas na plataforma.</p></section>
    <section className="closing"><div className="wrap closing-inner"><div className="eyebrow">DÊ O PRÓXIMO PASSO</div><h2>Cuide do seu negócio.<br/><em>Deixe a rotina mais organizada.</em></h2><p>Conheça o Kaaby e descubra uma nova forma de acompanhar sua operação.</p><a className="btn btn-light" href={APP_URL} target="_blank" rel="noreferrer">Acessar o Kaaby <ArrowUpRight/></a></div></section>
    <section className="section wrap faq" id="duvidas"><div className="section-heading"><div className="eyebrow">PERGUNTAS FREQUENTES</div><h2>Ficou com alguma <em>dúvida?</em></h2></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setFaq(faq===i?-1:i)}><span>{q}</span><ChevronDown className={faq===i?'rotated':''}/></button>{faq===i&&<p>{a}</p>}</div>)}</div></section>
  </>
}

function LegalPage({type}) {
  const privacy = type === 'privacy'
  return <main className="legal wrap">
    <div className="eyebrow">KAABY · DOCUMENTOS LEGAIS</div>
    <h1>{privacy ? 'Política de Privacidade' : 'Termos de Uso'}</h1>
    <p className="legal-updated">Última atualização: 21 de dezembro de 2026</p>
    {privacy ? <>
      <p>Esta Política de Privacidade descreve como o aplicativo e a plataforma Kaaby (“Kaaby”, “nós” ou “plataforma”) coletam, utilizam, armazenam e compartilham informações quando você cria uma conta ou utiliza os recursos de gestão de empresas, profissionais, clientes, serviços, agendamentos, atendimentos e notificações.</p>
      <h2>1. Quem é responsável pelo tratamento</h2>
      <p>O serviço Kaaby é disponibilizado pela equipe responsável pelo produto Kaaby. Para assuntos de privacidade, solicitações de titulares e dúvidas sobre esta política, utilize o e-mail <a href="mailto:irvynlabs@gmail.com">suporte@kaaby.com.br</a>. As informações de identificação empresarial do controlador e eventual canal específico do encarregado devem ser consultadas nesta página quando formalmente disponibilizadas.</p>
      <h2>2. Quais informações podemos tratar</h2>
      <p><strong>Cadastro e autenticação:</strong> nome, endereço de e-mail, identificador da conta, tipo de perfil e informações fornecidas durante o cadastro. Se você escolher entrar com o Google, recebemos os dados de perfil disponibilizados pelo Google para autenticar e identificar sua conta, como nome, e-mail e identificador da conta. O Kaaby não recebe nem solicita a senha da sua conta Google.</p>
      <p><strong>Dados da empresa e da equipe:</strong> nome e informações de identificação da empresa, dados de profissionais e membros convidados, funções, permissões e informações necessárias à organização da operação.</p>
      <p><strong>Dados de clientes, serviços e agenda:</strong> informações que a empresa ou seus usuários inserem para gerir clientes, serviços, profissionais, agendamentos, horários, status e histórico de atendimentos. O conteúdo pode incluir nome, contato e observações inseridas pelo próprio negócio.</p>
      <p><strong>Dados de gestão:</strong> informações operacionais e financeiras inseridas pelos usuários, como valores de serviços, receitas previstas ou registradas, despesas e informações relacionadas a recursos de fidelidade ou indicação, quando utilizados.</p>
      <p><strong>Notificações:</strong> se você autorizar notificações no dispositivo ou navegador, podemos tratar o identificador técnico de inscrição push, endpoint e chaves criptográficas de inscrição, além dos dados necessários para direcionar uma notificação à conta correta. O conteúdo da notificação pode incluir avisos de agendamento e informações relacionadas à atividade na plataforma.</p>
      <p><strong>Dados técnicos:</strong> informações técnicas geradas durante o uso, como registros de autenticação, eventos de funcionamento, endereço IP e informações do navegador ou dispositivo quando disponibilizadas pelos serviços de infraestrutura, além de dados necessários para diagnosticar erros, proteger contas e manter a plataforma funcionando.</p>
      <h2>3. Como utilizamos as informações</h2>
      <ul>
        <li>Criar, autenticar e administrar contas e perfis de acesso;</li>
        <li>Disponibilizar agenda, cadastro de clientes, serviços, profissionais e demais recursos de gestão;</li>
        <li>Permitir que empresas e profissionais autorizados consultem e atualizem informações necessárias às suas atividades;</li>
        <li>Enviar notificações solicitadas ou habilitadas pelo usuário;</li>
        <li>Processar assinaturas e verificar o acesso aos recursos contratados;</li>
        <li>Prestar suporte, responder solicitações e comunicar alterações relevantes;</li>
        <li>Prevenir fraude, uso indevido, acessos não autorizados e incidentes de segurança;</li>
        <li>Cumprir obrigações legais e exercer ou defender direitos.</li>
      </ul>
      <h2>4. Com quem as informações podem ser compartilhadas</h2>
      <p>O Kaaby não comercializa dados pessoais. O compartilhamento ocorre apenas quando necessário às finalidades descritas nesta política, conforme a configuração do serviço e a legislação aplicável:</p>
      <ul>
        <li><strong>Dentro da empresa cadastrada:</strong> proprietários, administradores, profissionais e outros usuários autorizados podem acessar informações conforme suas funções e permissões. A empresa que utiliza o Kaaby também pode inserir dados de seus próprios clientes e equipe.</li>
        <li><strong>Supabase:</strong> fornecedor de infraestrutura utilizado para autenticação, banco de dados e processamento/armazenamento das informações necessárias ao funcionamento da plataforma.</li>
        <li><strong>Google:</strong> quando o usuário escolhe autenticação Google, o processo de login envolve os serviços do Google. Se a assinatura for contratada pela Google Play, o Google processa a compra, cobrança e gestão da assinatura segundo suas próprias condições e políticas.</li>
        <li><strong>Serviços de entrega de notificações:</strong> quando as notificações push estão habilitadas, dados técnicos de inscrição e o conteúdo necessário à entrega são encaminhados por serviços de push do navegador ou dispositivo.</li>
        <li><strong>Autoridades e terceiros legitimados:</strong> quando houver obrigação legal, ordem válida, necessidade de proteger direitos, segurança de usuários ou integridade do serviço.</li>
      </ul>
      <p>Esses fornecedores podem tratar dados em infraestrutura localizada em outros países. Quando isso ocorrer, o tratamento e eventual transferência internacional deverão observar os requisitos da legislação aplicável e as salvaguardas pertinentes.</p>
      <h2>5. Dados inseridos por empresas usuárias</h2>
      <p>Quando uma empresa utiliza o Kaaby para cadastrar clientes, profissionais ou atendimentos, ela é responsável por definir a finalidade e a base legal para inserir esses dados e por fornecer as informações e avisos exigidos aos titulares. O Kaaby fornece a ferramenta tecnológica para organizar esses registros e os disponibiliza aos usuários autorizados daquela empresa. Se você é cliente de uma empresa que utiliza o Kaaby e deseja exercer direitos sobre dados inseridos por ela, também poderá precisar contatar diretamente essa empresa.</p>
      <h2>6. Assinaturas e pagamentos</h2>
      <p>Quando uma assinatura é adquirida pela Google Play, o processamento do pagamento é realizado pelo Google. O Kaaby pode receber ou consultar informações necessárias para reconhecer o plano, o estado da assinatura, a vigência e a elegibilidade de acesso. Os dados completos do instrumento de pagamento, como número integral de cartão, são tratados pelo provedor de pagamento e não são solicitados pelo Kaaby para essa finalidade.</p>
      <h2>7. Armazenamento, segurança e retenção</h2>
      <p>As informações são mantidas em serviços de infraestrutura utilizados pelo Kaaby e pelo período necessário para fornecer a plataforma, manter registros operacionais, cumprir obrigações legais, resolver disputas e proteger o serviço. Aplicamos controles técnicos e organizacionais destinados a limitar acessos e proteger os dados, incluindo autenticação e permissões de acesso. Nenhum sistema conectado à internet é capaz de garantir segurança absoluta.</p>
      <p>Os prazos de retenção variam conforme a natureza da informação, a finalidade do tratamento e as obrigações legais. Dados podem permanecer em cópias de segurança por período limitado após uma solicitação de exclusão, até que os ciclos técnicos de retenção sejam concluídos, ou ser mantidos quando houver fundamento legal para isso.</p>
      <h2>8. Seus direitos e como solicitar atendimento</h2>
      <p>Nos termos da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD), você pode solicitar confirmação da existência de tratamento, acesso, correção, anonimização, bloqueio, eliminação, portabilidade quando aplicável, informações sobre compartilhamento e revisão de decisões automatizadas nos limites da lei. Para fazer uma solicitação, escreva para <a href="mailto:suporte@kaaby.com.br">suporte@kaaby.com.br</a>, informe que se trata de uma solicitação de privacidade e descreva o pedido. Poderemos solicitar informações razoáveis para confirmar sua identidade e evitar que dados sejam entregues à pessoa errada.</p>
      <h2>9. Exclusão de conta e dados</h2>
      <p>Para solicitar o encerramento da conta e a exclusão dos dados associados, entre em contato pelo e-mail <a href="mailto:irveynlabs@gmail.com?subject=Solicita%C3%A7%C3%A3o%20de%20exclus%C3%A3o%20de%20conta%20e%20dados">suporte@kaaby.com.br</a>, usando o endereço de e-mail vinculado à conta e identificando o perfil ou empresa relacionado ao pedido. A solicitação será analisada e poderá exigir confirmação de identidade. A exclusão poderá não abranger informações que precisem ser conservadas por obrigação legal, para exercício regular de direitos, prevenção a fraude ou cumprimento de outras hipóteses legais. Dados de clientes inseridos por uma empresa podem exigir solicitação à própria empresa responsável pelo cadastro.</p>
      <h2>10. Crianças e adolescentes</h2>
      <p>O Kaaby é uma plataforma de gestão para negócios. Empresas que utilizem o serviço para organizar atendimentos de crianças ou adolescentes devem assegurar que possuem autorização ou outra base legal adequada e que o tratamento observa o melhor interesse e as regras específicas aplicáveis a esse público.</p>
      <h2>11. Cookies e tecnologias locais</h2>
      <p>O aplicativo e a versão web podem utilizar armazenamento local e tecnologias necessárias para manter a sessão de autenticação, lembrar configurações e permitir o funcionamento dos recursos. O navegador ou dispositivo também pode utilizar mecanismos próprios para notificações push. A remoção de dados do navegador pode encerrar a sessão ou desativar preferências locais, mas não necessariamente exclui os dados mantidos nos servidores.</p>
      <h2>12. Alterações nesta política</h2>
      <p>Esta política pode ser atualizada para refletir mudanças no Kaaby, nos fornecedores, nas funcionalidades ou na legislação. A versão vigente ficará disponível nesta página, com a data da última atualização.</p>
      <h2>13. Contato</h2>
      <p>Para dúvidas, solicitações ou reclamações relacionadas à privacidade e aos dados pessoais, entre em contato pelo e-mail <a href="mailto:irvynlabs@gmail.com">suporte@kaaby.com.br</a>.</p>
    </> : <>
      <h2>1. Aceitação</h2><p>Ao acessar ou utilizar o Kaaby, você declara que leu e aceita estes Termos de Uso. Caso não concorde com as condições, não deverá utilizar a plataforma.</p>
      <h2>2. O serviço</h2><p>O Kaaby é uma plataforma de gestão destinada a negócios que organizam agendamentos, atendimentos, visitas e reservas. Os recursos disponíveis podem variar conforme o perfil da conta, o plano contratado e as atualizações do produto.</p>
      <h2>3. Cadastro e conta</h2><p>O usuário deve fornecer informações corretas e manter a confidencialidade de suas credenciais. O titular da conta é responsável pelas atividades realizadas por meio de seu acesso e por manter atualizados os dados cadastrais.</p>
      <h2>4. Uso por empresas e profissionais</h2><p>Empresas e administradores são responsáveis pelos dados que inserem na plataforma, pelos convites e permissões concedidos à equipe e pela legitimidade do tratamento de informações de seus clientes e profissionais.</p>
      <h2>5. Planos e pagamentos</h2><p>Os preços e condições vigentes são apresentados na plataforma e nos canais de contratação disponíveis. Assinaturas, cobranças, renovações, cancelamentos e reembolsos seguem as condições informadas no canal de compra utilizado, inclusive as regras da Google Play quando a contratação ocorrer por esse canal.</p>
      <h2>6. Uso permitido</h2><p>É proibido utilizar o Kaaby para atividades ilícitas, tentar acessar contas ou dados sem autorização, interferir no funcionamento do serviço, explorar vulnerabilidades ou inserir conteúdo que viole direitos de terceiros.</p>
      <h2>7. Disponibilidade e atualizações</h2><p>O Kaaby poderá receber atualizações, correções e alterações de funcionalidades. Embora busquemos manter o serviço disponível, podem ocorrer interrupções para manutenção, falhas técnicas ou fatores fora do nosso controle.</p>
      <h2>8. Responsabilidades</h2><p>O usuário é responsável pela exatidão das informações inseridas e pelas decisões tomadas com base nos registros da plataforma. O Kaaby é uma ferramenta de apoio à gestão e não substitui obrigações profissionais, regulatórias, fiscais ou legais do negócio.</p>
      <h2>9. Suspensão e encerramento</h2><p>O acesso poderá ser suspenso ou encerrado em caso de violação destes termos, uso abusivo, risco à segurança ou necessidade legal. O usuário pode solicitar o encerramento de sua conta pelos canais de suporte disponíveis.</p>
      <h2>10. Propriedade intelectual</h2><p>A marca, identidade visual, software e demais elementos próprios do Kaaby são protegidos pela legislação aplicável. O uso da plataforma não transfere ao usuário direitos de propriedade intelectual sobre esses elementos.</p>
      <h2>11. Privacidade</h2><p>O tratamento de informações pessoais está descrito na <a href="/privacidade">Política de Privacidade do Kaaby</a>, que integra estes Termos de Uso.</p>
      <h2>12. Alterações e contato</h2><p>Estes termos poderão ser atualizados. Dúvidas podem ser encaminhadas para <a href="mailto:suporte@kaaby.com.br">suporte@kaaby.com.br</a>.</p>
    </>}
    <a className="back-link" href="/">← Voltar para o site</a>
  </main>
}
function AccountDeletionPage() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [details, setDetails] = useState('')
  const [requestType, setRequestType] = useState('account')
  const [sent, setSent] = useState(false)

  const submitRequest = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(requestType === 'account' ? 'Solicitação de exclusão de conta Kaaby' : 'Solicitação de exclusão de dados Kaaby')
    const body = encodeURIComponent(
      `Olá, equipe Kaaby.\n\nSolicito ${requestType === 'account' ? 'a exclusão da minha conta e dos dados associados' : 'a exclusão dos dados especificados abaixo, sem encerrar minha conta'}.\n\nNome: ${name}\nE-mail vinculado à conta: ${email}\nDetalhes: ${details || 'Não informado'}\n\nConfirmo que esta solicitação se refere à minha conta ou aos dados sobre os quais tenho autorização para solicitar a exclusão.`
    )
    window.location.href = `mailto:irvynlabs@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return <main className="legal deletion-page wrap">
    <div className="eyebrow">KAABY · PRIVACIDADE E DADOS</div>
    <h1>Exclusão de conta e dados</h1>
    <p className="legal-updated">Como solicitar a exclusão das suas informações no Kaaby</p>
    <div className="deletion-intro">
      <ShieldCheck />
      <p>Você pode solicitar a exclusão da sua conta Kaaby e dos dados pessoais associados. Também pode pedir a exclusão de dados específicos sem encerrar sua conta.</p>
    </div>

    <h2>Como fazer a solicitação</h2>
    <ol className="deletion-steps">
      <li>Preencha o formulário desta página com seu nome e o e-mail vinculado à conta Kaaby.</li>
      <li>Escolha se deseja excluir a conta inteira ou apenas determinados dados.</li>
      <li>O botão abrirá seu aplicativo de e-mail com a solicitação preparada. Envie a mensagem para <a href="mailto:irvynlabs@gmail.com">suporte@kaaby.com.br</a>.</li>
      <li>A equipe Kaaby poderá entrar em contato para confirmar sua identidade antes de processar o pedido.</li>
    </ol>

    <form className="deletion-form" onSubmit={submitRequest}>
      <h2>Enviar solicitação</h2>
      <label>Tipo de solicitação
        <select value={requestType} onChange={(e) => setRequestType(e.target.value)}>
          <option value="account">Excluir minha conta e os dados associados</option>
          <option value="data">Excluir dados específicos sem excluir minha conta</option>
        </select>
      </label>
      <label>Nome completo
        <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={120} placeholder="Seu nome" />
      </label>
      <label>E-mail vinculado à conta Kaaby
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={160} placeholder="voce@exemplo.com" />
      </label>
      <label>Quais dados deseja excluir? <span>(opcional para exclusão completa)</span>
        <textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={4} placeholder="Descreva os dados específicos, se aplicável." />
      </label>
      <button className="btn btn-primary" type="submit">Preparar e-mail de solicitação <ArrowUpRight size={17}/></button>
      {sent && <p className="deletion-feedback" role="status">Seu aplicativo de e-mail deve ter sido aberto com a solicitação. Envie a mensagem para concluir o pedido. Se não abrir, escreva diretamente para suporte@kaaby.com.br.</p>}
    </form>

    <h2>Quais dados podem ser excluídos</h2>
    <p>Após a validação do pedido, poderemos excluir ou desvincular os dados pessoais associados à conta, como nome, e-mail, informações de perfil, dados de acesso e informações inseridas na plataforma relacionadas à conta, incluindo registros de empresa, equipe, clientes, serviços, agendamentos, notificações e informações de gestão, conforme a titularidade, as permissões e as responsabilidades aplicáveis.</p>
    <p>Se você utiliza o Kaaby como cliente ou profissional de uma empresa, alguns dados podem ter sido inseridos e ser administrados pela empresa responsável. Nesse caso, talvez seja necessário solicitar também à empresa a exclusão dos registros que ela controla.</p>

    <h2>Dados que podem ser mantidos</h2>
    <p>Determinadas informações poderão ser mantidas quando necessário para cumprir obrigações legais ou regulatórias, atender solicitações de autoridades, prevenir fraudes, manter a segurança do serviço ou permitir o exercício regular de direitos. Nesses casos, os dados serão limitados ao necessário e mantidos somente pelo período aplicável à finalidade que justifica sua conservação.</p>
    <p>Após a conclusão da solicitação, os dados dos sistemas ativos serão excluídos em até 30 dias, salvo quando houver fundamento legal para conservação. Cópias residuais em backups poderão permanecer por até 90 dias após a exclusão dos sistemas ativos e serão eliminadas ou sobrescritas ao final desse período. A exclusão da conta não cancela automaticamente cobranças ou assinaturas contratadas pela Google Play; o cancelamento deve ser feito nas configurações de assinaturas da própria Google Play.</p>

    <h2>Prazo de processamento</h2>
    <p>Após recebermos e validarmos a solicitação e confirmarmos a identidade do titular, a exclusão dos dados elegíveis será concluída em até 30 dias. Se forem necessários dados adicionais para confirmar a identidade ou esclarecer o escopo, a contagem do prazo dependerá do recebimento dessas informações.</p>
    <p>Para mais detalhes sobre o tratamento de dados, consulte a <a href="/privacidade">Política de Privacidade</a>. Dúvidas podem ser enviadas para <a href="mailto:irvynlabs@gmail.com">suporte@kaaby.com.br</a>.</p>
    <a className="back-link" href="/">← Voltar para o site</a>
  </main>
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const legal = path === '/privacidade' ? 'privacy' : path === '/termos' ? 'terms' : null
  const deletion = path === '/exclusao-de-conta'
  return <div className="site-shell"><Header/>{deletion ? <AccountDeletionPage/> : legal ? <LegalPage type={legal}/> : <Home/>}<Footer/></div>
}
