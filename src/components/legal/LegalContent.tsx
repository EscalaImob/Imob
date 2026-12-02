export type LegalDocument = "terms" | "privacy";

export const legalDocuments = {
  terms: { title: "Termos de Uso", path: "/termos-de-uso/" },
  privacy: { title: "Política de Privacidade", path: "/politica-de-privacidade/" },
} as const;
export const dataDeletionPath = "/exclusao-de-dados/";

export const WHATSAPP_DISPLAY = "+55 48 9995-7901";
export const PRIVACY_EMAIL = "thifi.contato.oficial@gmail.com";
export const LEGAL_UPDATED = "2 de dezembro de 2026";
export const COMPANY = {
  name: "THIFI SOLUCOES DIGITAIS LTDA",
  tradeName: "THIFI",
  cnpj: "66.703.366/0001-35",
  address: "Quadra 205, Lote 9, Sul (Águas Claras), Brasília/DF, CEP 71.925-000",
} as const;

function Company() {
  return <><strong>{COMPANY.name}</strong> (nome fantasia {COMPANY.tradeName}), CNPJ {COMPANY.cnpj}, com sede em {COMPANY.address}</>;
}

function Contact() {
  return <>pelo e-mail <strong>{PRIVACY_EMAIL}</strong> ou pelo WhatsApp <strong>{WHATSAPP_DISPLAY}</strong></>;
}

