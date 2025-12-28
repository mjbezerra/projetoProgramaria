document.getElementById("botaoEnviar").addEventListener("click", validaFormulario)

function validaFormulario() {

    if (document.getElementById("nomeUsuario").value != "" && document.getElementById("emailUsuario").value != "") {
        alert("Prontinho! Você receberá as novidades por e-mail.")
    } else {
        alert("Por favor, preencha os campos nome e e-mail!");
    }
}
