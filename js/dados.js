/* =========================================================
   DADOS DO SITE — edite aqui sem mexer no resto do código
   (campos vazios "" somem do site automaticamente)
   ========================================================= */

const PERFIL = {
  empresa: "Obra Prima",
  empresaSub: "Engenharia",
  responsavel: "Samuel Ferreira",
  titulo: "Engenheiro Civil · Responsável técnico",
  crea: "", // ex.: "CREA-SP 0000000000"
  regiao: "Vale do Paraíba e Litoral Norte — SP",
  whatsapp: "5512992490707", // só números: 55 + DDD + número
  email: "", // ex.: "contato@obraprimaeng.com.br"
  instagram: "obraprimaeng",
  instagramResponsavel: "samuelferreira.eng",
};

/*
  status: "concluido" | "andamento" | "futuro"
  progresso: 0 a 100 (só para "andamento", opcional)
  imagem: caminho opcional, ex.: "img/projetos/deck-ubatuba.jpg"
          (vazio = aparece uma ilustração técnica no lugar)
  instagram: link opcional para o post da obra
*/
const PROJETOS = [
  {
    titulo: "Revitalização de deck de piscina",
    categoria: "Áreas de lazer",
    status: "concluido",
    local: "Cond. Miguel Maurício · Ubatuba-SP",
    ano: "2026",
    descricao:
      "Recuperação completa do deck de madeira da piscina, castigado por sol, maresia e umidade: limpeza, lixamento, tratamento e aplicação de proteção. Mais segurança contra escorregões, mais vida útil e a área de lazer valorizada.",
    imagem: "",
    instagram: "https://www.instagram.com/obraprimaeng/p/DV7bvbaDd8b/",
  },
  {
    titulo: "Demarcação viária do condomínio",
    categoria: "Sinalização viária",
    status: "concluido",
    local: "Cond. Eldorado · São José dos Campos-SP",
    ano: "2025",
    descricao:
      "Pintura de faixas de pedestre, setas de fluxo, vagas e sinalização de piso nas vias internas do condomínio, deixando o trânsito de moradores e visitantes mais organizado e seguro.",
    imagem: "",
    instagram: "https://www.instagram.com/obraprimaeng/p/DRrsDU4jWom/",
  },
  {
    titulo: "Inspeção de caixas de esgoto e gordura",
    categoria: "Inspeção predial",
    status: "concluido",
    local: "Cond. Costa Azul · Ubatuba-SP",
    ano: "2025",
    descricao:
      "Inspeção de todas as caixas de esgoto e de gordura do condomínio para identificar entupimentos, danos e pontos de atenção, com orientação para a manutenção preventiva.",
    imagem: "",
    instagram: "https://www.instagram.com/obraprimaeng/p/DP5Gny7jelo/",
  },
  {
    titulo: "Troca de piso em apartamento",
    categoria: "Reformas",
    status: "concluido",
    local: "Apartamento residencial",
    ano: "2025",
    descricao:
      "Demolição do piso antigo e preparação da base para o novo revestimento, com controle de entulho e cuidado com as áreas comuns do prédio.",
    imagem: "",
    instagram: "https://www.instagram.com/obraprimaeng/reel/DP5Fju-DTl9/",
  },
  {
    titulo: "Pintura de fachada e drenagem do estacionamento",
    categoria: "Fachadas",
    status: "futuro",
    local: "Condomínio · Ubatuba-SP",
    ano: "2026",
    descricao:
      "Visita técnica feita para orçar a pintura da fachada e resolver o problema de drenagem do estacionamento, que acumula água em dias de chuva.",
    imagem: "",
    instagram: "https://www.instagram.com/obraprimaeng/p/DVzl-D4jatg/",
  },
  {
    titulo: "Pintura viária e reforma do muro",
    categoria: "Sinalização viária",
    status: "futuro",
    local: "Cond. Quintas das Flores · São José dos Campos-SP",
    ano: "2025",
    descricao:
      "Visita para orçamento de pintura viária completa e reforma do muro de divisa do condomínio.",
    imagem: "",
    instagram: "https://www.instagram.com/obraprimaeng/p/DKf2yCPP0Jm/",
  },
  {
    titulo: "Reforma e pintura dos halls de 18 blocos",
    categoria: "Reformas",
    status: "futuro",
    local: "Condomínio · São José dos Campos-SP",
    ano: "2025",
    descricao:
      "Visita para orçamento de reforma e pintura interna dos halls de entrada de 18 blocos residenciais.",
    imagem: "",
    instagram: "https://www.instagram.com/obraprimaeng/p/DKS_JrRP-r-/",
  },
];

/* Depoimentos reais de clientes. Enquanto a lista estiver vazia,
   a seção de depoimentos não aparece no site. Exemplo:
   { texto: "…", autor: "Fulano, síndico", projeto: "Cond. Tal" } */
const DEPOIMENTOS = [];
