import express from 'express';
import { showAll, cadastrarFuncionario, deletarFuncionario, atualizarFuncionario, showPorSetor } from '../controllers/provaControllers.js';
import { validarCadastro, validarUpdate, validarGetSetor, validarDelete } from '../middlewares/provaMiddlewares.js';

const router = express.Router();

    router
        .get('/', showAll)
        .post('/cadastrar', validarCadastro, cadastrarFuncionario)
        .delete('/deletar/:id', validarDelete, deletarFuncionario)
        .put('/atualizar/:id', validarUpdate, atualizarFuncionario)
        .get('/:setor', validarGetSetor, showPorSetor)

export default router