function TermsContent({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <>
      <p><strong>Última atualização:</strong> {LEGAL_UPDATED}.</p>

      <Heading>1. Quem somos e o que estes Termos regulam</Heading>
      <p>A Escala IMOB é uma marca operada por <Company />, aqui chamada de “Escala IMOB” ou “nós”. Estes Termos regulam o uso do site <strong>escalaimob.com.br</strong>, do Diagnóstico Escala IMOB e da plataforma Escala IMOB (CRM imobiliário oferecido como software por assinatura, incluindo integrações opcionais com Facebook, Instagram e WhatsApp), aqui chamada de “Plataforma”.</p>
      <p>Quem acessa o site ou o Diagnóstico é chamado de “visitante”. A imobiliária, corretor ou empresa que contrata a Plataforma é chamada de “Cliente”, e as pessoas que o Cliente cadastra para usar a Plataforma são chamadas de “Usuários”.</p>

      <Heading>2. Site e Diagnóstico</Heading>
      <p>O Diagnóstico tem finalidade informativa e comercial. As respostas ajudam a Escala IMOB a compreender o momento profissional do participante e a direcionar uma conversa com um especialista. Ao concluir o Diagnóstico, você solicita contato pelos dados informados, inclusive por WhatsApp e e-mail, para continuidade do atendimento. O Diagnóstico e as conversas dele decorrentes não garantem resultado comercial, financeiro ou de vendas.</p>

      <Heading>3. Contratação e conta na Plataforma</Heading>
      <p>O acesso à Plataforma depende de contratação. Preço, plano, prazo, forma de pagamento e eventuais condições específicas constam da proposta ou do pedido comercial aceito pelo Cliente, que prevalece sobre estes Termos no que for específico. O Cliente indica um administrador, que cria e gerencia os Usuários da sua organização e define os papéis e permissões de cada um.</p>
      <p>Cada Usuário deve manter suas credenciais em sigilo, usar senha própria e comunicar imediatamente qualquer uso não autorizado. O Cliente responde pelos atos praticados pelos seus Usuários na Plataforma.</p>

      <Heading>4. Licença de uso</Heading>
      <p>Enquanto a contratação estiver vigente, concedemos ao Cliente uma licença limitada, não exclusiva e intransferível para usar a Plataforma em sua atividade profissional. Não há cessão de código-fonte nem de propriedade intelectual. É proibido copiar, revender, sublicenciar, fazer engenharia reversa ou contornar limites técnicos e de segurança da Plataforma.</p>

      <Heading>5. Dados inseridos pelo Cliente</Heading>
      <p>Os dados que o Cliente insere ou recebe na Plataforma (por exemplo, leads, contatos, imóveis, proprietários, negociações, contratos, vistorias, conversas e campanhas) pertencem ao Cliente. Em relação aos dados pessoais desses conteúdos, o Cliente é o controlador e a Escala IMOB atua como operadora, nos termos da seção 9.</p>
      <p>O Cliente declara que tem base legal para tratar os dados que insere, que informou os titulares quando necessário e que obteve as autorizações exigidas, inclusive para contato por WhatsApp, Instagram, Messenger ou e-mail.</p>

      <Heading>6. Integrações com a Meta (Facebook, Instagram e WhatsApp)</Heading>
      <p>As integrações são opcionais e só funcionam depois que um administrador do Cliente conecta, pelo fluxo oficial de autorização da Meta, as Páginas, contas do Instagram ou números do WhatsApp que ele mesmo administra. A Plataforma usa as permissões concedidas apenas para as funções que o Cliente ativar, como receber leads de formulários, receber e responder mensagens, consultar métricas e gerenciar campanhas.</p>
      <p>O Cliente deve cumprir os termos e as políticas da Meta, inclusive as políticas comerciais do WhatsApp, e é responsável pelo conteúdo das mensagens e campanhas enviadas e pelos valores investidos em anúncios. A conexão pode ser revogada a qualquer momento na própria Plataforma ou nas configurações da Meta. A disponibilidade dessas funções depende da Meta, que pode alterá-las ou suspendê-las.</p>

      <Heading>7. Uso aceitável</Heading>
      <p>É proibido usar a Plataforma para enviar mensagens não solicitadas em massa (spam), praticar fraude, discriminação ou assédio, violar direitos de terceiros, tratar dados pessoais sem base legal, inserir código malicioso, tentar acessar dados de outra organização ou sobrecarregar a infraestrutura. Podemos suspender o acesso, de forma proporcional, para interromper uma violação ou um risco de segurança, comunicando o Cliente.</p>

      <Heading>8. Disponibilidade, suporte e alterações</Heading>
      <p>Adotamos medidas razoáveis para manter a Plataforma disponível, mas não garantimos funcionamento ininterrupto ou livre de erros, salvo nível de serviço expressamente previsto na proposta comercial. Podemos realizar manutenções e atualizar funcionalidades. Mudanças relevantes que reduzam funcionalidades contratadas serão comunicadas com antecedência razoável.</p>

      <Heading>9. Tratamento de dados pessoais em nome do Cliente</Heading>
      <p>Quando trata dados pessoais inseridos pelo Cliente ou recebidos por suas integrações, a Escala IMOB atua como operadora e se compromete a:</p>
      <ol>
        <li>tratar esses dados apenas para prestar a Plataforma e conforme as instruções do Cliente, sem usá-los para finalidades próprias e sem vendê-los;</li>
        <li>manter os dados de cada organização logicamente separados e acessíveis somente aos Usuários autorizados por ela;</li>
        <li>exigir confidencialidade das pessoas autorizadas a acessar a infraestrutura;</li>
        <li>usar apenas suboperadores necessários à operação (como provedores de nuvem e a própria Meta, nas integrações ativadas) e informar o Cliente sobre eles quando solicitado;</li>
        <li>apoiar o Cliente, no que estiver ao seu alcance, no atendimento a pedidos de titulares e a autoridades;</li>
        <li>comunicar ao Cliente, em prazo razoável, incidente de segurança que possa acarretar risco ou dano relevante aos titulares;</li>
        <li>ao término da contratação, disponibilizar a exportação dos dados pelo período previsto na proposta comercial e, depois, excluí-los ou anonimizá-los, ressalvadas as hipóteses legais de conservação.</li>
      </ol>

      <Heading>10. Confidencialidade e propriedade intelectual</Heading>
      <p>Cada parte manterá em sigilo as informações não públicas da outra a que tiver acesso. Marcas, identidade visual, textos, software e demais conteúdos da Escala IMOB são protegidos e não podem ser reproduzidos ou explorados sem autorização.</p>

      <Heading>11. Responsabilidade</Heading>
      <p>A Escala IMOB não responde por decisões comerciais do Cliente, por conteúdo inserido ou enviado pelos Usuários, por indisponibilidade de serviços de terceiros (como a Meta) nem por danos indiretos ou lucros cessantes. Salvo dolo, culpa grave ou disposição legal em contrário, a responsabilidade total da Escala IMOB fica limitada ao valor pago pelo Cliente nos 12 meses anteriores ao fato. Estas limitações não afastam direitos irrenunciáveis previstos no Código de Defesa do Consumidor, quando aplicável.</p>

      <Heading>12. Vigência, cancelamento e suspensão</Heading>
      <p>A contratação vigora pelo prazo previsto na proposta comercial. Qualquer parte pode encerrá-la conforme as condições ali previstas. O inadimplemento ou a violação destes Termos pode levar à suspensão do acesso, depois de comunicação ao Cliente, salvo em caso de risco de segurança.</p>

      <Heading>13. Alterações destes Termos</Heading>
      <p>Estes Termos podem ser atualizados para refletir mudanças no serviço, na operação ou em requisitos legais. A versão vigente é a publicada neste site, com a data de atualização. Mudanças relevantes para Clientes serão comunicadas com antecedência razoável.</p>

      <Heading>14. Lei aplicável e foro</Heading>
      <p>Estes Termos são regidos pelas leis do Brasil. Fica eleito o foro de Brasília/DF, ressalvado o direito do consumidor de propor ação no foro do seu domicílio.</p>

      <Heading>15. Contato</Heading>
      <p>Dúvidas sobre estes Termos podem ser enviadas <Contact />.</p>
    </>
  );
}

