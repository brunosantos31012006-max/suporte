const mysql = require('mysql2');

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '201945',
    database: 'suporte_ti'
});

conexao.connect((erro) => {
    if (erro) {
        console.log('Erro ao conectar ao MySQL:', erro);
    } else {
        console.log('Conectado ao MySQL!');
    }
});

module.exports = conexao;