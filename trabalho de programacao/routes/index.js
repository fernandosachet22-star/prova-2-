const express = require('express');
const router = express.Router();

const TipoIngressoController = require('../controllers/TipoIngressoController');
const AcessoController = require('../controllers/AcessoController');


router.get('/tipos-ingresso', TipoIngressoController.index);
router.get('/tipos-ingresso/:id', TipoIngressoController.show);
router.post('/tipos-ingresso', TipoIngressoController.store);
router.put('/tipos-ingresso/:id', TipoIngressoController.update);
router.delete('/tipos-ingresso/:id', TipoIngressoController.delete);


router.get('/acessos', AcessoController.findAll);
router.get('/acessos/:id', AcessoController.show);
router.post('/acessos', AcessoController.create);
router.put('/acessos/:id/finalizar', AcessoController.finalizarAcesso);
router.delete('/acessos/:id', AcessoController.delete);

module.exports = router;