function PrivacyContent({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <>
      <p><strong>Última atualização:</strong> {LEGAL_UPDATED}.</p>

      <Heading>1. Quem trata seus dados</Heading>
      <p>A Escala IMOB é uma marca operada por <Company />. Esta Política explica como tratamos dados pessoais no site <strong>escalaimob.com.br</strong>, no Diagnóstico Escala IMOB e na plataforma Escala IMOB (“Plataforma”), inclusive nas integrações opcionais com Facebook, Instagram e WhatsApp.</p>
      <ul>
        <li><strong>Site, Diagnóstico e contas de Usuários:</strong> a Escala IMOB é a controladora.</li>
        <li><strong>Dados que imobiliárias e corretores clientes inserem ou recebem na Plataforma</strong> (leads, contatos, proprietários, imóveis, negociações, conversas e campanhas): o cliente é o controlador e a Escala IMOB atua como operadora, tratando esses dados apenas para prestar o serviço contratado. Se você é lead ou contato de um cliente, procure diretamente a imobiliária ou o corretor. Também podemos encaminhar seu pedido a eles.</li>
      </ul>

      <Heading>2. Dados que tratamos</Heading>
      <ul>
        <li><strong>Diagnóstico:</strong> nome, WhatsApp, e-mail, área de atuação, Instagram, cidade e estado, objetivo, prioridade informada, data e hora do envio, identificador do envio e origem do cadastro.</li>
        <li><strong>Conta de Usuário:</strong> nome, e-mail, telefone, organização, papel e permissões, registros de acesso e de auditoria (ações realizadas, data e hora).</li>
        <li><strong>Dados dos clientes na Plataforma:</strong> os dados cadastrados pelo cliente sobre leads, contatos, proprietários, imóveis, visitas, negociações, contratos, vistorias e tarefas.</li>
        <li><strong>Integrações com a Meta, quando ativadas pelo cliente:</strong> identificadores e nomes das Páginas, contas do Instagram e números do WhatsApp conectados; tokens de acesso concedidos; leads de formulários de anúncios (os campos que o cliente configurou no formulário); mensagens trocadas com o perfil comercial do cliente (conteúdo, remetente, identificador e horário); e métricas de campanhas e anúncios.</li>
      </ul>
      <p>Não pedimos nem tratamos intencionalmente dados pessoais sensíveis. Evite inseri-los na Plataforma quando não forem necessários.</p>

      <Heading>3. Para que usamos e com qual base legal</Heading>
      <ul>
        <li>Responder ao Diagnóstico e entrar em contato com você: procedimentos preliminares a contrato solicitados por você e legítimo interesse.</li>
        <li>Prestar a Plataforma, autenticar Usuários, separar os dados de cada organização e executar as integrações ativadas: execução de contrato.</li>
        <li>Segurança, prevenção a fraudes e registros de auditoria: legítimo interesse e cumprimento de obrigação legal, como a guarda de registros de acesso a aplicações prevista no Marco Civil da Internet.</li>
        <li>Cumprir obrigações legais, regulatórias e fiscais e exercer direitos em processos: obrigação legal e exercício regular de direitos.</li>
      </ul>
      <p>Não vendemos dados pessoais, não os usamos para publicidade de terceiros e não usamos dados recebidos da Meta para finalidade diferente da função que o cliente ativou.</p>

      <Heading>4. Compartilhamento e suboperadores</Heading>
      <p>Compartilhamos dados apenas na medida necessária, com:</p>
      <ul>
        <li>provedores de infraestrutura e tecnologia: Amazon Web Services (hospedagem, banco de dados e processamento), GitHub (hospedagem do site) e Google Workspace/Google Cloud (operação e registros do Diagnóstico);</li>
        <li>Meta Platforms (Facebook, Instagram e WhatsApp), somente quando o cliente ativa uma integração, para enviar e receber os dados dessa integração;</li>
        <li>autoridades públicas, quando houver obrigação legal ou ordem válida.</li>
      </ul>

      <Heading>5. Transferência internacional</Heading>
      <p>Alguns provedores, como a Meta, o GitHub e o Google, podem tratar dados fora do Brasil. Nesses casos, utilizamos fornecedores que adotam cláusulas contratuais e mecanismos de transferência previstos na legislação aplicável. A infraestrutura principal da Plataforma na AWS fica na região de São Paulo (sa-east-1).</p>

      <Heading>6. Por quanto tempo guardamos</Heading>
      <ul>
        <li><strong>Diagnóstico:</strong> enquanto durar o atendimento e o relacionamento comercial. Os dados são excluídos ou anonimizados quando deixarem de ser necessários ou mediante solicitação, ressalvadas as hipóteses legais de conservação.</li>
        <li><strong>Dados dos clientes na Plataforma:</strong> durante a vigência da contratação, conforme as instruções do cliente. Ao término, ficam disponíveis para exportação pelo período previsto na proposta comercial e depois são excluídos ou anonimizados, ressalvadas as hipóteses legais de conservação.</li>
        <li><strong>Registros de auditoria da Plataforma:</strong> pelo prazo configurado pelo cliente (de 30 a 730 dias).</li>
        <li><strong>Registros de acesso a aplicações:</strong> pelo prazo mínimo de 6 meses exigido pelo Marco Civil da Internet.</li>
        <li><strong>Eventos técnicos recebidos da Meta</strong> ainda não processados: são descartados da fila de processamento em até 30 dias. As conversas e os leads já incorporados seguem a regra dos dados dos clientes.</li>
        <li><strong>Tokens de acesso da Meta:</strong> deixam de ser usados quando a integração é revogada.</li>
      </ul>

      <Heading>7. Seus direitos</Heading>
      <p>Nos termos da LGPD, você pode solicitar confirmação da existência de tratamento, acesso, correção, anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos, portabilidade, informação sobre compartilhamentos, eliminação de dados tratados com consentimento e revogação do consentimento, além de se opor a tratamentos irregulares e peticionar à Autoridade Nacional de Proteção de Dados (ANPD). Para dados em que atuamos como operadora, encaminharemos seu pedido ao cliente controlador. As instruções para pedir exclusão estão na página <a href={dataDeletionPath}>Exclusão de dados</a>.</p>

      <Heading>8. Segurança</Heading>
      <p>Adotamos medidas técnicas e organizacionais compatíveis com o serviço, entre elas: comunicação criptografada (HTTPS/TLS); autenticação de Usuários e controle de acesso por papéis e permissões; separação lógica dos dados de cada organização; criptografia em repouso do banco de dados, feita pelo provedor de nuvem; criptografia adicional, na camada de aplicação, dos tokens de acesso das integrações; registros de auditoria; e acesso administrativo restrito. Nenhum sistema é totalmente imune a incidentes. Se ocorrer um incidente que possa acarretar risco ou dano relevante, comunicaremos os afetados e a ANPD conforme a regulamentação.</p>

      <Heading>9. Cookies e armazenamento no navegador</Heading>
      <p>O site e a Plataforma usam apenas o armazenamento estritamente necessário para funcionar, como manter a sessão do Usuário autenticado. Não usamos cookies de publicidade de terceiros.</p>

      <Heading>10. Crianças e adolescentes</Heading>
      <p>O site e a Plataforma são destinados a profissionais e empresas e não se dirigem a menores de 18 anos.</p>

      <Heading>11. Canal de privacidade</Heading>
      <p>Para exercer direitos, esclarecer dúvidas ou falar sobre privacidade, entre em contato <Contact />. Este é o canal de comunicação com os titulares e com a ANPD para os fins da LGPD.</p>

      <Heading>12. Atualizações desta Política</Heading>
      <p>Esta Política pode ser atualizada para refletir mudanças no serviço, na infraestrutura ou na legislação. A versão vigente fica disponível neste site, com a data de atualização.</p>
    </>
  );
}

export function LegalContent({ document, heading = "h3" }: { document: LegalDocument; heading?: "h2" | "h3" }) {
  return document === "terms" ? <TermsContent heading={heading} /> : <PrivacyContent heading={heading} />;
}
