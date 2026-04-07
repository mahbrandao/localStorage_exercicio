const btnCadastro = document.getElementById("btnCadastro");

btnCadastro.addEventListener("click", ()=>{
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const senha = document.getElementById("senha");
    const tipo = document.getElementById("tipoUser");

    localStorage.setItem("nome", nome.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("senha", senha.value);
    localStorage.setItem("tipo", tipo.value);

    Swal.fire({
        title: "Cadastro Realizado!",
        text: "Você cadastrou seu usuário",
        icon: "success"
    });

    nome.value = "";
    email.value = "";
    senha.value = "";
    tipo.value = "";
});
