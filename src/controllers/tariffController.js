// controllers/busRoutingController.js
const Tariff = require('../models/tariffModel');
const Route = require('../models/terminalModel');
const Station = require('../models/stationModel');

exports.createTariffScale = async (req, res, next) => {
  try {
  const {routeId,type,level,tariffValue} = req.body;
    // Validate if source and destination stations exist
    if (!routeId) {
      res.status(400).json({ error: 'route  not found.' });
      return;
    }
    const newTarriffScale = await Tariff.create({
      routeId,
       type,
       level,
       tariffValue
      });
  res.status(201).json(newTarriffScale);
  } catch (error) {
    next(error);
    }
   };
  exports.getAllTarrifScale = async (req, res, next) => {
     try {
       const tarriffScale = await Tariff.findAll({
        include: [
          { model: Route, as: 'route', include: [
          { model: Station, as: 'sourceStation'},
          { model: Station, as: 'destinationStation'}
          ]}],
       });
       res.json(tarriffScale);
     } catch (error) {
       next(error);
     }
   };   
 exports.getTariffById = async (req, res, next) => {
      const {id} = req.params;
    try {
      const tariff = await Tariff.findByPk(id);
      if (!tariff) {
        res.status(404).json({ error: 'Tariff not found try again.' });
      } else {
        res.json(tariff);
      }
    } catch (error) {
      next(error);
    }
  };
   exports.getTariffByBusAndRoute = async (req, res, next) => {
      const {routeId} = req.params;
      const {type,level}  = req.query;
    try {
      const tariff = await Tariff.findAll({where:{routeId:routeId,type:type,level:level}});
      if (!tariff) {
        res.status(404).json({ error: 'Tariff not found try again.' });
      } else {
        res.json(tariff);
      }
    } catch (error) {
      next(error);
    }
  };

exports.updateTariffScale = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {routeId,type,level,tariffValue } = req.body;
    const existingTariffScale = await Tariff.findByPk(id);
    if (!existingTariffScale) {
      res.status(404).json({ error: 'Tariff routing not found.' });
      return;
    }
    // Validate if source and destination stations exist
    if (!routeId) {
      res.status(400).json({ error: 'Source or destination station not found.' });
      return;
    }
    const updatedTariff = await existingTariffScale.update({
      routeId,
       type,
       level,
       tariffValue
      });
    res.json(updatedTariff);
  } catch (error) {
    next(error);
  }
};
// Delete Tariff by ID
exports.deleteTariff = async (req, res, next) => {
  const { id } = req.params;
  try {
    const deletedRowsCount = await Tariff.destroy({
      where: { id: id },
    });
    if (deletedRowsCount === 0) {
      res.status(404).json({ success: false, error: 'Tariff not found.' });
    } else {
      res.json({ success: true, message: 'Tariff deleted successfully' });
    }
  } catch (error) {
    next(error);
  }
};