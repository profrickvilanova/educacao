const topics = [
{title:"REVIT ARQUITETURA",desc:"Acesso ao conteúdo didático e dicas de boas práticas.",icon:"💡",tint:"#eaf0ff"},
{title:"AUTOCAD",desc:"Acesso ao conteúdo didático e dicas de boas práticas.",icon:"🔬",tint:"#e7f7f3"},
{title:"LEITURA DE PROJETOS",desc:"Acesso ao conteúdo didático e dicas de boas práticas.",icon:"📐",tint:"#fff3df"},
{title:"LETRAMENTO DIGITAL",desc:"Conheça formas de expressão, leitura, escrita, arte e comunicação.",icon:"✍️",tint:"#fcecf1"},
{title:"MS PROJECT",desc:"Reflita sobre recursos naturais, consumo consciente e preservação ambiental.",icon:"🌱",tint:"#e8f6e9"},
{title:"MESTRE DE OBRAS - SMG",desc:"Viaje por diferentes épocas, sociedades, patrimônios e manifestações culturais.",icon:"🏛️",tint:"#f1edff"},
{title:"MESTRE DE OBRAS - SUP",desc:"Entenda territórios, paisagens, população e relações entre pessoas e espaços.",icon:"🌎",tint:"#e8f4ff"},
{title:"LINK DE VÍDEOS",desc:"Aprenda sobre planejamento, orçamento, consumo e escolhas responsáveis.",icon:"💰",tint:"#fff4df"},
{title:"ENTREGA DE EXERCÍCIOS",desc:"Conheça hábitos saudáveis, prevenção, bem-estar e cuidado coletivo.",icon:"❤️",tint:"#ffedf0"},
{title:"ESPAÇO 01",desc:"Desenvolva pensamento computacional criando projetos, códigos e protótipos.",icon:"🤖",tint:"#e9efff"},
{title:"ESPAÇO 02",desc:"Explore áreas profissionais, competências e possibilidades para o futuro.",icon:"🧭",tint:"#f1efff"},
{title:"ESPAÇO 03",desc:"Transforme perguntas em experiências, pesquisas e apresentações criativas.",icon:"🧪",tint:"#e7f7f5"}
];
const grid=document.querySelector("#topicGrid");
if(grid){topics.forEach((topic,i)=>{const card=document.createElement("a");card.className="topic-card";card.href=`pages/tema-${String(i+1).padStart(2,"0")}.html`;card.innerHTML=`<div class="topic-top"><span class="topic-icon" style="--tint:${topic.tint}">${topic.icon}</span><span class="topic-number">${String(i+1).padStart(2,"0")} / 12</span></div><h3>${topic.title}</h3><p>${topic.desc}</p><div class="topic-action"><span>Acessar conteúdo</span><span>→</span></div>`;grid.appendChild(card);});}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
