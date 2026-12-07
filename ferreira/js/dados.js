/* =========================================================
   DADOS DA PÁGINA FERREIRA & FERREIRA
   Edite aqui sem mexer no resto do código
   (campos vazios "" somem do site automaticamente)
   ========================================================= */

const PERFIL = {
  empresa: "Ferreira & Ferreira",
  empresaSub: "Engenharia e Arquitetura",
  responsavel: "Samuel Ferreira",
  crea: "CREA 5071181225",
  cau: "CAU A145352-1",
  regiao: "Taubaté e Vale do Paraíba — SP",
  whatsapp: "5512991861246", // só números: 55 + DDD + número
  whatsapp2: "(12) 99100-8167",
  email: "ferreira.engarq@gmail.com",
  instagram: "ferreira.engarq",
};

/* Os "status" desta página são as áreas de atuação (viram os filtros da galeria). */
const ROTULOS_STATUS = {
  projetos: "Projetos",
  vistorias: "Vistorias e laudos",
  regularizacao: "Regularização",
  obras: "Obras e reformas",
  topografia: "Topografia",
};

/* Gera a lista de fotos de uma pasta: fotos("residencia", 3) -> img/trabalhos/residencia/01.jpg … 03.jpg */
const fotos = (pasta, n) =>
  Array.from({ length: n }, (_, k) => `img/trabalhos/${pasta}/${String(k + 1).padStart(2, "0")}.jpg`);

const IG = (codigo) => `https://www.instagram.com/ferreira.engarq/p/${codigo}/`;

/*
  status: uma das chaves de ROTULOS_STATUS
  fotos: lista de imagens (a primeira é a capa)
  instagram: link opcional para o post
*/
const PROJETOS = [
  {
    titulo: "Projeto de residência contemporânea",
    categoria: "Projeto arquitetônico",
    status: "projetos",
    local: "Taubaté e região",
    descricao:
      "Casa em dois pavimentos com garagem no subsolo, pé-direito duplo e fachada em vidro e madeira. O projeto completo inclui arquitetônico, interiores e projeto legal para aprovação na prefeitura, além de consultoria para o financiamento.",
    fotos: fotos("residencia", 3),
    instagram: IG("Cu0SsNesVFA"),
  },
  {
    titulo: "Vistoria de recebimento de imóvel novo",
    categoria: "Vistoria",
    status: "vistorias",
    local: "Apartamentos e casas novas",
    descricao:
      "Antes de pegar as chaves, a vistoria confere acabamentos, instalações, esquadrias, impermeabilização e tudo o que a construtora precisa corrigir. Você recebe um relatório técnico para cobrar os reparos ainda na entrega e evitar dor de cabeça depois.",
    fotos: fotos("recebimento", 5),
    instagram: IG("DWQNDoFDQaY"),
  },
  {
    titulo: "Inspeção predial (NBR 16747)",
    categoria: "Laudo técnico",
    status: "vistorias",
    local: "Condomínios, casas e comércios",
    descricao:
      "Avaliação da saúde da edificação: fissuras, infiltrações, estrutura, fachada e sistemas prediais. O laudo segue a NBR 16747 e classifica cada problema por prioridade, com orientação de manutenção.",
    fotos: fotos("inspecao", 2),
    instagram: IG("Cu4PbFbuH87"),
  },
  {
    titulo: "Vistoria cautelar de vizinhança",
    categoria: "Vistoria",
    status: "vistorias",
    local: "Antes de construir ou reformar",
    descricao:
      "Registro técnico do estado dos imóveis vizinhos antes do início da obra. Protege quem constrói e quem mora ao lado, e evita discussões sobre trincas e danos que já existiam.",
    fotos: fotos("vizinhanca", 1),
    instagram: IG("CuiUoyCM47g"),
  },
  {
    titulo: "Regularização de imóveis em Taubaté",
    categoria: "Regularização",
    status: "regularizacao",
    local: "Taubaté-SP",
    descricao:
      "Regularização de construções e ampliações na prefeitura, no cartório e na Receita: levantamento, projeto, aprovação e acompanhamento do processo até o imóvel ficar em dia e pronto para vender ou financiar.",
    fotos: fotos("regularizacao", 3),
    instagram: IG("DWQcjWAjV4N"),
  },
  {
    titulo: "Construção e reformas",
    categoria: "Obras",
    status: "obras",
    local: "Taubaté e região",
    descricao:
      "Do planejamento à execução: orçamento, cronograma, gerenciamento da obra e as autorizações necessárias, inclusive para reformas em apartamento.",
    fotos: fotos("obras", 3),
    instagram: IG("DWQboNIjWyu"),
  },
  {
    titulo: "Levantamento topográfico",
    categoria: "Topografia",
    status: "topografia",
    local: "Terrenos e áreas rurais",
    descricao:
      "Levantamento planimétrico, planialtimétrico e altimétrico e georreferenciamento. É a base para o projeto, para unificar ou desmembrar lotes e para a regularização do terreno.",
    fotos: fotos("topografia", 2),
    instagram: IG("DSYktX-Dc5M"),
  },
];

/* Depoimentos reais de clientes. Enquanto a lista estiver vazia,
   a seção de depoimentos não aparece no site. Exemplo:
   { texto: "…", autor: "Fulano", projeto: "Vistoria de recebimento" } */
const DEPOIMENTOS = [];
