import {connection} from '../database/db.js';

export async function validarCadastro(req, res, next){
    const {nome, sobrenome, setor, funcao} = req.body;
    const [existe] = await connection.promise().query('select * from funcionario where nome = ?', [nome]);

    if(!nome || nome.trim() == "" || !sobrenome || sobrenome.trim() == "" || !setor || setor.trim() == "" || !funcao || funcao.trim() == ""){
        return res.status(400).send({response: "Erro. Verifique os inputs"})
    }
    if(existe.length > 0){
        return res.status(400).send({response: "Já existe alguém cadastrado com esse nome"})
    }
    next();
}

export async function validarUpdate(req, res, next){
    const{id} = req.params;
    const {nome, sobrenome, setor, funcao} = req.body;

    if(!nome || nome.trim() == "" || !sobrenome || sobrenome.trim() == "" || !setor || setor.trim() == "" || !funcao || funcao.trim() == ""){
        return res.status(400).send({response: "Erro. Verifique os inputs"})
    }
    next();
}

export async function validarGetSetor(req, res, next){
    const {setor} = req.params;
    const [existe] = await connection.promise().query('select * from funcionario where setor = ?', [setor]);

    if(existe.length == 0){
        return res.status(400).send({response: "Não existe funcionários nesse setor."})
    }
    next();

}

export async function validarDelete(req, res, next){
    const {id} = req.params;
    const [existe] = await connection.promise().query('select * from funcionario where id = ?', [id]);

    if(existe.length == 0){
        return res.status(400).send({response: "Não existe funcionário com esse ID"})
    }
    next();
}
