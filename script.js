function cadastrar() {
  let nome = document.getElementById('nome').value;
  let email = document.getElementById('email').value;
  let senha = document.getElementById('senha').value;
  let msg = document.getElementById('mensagem');

  if (nome == "" || email == "" || senha == "") {
    msg.innerText = "Preencha todos os campos!";
    msg.style.color = "red";
    return;
  }

  let usuario = { nome: nome, email: email, senha: senha, ativo: false };
  localStorage.setItem('usuario_' + email, JSON.stringify(usuario));

  msg.innerText = "Cadastro salvo! Verifique seu e-mail para ativar a conta.";
  msg.style.color = "green";
}

function ativar() {
  let email = document.getElementById('email').value;
  let dados = localStorage.getItem('usuario_' + email);

  if (!dados) {
    document.getElementById('mensagem').innerText = "Usuário não encontrado. Cadastre primeiro.";
    return;
  }

  let usuario = JSON.parse(dados);
  usuario.ativo = true;
  localStorage.setItem('usuario_' + email, JSON.stringify(usuario));
  document.getElementById('mensagem').innerText = "Conta ativada com sucesso! Agora você pode logar.";
}

function logar() {
  let email = document.getElementById('email').value;
  let senha = document.getElementById('senha').value;
  let dados = localStorage.getItem('usuario_' + email);
  let msg = document.getElementById('mensagem');

  if (!dados) {
    msg.innerText = "Usuário não encontrado!";
    return;
  }

  let usuario = JSON.parse(dados);

  if (usuario.ativo == false) {
    msg.innerText = "Este usuário se encontra inativo! Para ativá-lo, clique em Ativar Conta.";
    msg.style.color = "red";
    return;
  }

  if (usuario.senha != senha) {
    msg.innerText = "Senha incorreta!";
    return;
  }

  msg.innerText = "Bem-vindo, " + usuario.nome + "! Login feito com sucesso!";
  msg.style.color = "green";
}
