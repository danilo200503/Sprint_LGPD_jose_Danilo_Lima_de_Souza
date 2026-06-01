//class contato

class contato {

    constructor(nome, sobrenome, email, cpf, telefone, contato) {

        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
        this.cpf = cpf;
        this.telefone = telefone;
        this.contato = contato;

    }

}

function Post(form, event) {

    event.preventDefault();
         let check=document.getElementById("c1").checked

        if (!check) {
        alert("Por favor, aceite os Termos e Condições para prosseguir.");
          return;
    }
        

    try {
 
        let data = new contato(
             

            form.elements.namedItem("nome").value,
             form.elements.namedItem("sobrenome").value,
            form.elements.namedItem("email").value,
            form.elements.namedItem("cpf").value,
            form.elements.namedItem("telefone").value,
            form.elements.namedItem("mensagem").value

        );
       

        Enviar();

            
        localStorage.setItem(
            "contato",
            JSON.stringify(data)
        );

        console.table(data);

        let contatos = [];

        let dadosSalvos =
            localStorage.getItem("contatos");

        if (dadosSalvos) {

            contatos = JSON.parse(dadosSalvos);

        }

        contatos.push(data);

        localStorage.setItem(

            "contatos",
            JSON.stringify(contatos)

        );

    

        form.reset();

    } catch (erro) {

        console.error(erro);

        alert("Ocorreu um erro.");

    }

}

function Enviar() {

    var nome =
        document.getElementsByName("nome")[0];

    
if (nome.value != "") {

        alert(

            'Obrigado sr(a) ' +
            nome.value +
            ' os seus dados foram encaminhados com sucesso'

        );

    }
    

}