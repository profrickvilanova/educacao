const topics = [
{title:"Tecnologia e Inovação",desc:"Explore ferramentas digitais, novas ideias e soluções que estão transformando a sociedade.",icon:"💡",tint:"#eaf0ff"},
{title:"Ciências da Natureza",desc:"Descubra fenômenos naturais, vida, matéria, energia e o funcionamento do universo.",icon:"🔬",tint:"#e7f7f3"},
{title:"Matemática no Cotidiano",desc:"Veja como números, formas, medidas e raciocínio lógico aparecem no dia a dia.",icon:"📐",tint:"#fff3df"},
{title:"Linguagens e Comunicação",desc:"Conheça formas de expressão, leitura, escrita, arte e comunicação.",icon:"✍️",tint:"#fcecf1"},
{title:"Meio Ambiente e Sustentabilidade",desc:"Reflita sobre recursos naturais, consumo consciente e preservação ambiental.",icon:"🌱",tint:"#e8f6e9"},
{title:"História e Cultura",desc:"Viaje por diferentes épocas, sociedades, patrimônios e manifestações culturais.",icon:"🏛️",tint:"#f1edff"},
{title:"Geografia e Sociedade",desc:"Entenda territórios, paisagens, população e relações entre pessoas e espaços.",icon:"🌎",tint:"#e8f4ff"},
{title:"Educação Financeira",desc:"Aprenda sobre planejamento, orçamento, consumo e escolhas responsáveis.",icon:"💰",tint:"#fff4df"},
{title:"Saúde e Qualidade de Vida",desc:"Conheça hábitos saudáveis, prevenção, bem-estar e cuidado coletivo.",icon:"❤️",tint:"#ffedf0"},
{title:"Robótica e Programação",desc:"Desenvolva pensamento computacional criando projetos, códigos e protótipos.",icon:"🤖",tint:"#e9efff"},
{title:"Profissões e Carreiras",desc:"Explore áreas profissionais, competências e possibilidades para o futuro.",icon:"🧭",tint:"#f1efff"},
{title:"Projetos e Feira de Ciências",desc:"Transforme perguntas em experiências, pesquisas e apresentações criativas.",icon:"🧪",tint:"#e7f7f5"}
];
const grid=document.querySelector("#topicGrid");
if(grid){topics.forEach((topic,i)=>{const card=document.createElement("a");card.className="topic-card";card.href=`pages/tema-${String(i+1).padStart(2,"0")}.html`;card.innerHTML=`<div class="topic-top"><span class="topic-icon" style="--tint:${topic.tint}">${topic.icon}</span><span class="topic-number">${String(i+1).padStart(2,"0")} / 12</span></div><h3>${topic.title}</h3><p>${topic.desc}</p><div class="topic-action"><span>Acessar conteúdo</span><span>→</span></div>`;grid.appendChild(card);});}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();