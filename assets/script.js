const topics = [
{title:"REVIT ARQUITETURA",desc:"Acesso ao conteúdo didático e dicas de boas práticas.",icon:"💡",tint:"#eaf0ff"},
{title:"AUTOCAD",desc:"Acesso ao conteúdo didático e dicas de boas práticas.",icon:"🔬",tint:"#e7f7f3"},
{title:"LEITURA DE PROJETOS",desc:"Acesso ao conteúdo didático e dicas de boas práticas.",icon:"📐",tint:"#fff3df"},
{title:"LETRAMENTO DIGITAL",desc:"Acesso ao conteúdo didático e dicas de boas práticas.",icon:"✍️",tint:"#fcecf1"},
{title:"MS PROJECT",desc:"Acesso ao conteúdo didático e dicas de boas práticas.",icon:"🌱",tint:"#e8f6e9"},
{title:"MESTRE DE OBRAS - SMG",desc:"Acesso ao conteúdo didático e dicas de boas práticas.",icon:"🏛️",tint:"#f1edff"},
{title:"MESTRE DE OBRAS - SUP",desc:"Acesso ao conteúdo didático e dicas de boas práticas.",icon:"🌎",tint:"#e8f4ff"},
{title:"LINK DE VÍDEOS",desc:"Videos que vão agregar em seu conhecimento",icon:"💰",tint:"#fff4df"},
{title:"ENTREGA DE EXERCÍCIOS",desc:"Será que você conseguiu realizar as atividades porpostas? Poste aqui!",icon:"❤️",tint:"#ffedf0"},
{title:"ESPAÇO 01",desc:"Em breve teremos mais uma novidade nesse link!",icon:"🤖",tint:"#e9efff"},
{title:"ESPAÇO 02",desc:"Em breve teremos mais uma novidade nesse link!",icon:"🧭",tint:"#f1efff"},
{title:"ESPAÇO 03",desc:"Em breve teremos mais uma novidade nesse link!.",icon:"🧪",tint:"#e7f7f5"}
];
const grid=document.querySelector("#topicGrid");
if(grid){topics.forEach((topic,i)=>{const card=document.createElement("a");card.className="topic-card";card.href=`pages/tema-${String(i+1).padStart(2,"0")}.html`;card.innerHTML=`<div class="topic-top"><span class="topic-icon" style="--tint:${topic.tint}">${topic.icon}</span><span class="topic-number">${String(i+1).padStart(2,"0")} / 12</span></div><h3>${topic.title}</h3><p>${topic.desc}</p><div class="topic-action"><span>Acessar conteúdo</span><span>→</span></div>`;grid.appendChild(card);});}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
