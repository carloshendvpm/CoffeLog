export type GuideArticle = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
};

export const guideArticles: GuideArticle[] = [
  {
    slug: "cafe-especial",
    title: "O que é café especial?",
    summary: "Um ponto de partida simples para entender qualidade, rastreabilidade e cuidado.",
    body: [
      "Café especial é um café avaliado por qualidade sensorial, rastreabilidade e boas práticas de produção. Na xícara, costuma ter mais clareza de doçura, acidez, corpo e finalização.",
      "Para começar, procure cafés com origem identificada, data de torra recente e notas sensoriais descritas de forma objetiva."
    ]
  },
  {
    slug: "primeiro-cafe",
    title: "Como escolher meu primeiro café?",
    summary: "Escolha por método, torra e perfil de sabor antes de buscar termos técnicos.",
    body: [
      "Se você usa V60, Aeropress ou Moka, comece por torras médias. Elas tendem a ser mais fáceis de extrair e equilibram doçura, acidez e corpo.",
      "Notas como chocolate, castanhas e caramelo costumam ser mais familiares. Frutas cítricas e florais podem ser ótimas, mas geralmente pedem mais ajuste de receita."
    ]
  },
  {
    slug: "torras",
    title: "Diferença entre torra clara, média e escura",
    summary: "A torra muda percepção de acidez, doçura, corpo e amargor.",
    body: [
      "Torras claras preservam mais acidez e aromas delicados. Torras médias buscam equilíbrio. Torras escuras aumentam corpo e amargor, mas podem esconder características da origem.",
      "Não existe melhor torra para todo mundo. O melhor caminho é registrar cada preparo e comparar os resultados."
    ]
  },
  {
    slug: "moagem",
    title: "Como escolher a moagem",
    summary: "Moagem controla velocidade de extração e muda a força da bebida.",
    body: [
      "Se o café ficou fraco ou azedo, teste moagem mais fina. Se ficou amargo ou seco, teste moagem mais grossa.",
      "Mude uma variável por vez. Assim você entende o impacto real de cada ajuste."
    ]
  },
  {
    slug: "metodos-basicos",
    title: "Métodos básicos: V60, Prensa Francesa, Aeropress e Moka",
    summary: "Cada método favorece uma experiência diferente na xícara.",
    body: [
      "V60 destaca clareza. Prensa Francesa entrega mais corpo. Aeropress é versátil e tolerante. Moka produz uma bebida intensa para quem gosta de concentração.",
      "Comece com uma receita simples, registre o resultado e ajuste proporção, moagem e tempo aos poucos."
    ]
  },
  {
    slug: "registrar-preparo",
    title: "Como registrar um preparo",
    summary: "Anote dados suficientes para repetir ou melhorar sua próxima xícara.",
    body: [
      "Registre café, método, gramas de café, água, moagem, temperatura, tempo e uma nota pessoal. O comentário é o campo mais importante para aprender.",
      "Depois de alguns registros, padrões começam a aparecer: cafés que combinam com seu método, proporções favoritas e ajustes que funcionam no seu equipamento."
    ]
  }
];

export function findGuideArticle(slug: string) {
  return guideArticles.find((article) => article.slug === slug);
}
