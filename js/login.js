const btnLogin = document.getElementById("btnLogin");

btnLogin.addEventListener("click", ()=>{
    const email = document.getElementById("email2");
    const senha = document.getElementById("senha2");

    const emailSalvo = localStorage.getItem("email");
    const senhaSalva = localStorage.getItem("senha");

    if (emailSalvo === email.value && senhaSalva === senha.value) {
        Swal.fire({
            title: "Login Realizado!",
            text: "Você será redirecionado para o dashboard",
            icon: "success"
        }).then(() => {
            window.location.href = "../pages/dashboard.html";
        });
    } else {
        Swal.fire({
            title: "Informações Inválidas!",
            text: "Email ou senha estão incorretas",
            icon: "error"
        });
    }
});