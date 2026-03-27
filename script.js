function logar() {
    let usuario = document.getElementById('inputUsuario').value
    let senha = document.getElementById('inputSenha').value

    if (usuario == "vitor" && senha == "vitor123") {
        window.location.href = "home.html"
    } else {
    }

    Swal.fire({
        title: "Acesso negado!",
        text: "Usuario/Senha errada",
        icon: "error"
    });
}