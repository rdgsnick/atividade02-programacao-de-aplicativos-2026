let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];

function mostraroficinas() {
  const listaoficinasHtml = document.getElementById("lista-oficinas");
  listaoficinasHtml.innerHTML = "";
  for(var oficina of oficinas){
    
    
    listaoficinasHtml.innerHTML += `
    <li>
    <span class="categoria">${oficina.categoria}</span>
    <span class="data">${oficina.data}</span>
    <h class="vagas"> vagas: ${oficina.vagas}</h>
    <h class="cargaHoraria">horas: ${oficina.cargaHoraria}</h>
    <h class="turno">${oficina.turno}</h>
    <h3>${oficina.nome}</h3>
    <p>${oficina.descricao}</p>
    <button type="button" onclick="deletarOficina('${oficina.nome}')">Deletar</button>
    <button type="button" onclick="atualizarOficina('${oficina.nome}')">Atualizar</button>
    </li>
    `;
   
  }
}
mostraroficinas()


function cadastrarOficina(){
  let nome =document.getElementById("nome").value 
  let categoria =document.getElementById("categoria").value
  let vagas =document.getElementById("vagas").value
  let data= document.getElementById("data").value
  let turno=document.getElementById("turno").value
  let cargaHoraria =document.getElementById("carga-horaria").value
  let descricao =document.getElementById("descricao").value
  if (!nome || !vagas || !categoria || !data ||!turno ||!cargaHoraria) {
    alert("Preencha todos os campos obrigatórios!");
    return;
  }
  
  let novaOficina = {
    nome: nome,
    categoria:categoria,
    vagas:vagas,
    data:data,
    turno:turno,
    cargaHoraria:cargaHoraria,
    descricao:descricao
    
  }
  
  
  oficinas.push(novaOficina)
   nome =document.getElementById("nome").value="" 
 categoria =document.getElementById("categoria").value="" 
   vagas =document.getElementById("vagas").value="" 
   data= document.getElementById("data").value="" 
   turno=document.getElementById("turno").value="" 
 cargaHoraria =document.getElementById("carga-horaria").value="" 
   descricao =document.getElementById("descricao").value="" 
  mostraroficinas()
}

function deletarOficina (nome){
  var querDeletar =confirm("deseja mesmo apagar o/a "+ nome + "?")
  if (querDeletar=== false){
    return
  }
  var filtrarOficina = oficinas.filter((item) => item.nome !== nome) 
  oficinas =[...filtrarOficina]
  mostraroficinas()
}

function atualizarOficina(nome) {
  var i = oficinas.findIndex(item => item.nome === nome);
  document.getElementById("nome").value = oficinas[i].nome
  document.getElementById("categoria").value = oficinas[i].categoria
  document.getElementById("descricao").value = oficinas[i].descricao
  document.getElementById("categoria").value = oficinas[i].categoria
  document.getElementById("data").value = oficinas[i].data;
  document.getElementById("carga-horaria").value = oficinas[i].cargaHoraria;
  document.getElementById("turno").value = oficinas[i].turno;
  document.getElementById("vagas").value = oficinas[i].vagas;
  
  
  
  mostraroficinas()
}