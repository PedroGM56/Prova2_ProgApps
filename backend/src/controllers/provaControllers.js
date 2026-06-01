import {connection} from '../database/db.js'

export const showAll = (req, res) => {
    connection.query('select * from funcionario', (err, results) => {
        if(err){
            return res.status(500).send(err)
        }
        return res.status(200).send(results)
    })
}

export const cadastrarFuncionario = (req, res) => {
    const {nome, sobrenome, setor, funcao} = req.body;

    connection.query('insert into funcionario (nome, sobrenome, setor, funcao) values (?, ?, ?, ?)',
        [nome, sobrenome, setor, funcao], (err, results) => {
            if(err){
                return res.status(500).send(err)
            }
            return res.status(201).send(results)
        }
    )
}

export const deletarFuncionario = (req, res) => {
    const {id} = req.params;

    connection.query('delete from funcionario where id = ?', [id], (err, results) => {
        if(err){
            return res.status(500).send(err)
        }
        return res.status(201).send(results)
    })
}

export const atualizarFuncionario = (req, res) => {
    const {id} = req.params;
    const {nome, sobrenome, setor, funcao} = req.body;

    connection.query ('update funcionario set nome = ?, sobrenome = ?, setor = ?, funcao = ? where id = ?',
        [nome, sobrenome, setor, funcao, id], (err, results) => {
            if(err){
                return res.status(500).send(err)
            }
            return res.status(201).send(results)
        }
    )
}

export const showPorSetor = (req, res) => {
    const {setor} = req.params;

    connection.query('select * from funcionario where setor = ?', [setor], (err, results) => {
        if(err){
            return res.status(500).send(err)
        }
        return res.status(201).send(results)
    })
}