import express from 'express'
import prova from './prova.js'

export default function(app){
    app
    .use(express.json())
    .use('/funcionarios', prova)
}