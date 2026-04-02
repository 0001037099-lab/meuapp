app.post("/cadastrar", (req, res) => {
  const { usuario, email, senha } = req.body;

  if (!usuario || !email || !senha) {
    return res.json({ tipo: "erro", msg: "Preencha todos os campos!" });
  }

  const sql = "INSERT INTO usuarios (usuario, email, senha) VALUES (?, ?, ?)";

  db.query(sql, [usuario, email, senha], (err) => {
    if (err) {
      return res.json({ tipo: "erro", msg: "Erro ao cadastrar" });
    }

    res.json({
      tipo: "sucesso",
      msg: `Seja bem-vindo(a), ${usuario}!`
    });
  });
});