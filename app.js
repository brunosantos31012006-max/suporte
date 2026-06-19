const express = require('express');
const conexao = require('./database/conexao');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    conexao.query('SELECT * FROM chamados', (erro, resultados) => {
        if (erro) {
            return res.send('Erro ao buscar chamados');
        }

        res.render('index', { chamados: resultados });
    });
});

app.get('/novo', (req, res) => {
    res.render('novo');
});

app.post('/novo', (req, res) => {
    const { titulo, descricao, categoria, prioridade } = req.body;

    conexao.query(
        'INSERT INTO chamados (titulo, descricao, categoria, prioridade) VALUES (?, ?, ?, ?)',
        [titulo, descricao, categoria, prioridade],
        (erro) => {
            if (erro) {
                return res.send('Erro ao cadastrar chamado');
            }

            res.redirect('/');
        }
    );
});

// PAINEL ADMINISTRATIVO
app.get('/admin', (req, res) => {
    conexao.query('SELECT * FROM chamados ORDER BY id DESC', (erro, resultados) => {
        if (erro) {
            return res.send('Erro ao carregar painel administrativo');
        }

        res.render('admin', { chamados: resultados });
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});