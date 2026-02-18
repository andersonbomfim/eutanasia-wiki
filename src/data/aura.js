// Dados-base da Aura (lore canônico do universo)
// Estrutura pensada para UI e export público em /public/data/aura.json

export const aura = {
  id: 'aura',
  title: 'Aura',
  subtitle: 'Energia vital humana — arma, vício e sentença.',
  summary:
    'A Aura é a energia vital humana. Pouquíssimas famílias conheciam sua existência antes de 1945. Após os experimentos de Meguele em Berlim, o mundo passou a ter “aprimorados”: pessoas capazes de usar Aura. Ela desperta apenas após os 18 anos e o uso excessivo cobra um preço físico real.',
  rules: [
    {
      id: 'despertar',
      title: 'Despertar',
      text: 'A Aura só desperta após os 18 anos. Antes disso, o indivíduo pode ter sinais, mas não acesso pleno.',
    },
    {
      id: 'limite-e-custo',
      title: 'Limite e custo',
      text: 'Uso excessivo causa cansaço extremo, sangramento e pode levar à morte. Aura não é “mana”: é carne.',
    },
    {
      id: 'supremacia-da-aura',
      title: 'Supremacia da Aura',
      text: 'Processo de iniciação que “abre” a Aura de forma consciente. Sem isso, o usuário fica incompleto e instável.',
    },
  ],
  categories: [
    {
      id: 'intensificacao',
      name: 'Intensificação',
      tagline: 'Força, resistência, reflexos e potência em cima do corpo.',
      description:
        'Aprimora atributos físicos e a capacidade de suportar dano/estresse. É a forma mais “visível” de Aura em combate direto.',
    },
    {
      id: 'manipulacao',
      name: 'Manipulação',
      tagline: 'Controle fino: influência, condução, deslocamento, precisão.',
      description:
        'Atua no controle de elementos/forças/condutas com foco em precisão. É a Aura que vence sem barulho.',
    },
    {
      id: 'localizacao',
      name: 'Localização',
      tagline: 'Percepção, rastreio e leitura de presença/assinatura.',
      description:
        'Permite sentir “assinaturas” e mapear alvos/ameaças. É a Aura do caçador e do analista.',
    },
    {
      id: 'transformacao',
      name: 'Transformação',
      tagline: 'Alteração de estado: corpo, matéria, função.',
      description:
        'Muda propriedades do usuário (ou do que ele afeta) por um período. É poderosa e instável quando forçada.',
    },
    {
      id: 'versatilizacao',
      name: 'Versatilização',
      tagline: 'A mais rara: adaptação e combinação de formas.',
      description:
        'Raríssima. Capaz de transitar e combinar padrões de Aura com flexibilidade acima do normal. Quem tem, vira alvo.',
      rare: true,
    },
  ],
  institutions: [
    {
      id: 'sisa',
      name: 'S.I.S.A.',
      year: 1946,
      text: 'Organização internacional criada para regular aprimorados e conter o caos pós-1945.',
    },
  ],
  milestones: [
    {
      id: '1945-revelacao-moderna-da-aura',
      year: 1945,
      event: 'Revelação moderna da Aura',
      text: 'Experimentos de Meguele em Berlim trazem a Aura para o centro da história contemporânea.',
    },
    {
      id: '1946-criacao-da-sisa',
      year: 1946,
      event: 'Criação da S.I.S.A.',
      text: 'Nasce o “controle oficial” dos aprimorados — e uma nova guerra, silenciosa.',
    },
  ],
  glossary: [
    { id: 'aprimorados', term: 'Aprimorados', text: 'Pessoas capazes de usar Aura.' },
    {
      id: 'supremacia-da-aura',
      term: 'Supremacia da Aura',
      text: 'Rito/processo de iniciação que consolida o uso consciente da Aura.',
    },
  ],
};

export default aura;
