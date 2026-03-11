const DateFactor = require('../models/dateFactorModel');
exports.createDateFactor = async (req, res, next) => {
     try {
    //    const { monthNo, monthName, substract} = req.body;
       const newDateFactor = await DateFactor.create(req.body);
       res.status(201).json(newDateFactor);
     } catch (error) {
       console.error('Error creating Accident:', error);
       next(error);
     }
   };

   exports.getAllDateFactor = async (req, res, next) => {
     try {
       const allDateFactor = await DateFactor.findAll();
       res.status(200).json(allDateFactor);
     } catch (error) {
       next(error);
     }
   };


   exports.updateDateFactor = async (req, res, next) => {
     try {
       const { id } = req.params;
       const { monthNo, monthName, substract} = req.body;
       const existingDateFactor = await DateFactor.findByPk(id);
       if (!existingDateFactor) {
         res.status(404).json({ error: 'Accident not found.' });
         return;
       }
       const updatedDateFactor = await existingDateFactor.update({
         monthNo,
         monthName,
         substract });
       res.json(updatedDateFactor);
     } catch (error) {
       next(error);
     }
   };

