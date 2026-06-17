
const boxForm = document.querySelector(".container");
const inputNome = document.getElementById("name");
const inputTipo = document.getElementById("tipo");
const inputQuantidade = document.getElementById("quantidade");
const inputSetor = document.getElementById('setor')
const inputCodigo = document.getElementById("codigo")
const inputFornecedor = document.getElementById("fornecedor");
const btnSumit = document.querySelector('.btn-cadastrar');
const btnLimpar = document.querySelector('.btn-limpar')

const tabela = document.getElementById("clientesTable");
const ferramenta = JSON.parse(localStorage.getItem("ferramenta")) || [];

btnSumit.addEventListener("click", (e) => {
   e.preventDefault();

   try {
      // Validação do nome da ferramenta (entre 5 e 15 caracteres)
      if (inputNome.value.length < 5 || inputNome.value.length > 15) {
         throw new Error("Erro! O nome da ferramenta deve ter entre 5 e 15 caracteres.");
      }

      // Validação do código (exatamente 5 caracteres e contendo apenas números)
      if (inputCodigo.value.length !== 5 || !/^\d+$/.test(inputCodigo.value)) {
         throw new Error("Erro! O código da ferramenta deve conter exatamente 5 números.");
      }

      // Validação da quantidade (não pode ser menor que 1)
      if (Number(inputQuantidade.value) < 1) {
         throw new Error("Erro! A quantidade de ferramentas não pode ser menor que 1.");
      }

      // Alerta de sucesso caso todas as validações passem
      alert('Ferramenta Cadastrada com sucesso!');

      const novaFerramenta = {
         nome: inputNome.value,
         tipo: inputTipo.value,
         setor: inputSetor.value,
         quantidade: inputQuantidade.value,
         codigo: inputCodigo.value,
         fornecedor: inputFornecedor.value
      };
      
      ferramenta.push(novaFerramenta);
      localStorage.setItem(
         "ferramenta",
         JSON.stringify(ferramenta)
      );

      adicionarLinha(novaFerramenta);

   } 
   
   
   
   catch (error) {
      // Captura qualquer erro lançado e exibe o alert correspondente
      alert(error.message);
   }
});

function adicionarLinha(ferramenta) {
  const novaLinha = document.createElement("tr");
  console.log(ferramenta);

  novaLinha.innerHTML = `
      <td>${ferramenta.nome}</td>
      <td>${ferramenta.tipo}</td>
      <td>${ferramenta.quantidade}</td>
      <td>${ferramenta.setor}</td>
      <td>${ferramenta.codigo}</td>
      <td>${ferramenta.fornecedor}</td>
  `;

  tabela.appendChild(novaLinha);
}

ferramenta.forEach((ferramenta) => {
  adicionarLinha(ferramenta);
});

/////////////////////////////////////////////
btnLimpar.addEventListener('click', () => {
  
  inputNome.value = "" 
  inputTipo.value = "" 
  inputQuantidade.value = "" 
  inputCodigo.value = "" 
  inputFornecedor.value = ""

});