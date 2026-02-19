// Dados-base da S.I.S.A. (Sociedade Internacional e Sigilo da Aura)
// Estrutura pensada para UI e export público em /public/data/sisa.json

export const sisa = {
  id: 'sisa',
  title: 'S.I.S.A.',
  subtitle: 'Sociedade Internacional e Sigilo da Aura',
  summary:
    'A S.I.S.A. existe para manter a Aura fora dos olhos do mundo comum — e para controlar o estrago quando isso falha. Ela investiga, julga, pune e coordena operações e acordos internacionais envolvendo aprimorados.',
  departments: [
    {
      id: 'tribunal-internacional-da-aura',
      name: 'TRIBUNAL INTERNACIONAL DA AURA',
      text: 'Instância internacional para julgar violações graves do sigilo e crimes transnacionais envolvendo Aura.',
    },
    {
      id: 'centro-de-estudo-e-avanco-da-aura',
      name: 'CENTRO DE ESTUDO E AVANÇO DA AURA',
      text: 'Pesquisa aplicada, protocolos e padronização técnica do uso/risco da Aura.',
    },
    {
      id: 'departamento-de-controle-da-aura',
      name: 'Departamento de Controle da Aura',
      text: 'Monitoramento, registro e medidas de contenção quando o sigilo entra em risco.',
    },
    {
      id: 'conselho-de-seguranca-da-aura',
      name: 'Conselho de Segurança da Aura',
      text: 'Resposta a crises e deliberação sobre contenção, sanções e operações de alto impacto.',
    },
    {
      id: 'comissao-especial-da-aura',
      name: 'Comissão Especial da Aura',
      text: 'Força-tarefa temporária para incidentes críticos, eventos extraordinários e missões emergenciais.',
    },
    {
      id: 'operacoes-especiais',
      name: 'Operações Especiais',
      text: 'Intervenção de campo quando o sigilo precisa ser protegido “na marra”.',
    },
    {
      id: 'tribunal-superior-da-aura',
      name: 'Tribunal Superior da Aura',
      text: 'Instância superior: revisão de decisões, interpretação do Estatuto e uniformização de precedentes.',
    },
    {
      id: 'departamento-de-investigacao',
      name: 'Departamento de Investigação',
      text: 'Investigação de violações, coleta de provas e rastreio de agentes e redes ilegais.',
    },
    {
      id: 'comissao-executiva',
      name: 'Comissão Executiva',
      text: 'Gestão e execução administrativa das decisões, recursos e operações da S.I.S.A.',
    },
    {
      id: 'cooperacao-internacional-da-aura',
      name: 'Cooperação Internacional da Aura',
      text: 'Acordos, coordenação com governos e mediação logística entre jurisdições.',
    },
    {
      id: 'conselho-cientifico-da-aura',
      name: 'Conselho Científico da Aura',
      text: 'Avaliação científica de pesquisas, riscos e protocolos — o “freio técnico” do sistema.',
    },
    {
      id: 'conselho-geral-das-nacoes',
      name: 'Conselho Geral das Nações',
      text: 'Câmara de articulação política entre nações parceiras e diretrizes de cooperação internacional.',
    },
    {
      id: 'comite-de-etica-e-fiscalizacao',
      name: 'Comitê de Ética e Fiscalização',
      text: 'Fiscalização, auditoria e limites éticos sobre pesquisas e operações envolvendo Aura.',
    },
    {
      id: 'comite-de-relacoes-e-conflitos',
      name: 'Comitê de Relações e Conflitos',
      text: 'Mediação de disputas, prevenção de escaladas e resolução de conflitos entre partes envolvidas.',
    },
  ],
  statute: {
    id: 'estatuto',
    title: 'O Estatuto',
    preamble:
      'Em razão do surgimento das primeiras linhagens de portadores da Aura e da necessidade de proteger o conhecimento e as tradições que envolvem esse poder, institui-se o presente Estatuto. Este documento estabelece as normas que devem ser respeitadas por todos os membros das Famílias Sanctus, visando a perpetuação de seus valores, a manutenção da ordem interna e a boa convivência entre as linhagens.',
    sections: [
      {
        id: '1-sigilo-da-aura',
        title: '1§. Sigilo da Aura',
        text:
          'Todos os membros das Famílias Sanctus devem manter a existência e a natureza da Aura em contínuo e permanente segredo diante das pessoas comuns.\n\n' +
          '1.1. A “Aura” é entendida como a essência ou poder especial que cada família detém, e que a distingue do restante da sociedade.\n' +
          '1.2. É vedado a qualquer membro revelar detalhes de sua capacidade ou de outros membros a pessoas externas aos Sanctus. A violação dessa regra constitui falta gravíssima e pode resultar em punições decididas em assembleia especial.\n' +
          '1.3. Exceção: Apenas em casos de força maior, quando a vida de um membro ou o segredo maior da comunidade Sanctus estiver em risco imediato, pequenas manifestações podem ser reveladas. Contudo, logo após o evento, deve-se justificar o ocorrido perante a S.I.S.A. (vide 8§) e às Famílias envolvidas.',
      },
      {
        id: '2-iniciacao-obrigatoria',
        title: '2§. Iniciação Obrigatória',
        text:
          'Todos os membros das Famílias Sanctus devem passar pelo rito de Iniciação ao completarem 18 anos, momento em que a Aura está em seu clímax para liberação.\n\n' +
          '2.1. O rito de Iniciação é um evento sagrado e de grande importância simbólica, durante o qual o jovem membro recebe, de forma cerimonial, o reconhecimento oficial de seu poder.\n' +
          '2.2. O não comparecimento ou a recusa em participar da Iniciação pode acarretar em restrição de direitos dentro da comunidade Sanctus, incluindo a perda de status na linhagem e possíveis penalidades definidas em assembleia.\n' +
          '2.3. Cada família pode possuir aspectos culturais próprios em sua cerimônia de Iniciação, mas deve respeitar as diretrizes gerais definidas pelo Conselho das Famílias e pela S.I.S.A.',
      },
      {
        id: '3-continuidade-das-familias',
        title: '3§. Continuidade das Famílias',
        text:
          'Se uma família Sanctus deixar de existir por catástrofe, doença ou falta de herdeiros, uma nova família será escolhida por assembleia, reunindo todas as Famílias Sanctus, para ocupar o lugar vago.\n\n' +
          '3.1. A família escolhida passará a integrar o Rol de Genealogias do Livro Sagrado, sendo reconhecida como herdeira legítima do legado Sanctus.\n' +
          '3.2. Para ser selecionada, a família aspirante deve apresentar provas de seu potencial ou vínculo com a Aura. Cabe ao Conselho avaliar a autenticidade desses laços.\n' +
          '3.3. Em caso de desacordo na assembleia, será convocado um Conclave extraordinário ou instância similar para a deliberação final.',
      },
      {
        id: '4-casamentos-e-aliancas',
        title: '4§. Casamentos e Alianças',
        text:
          'É expressamente proibido o casamento de membros das Famílias Sanctus com qualquer outra família fora do círculo Sanctus, ainda que sejam famílias nobres.\n\n' +
          '4.1. O casamento deve ocorrer apenas entre membros Sanctus, mesmo se forem de uma mesma linhagem. A manutenção do poder da Aura e da tradição justifica essa prática.\n' +
          '4.2. Membros que se casarem fora das Famílias Sanctus serão automaticamente desligados de suas obrigações e privilégios, conforme decisão em assembleia, podendo perder o direito de participação nos ritos, reuniões e na linha sucessória.\n' +
          '4.3. União consanguínea muito próxima (como pai/filha, irmão/irmã, etc.) não é recomendada e pode ser regulamentada por cada família, desde que observada a lei interna e as orientações de saúde estabelecidas pelo Conselho das Famílias.',
      },
      {
        id: '5-sucessao-da-lideranca-geral',
        title: '5§. Sucessão da Liderança Geral',
        text:
          'Quando o líder supremo dos Sanctus (a mais alta autoridade reconhecida no momento) falecer, seu sucessor não será obrigatoriamente o herdeiro direto, mas será escolhido por votação.\n\n' +
          '5.1. Essa votação tem como finalidade evitar a concentração do poder em uma única linhagem, promovendo uma liderança representativa e equilibrada.\n' +
          '5.2. Qualquer membro das Famílias Sanctus que tenha passado pela Iniciação (vide 2§) e que atenda aos critérios estabelecidos pelas Famílias (honra, feitos, reputação) pode se candidatar.\n' +
          '5.3. O processo eleitoral ocorrerá em assembleia especial, com cada família apresentando um voto unitário ou proporcional ao número de membros, conforme regimento interno acordado.',
      },
      {
        id: '6-proibicao-de-agressao-direta',
        title: '6§. Proibição de Agressão Direta',
        text:
          'É expressamente proibida a agressão direta entre as Famílias Sanctus, seja por vingança, ganho pessoal ou qualquer outro motivo.\n\n' +
          '6.1. Conflitos devem ser resolvidos exclusivamente por meio de conciliação, mediação ou julgamento interno, supervisionado pelas autoridades reconhecidas (líder em exercício ou assembleia convocada).\n' +
          '6.2. Em caso de agressão comprovada, os envolvidos estarão sujeitos a sanções, como suspensão temporária dos direitos, banimento de eventos ou, em casos extremos, expulsão definitiva da comunidade Sanctus.\n' +
          '6.3. Se uma família inteira estiver envolvida em atos de violência, a punição pode envolver a perda de privilégios em votações e a suspensão do direito de voz ou voto em assembleias.',
      },
      {
        id: '7-o-conclave',
        title: '7§. O Conclave',
        text:
          '7.1. Instituição pelo Prioratus Sanctus: O Conclave foi criado por determinação de Prioratus Sanctus, após seu servo mais leal que se tornou o primeiro vencedor do torneio ter lhe feito um pedido especial.\n\n' +
          '7.1.1. O servo, outrora escravo, conquistou sua liberdade ao vencer o Conclave inaugural e solicitou que esse evento fosse realizado anualmente, possibilitando que outros em situação semelhante pudessem também alcançar a liberdade ou um futuro melhor pela benevolência do líder dos Sanctus.\n\n' +
          '7.2. Participantes e Objetivo:\n' +
          'O Conclave reúne doze aprimorados, não pertencentes às Famílias Sanctus, escolhidos a dedo para lutarem em nome das Famílias, visando defender ou elevar a reputação de seus patrocinadores.\n' +
          'Os participantes devem estar cientes de que existe risco real de morte durante os combates.\n\n' +
          '7.3. Recompensa ao Campeão:\n' +
          'O vencedor do Conclave tem direito a um pedido ao líder dos Sanctus, e este não poderá recusá-lo, desde que não fira as leis deste Estatuto.\n' +
          'Essa cláusula foi inspirada no desejo do primeiro campeão, que utilizou seu pedido para tornar o Conclave um evento anual, abrindo caminho para a liberdade de outros que demonstrassem valor.\n\n' +
          '7.4. Periodicidade Anual:\n' +
          'Atendendo ao pedido do primeiro vencedor, o Conclave deve ocorrer todos os anos, salvo motivo de força maior que impeça sua realização (como catástrofes naturais ou dissolução dos Sanctus).\n' +
          'Mesmo não sendo parte das Famílias Sanctus, os doze escolhidos tornam-se, durante a competição, uma extensão dos ideais de força, honra e caridade defendidos pelo Prioratus Sanctus e seus sucessores.',
      },
      {
        id: '8-sisa-sociedade-internacional-e-sigilo-da-aura',
        title: '8§. S.I.S.A. – Sociedade Internacional e Sigilo da Aura',
        text:
          'A S.I.S.A. é a organização voltada à manutenção do sigilo da Aura e à coordenação das ações que envolvem aprimorados no mundo inteiro.\n\n' +
          '8.1. Função Principal: Assegurar que o poder da Aura seja mantido em segredo absoluto perante a sociedade comum, zelando pela segurança e reputação das Famílias Sanctus.\n' +
          '8.2. Jurisdicional: A S.I.S.A. pode julgar, investigar e punir aprimorados que violem acordos internacionais de sigilo, bem como transgressões graves a este Estatuto, devendo encaminhá-los a locais de reclusão, se necessário (vide 9§).\n' +
          '8.3. Articulação Global: A S.I.S.A. atua na mediação de conflitos, nas relações intercontinentais entre aprimorados e na proteção contra ameaças externas que possam comprometer o segredo da Aura.',
      },
      {
        id: '9-prisao-dos-ilegais-em-zerneck',
        title: '9§. Prisão dos Ilegais em Zerneck',
        text:
          'Fica estipulado que Zerneck, localizada na Sibéria, será a prisão oficial dos Ilegais, não sendo mais reconhecidos como aprimorados pela S.I.S.A. após cumprirem suas penas.\n\n' +
          '9.1. “Ilegais” são aqueles que transgridem normas fundamentais deste Estatuto ou que utilizam a Aura de forma criminosa, trazendo risco à sociedade e às Famílias Sanctus.\n' +
          '9.2. O período de reclusão será definido em julgamento pela S.I.S.A., variando de acordo com a gravidade dos atos cometidos.\n' +
          '9.3. Após o cumprimento integral da pena, o ex-detento perde qualquer reconhecimento oficial como membro aprimorado, podendo ainda ficar sob observação caso retorne ao convívio de uma das Famílias Sanctus.',
      },
      {
        id: '10-carater-imutavel-do-estatuto',
        title: '10§. Caráter Imutável do Estatuto',
        text:
          'É terminantemente proibida qualquer alteração neste Estatuto, salvo se as Famílias Sanctus forem dissolvidas por maioria absoluta de todas as linhagens.\n\n' +
          '10.1. Enquanto houver quórum mínimo de Famílias Sanctus existentes, este Estatuto permanece em vigor com plena eficácia.\n' +
          '10.2. Qualquer tentativa de modificação por vias ilegítimas será considerada traição aos princípios fundadores, sujeitando os responsáveis a processo e possível punição.\n' +
          '10.3. Em caso de dissolução, todo o conteúdo deste documento deixará de ter efeito, e as Famílias remanescentes decidirão em assembleia como proceder em relação aos segredos da Aura e demais tradições.',
      },
      {
        id: 'disposicoes-finais',
        title: 'DISPOSIÇÕES FINAIS',
        text:
          'Cláusula de Sigilo: O conteúdo integral do presente Estatuto só pode ser revelado a membros iniciados das Famílias Sanctus, sendo confidencial para todo o restante da sociedade.\n\n' +
          'Cláusula de Respeito às Tradições Locais: Cada Família Sanctus pode ter tradições culturais particulares, desde que não violem os artigos deste Estatuto.\n\n' +
          'Cláusula de Unificação: Qualquer disputa de interpretação do Estatuto será solucionada pelo Conselho das Famílias, em conjunto com a S.I.S.A., seja no Conclave (caso relevante) ou em sessão extraordinária convocada para esse fim.',
      },
    ],
  },
};

export default sisa;
