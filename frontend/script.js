function cadastrar() {
  const usuario = document.getElementById("cadUsuario").value;
  const email = document.getElementById("cadEmail").value;
  const senha = document.getElementById("cadSenha").value;
  const confirmar = document.getElementById("cadConfirmar").value;

  const msg = document.getElementById("msgCadastro");

  if (!usuario || !email || !senha || !confirmar) {
    msg.innerText = "Preencha tudo!";
    msg.className = "erro";
    return;
  }

  if (senha !== confirmar) {
    msg.innerText = "Senha diferente!";
    msg.className = "erro";
    return;
  }

  fetch("/cadastrar", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ usuario, email, senha })
  })
  .then(r => r.json())
  .then(data => {
    msg.innerText = data.msg;
    msg.className = data.tipo === "sucesso" ? "sucesso" : "erro";
  })
  .catch(() => {
    msg.innerText = "Erro no servidor!";
    msg.className = "erro";
  });
}
function login() {
  const usuario = document.getElementById("loginUsuario").value;
  const senha = document.getElementById("loginSenha").value;

  const msg = document.getElementById("msgLogin");

  if (!usuario || !senha) {
    msg.innerText = "Preencha tudo!";
    msg.className = "erro";
    return;
  }

  fetch("/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ usuario, senha })
  })
  .then(r => r.json())
  .then(data => {
    msg.innerText = data.msg;
    msg.className = data.tipo === "sucesso" ? "sucesso" : "erro";
  })
  .catch(() => {
    msg.innerText = "Erro no servidor!";
    msg.className = "erro";
  });
}
function cadastrar() {
  alert("botão funcionando");
}