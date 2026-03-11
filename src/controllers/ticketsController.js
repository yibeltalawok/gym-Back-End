
const { Op } = require('sequelize');
const { validationResult } = require('express-validator');
const Ticket = require('../models/ticketsModel');
const Bus = require('../models/busModel');
const assignedBus = require('../models/busAssignationModel');
const Station = require('../models/stationModel');
const Route = require('../models/terminalModel');
// const Passenger = require('../models/passengerModel');
const User = require('../models/usersModel');
const moment = require('moment'); // For date manipulation

// Create a new ticket order
const createTicketOrder = async (req, res) => {
const { seatNumber, fullName, phoneNumber, gender, uniqueNumber, reservationDate, assignationDate, assignId,BusId,busType,UserId,talga,capacity, StationId, routeId, cost, servicePayment } = req.body;
const transaction = await Ticket.sequelize.transaction(); // Start a transaction
  try {
    // Check for existing ticket
    const existingTicket = await Ticket.findOne({
      where: { seatNumber, assignId },
      transaction
    });
    if (existingTicket) {
      await transaction.rollback(); // Rollback if the ticket already exists
      return res.status(400).json({ error: 'Ticket already exists' });
    }
  // Proceed to register the ticket
 const ticket = await Ticket.create({
   seatNumber,
   fullName,
   phoneNumber,
   gender,
   uniqueNumber,
   reservationDate,
   assignationDate,
   assignId,
   BusId,
   StationId,
   routeId,
   cost,
   capacity,
   busType,
   UserId,
   talga,
   servicePayment
    }, { transaction });
    // Commit the transaction
    await transaction.commit();
    return res.status(201).json({
      ticketer: ticket,
      message: "Correctly registered",
    });
  } catch (error) {
    console.error(error);
    // Rollback the transaction in case of error
    await transaction.rollback();
    return res.status(500).json({ message: "Server is not working" });
  }
};
// Create a new ticket order
const registerMoreTicket = async (req, res) => {
  try {
const errors = validationResult(req);
   if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // Record the ticket order
    let data =[]
    for(let i=0;i<req.body.length;i++){
      const seatNumber=req.body[i].seatNumber
      const assignId=req.body[i].assignId
      const existingTicket = await Ticket.findOne({ where:{seatNumber,assignId },});
      if (existingTicket) {
        return res.status(400).json({ error: 'Ticket is already exist' });
      }
      data.push({seatNumber:req.body[i].seatNumber,reservationDate:req.body[i].reservationDate,assignationDate:req.body[i].assignationDate
        ,fullName:req.body[i].fullName,gender:req.body[i].gender,uniqueNumber:req.body[i].uniqueNumber,phoneNumber:req.body[i].phoneNumber,
        UserId:req.body[i].UserId,BusId:req.body[i].BusId,routeId:req.body[i].routeId,assignId:req.body[i].assignId,servicePayment:req.body[i].servicePayment,cost:req.body[i].cost,StationId:req.body[i].StationId})}
    const ticket = await Ticket.bulkCreate(data);
    res.status(201).json(ticket);
  } catch (error) {
    console.error('Error creating ticket order:', error);
    res.status(500).json({ error: error });
  }
 };
// Get all ticket orders
const getAllTicketOrders = async (req, res) => {
 try {
     const ticketOrders = await Ticket.findAll({include: [
           { model: User },
           { model: Bus },
           { model: Route ,as: 'route'},
           { model: Station,as: 'station'}]});
           res.status(200).json(ticketOrders);
  } catch (error) {
    console.error('Error fetching ticket orders:', error);
    res.status(500).json({ error: error.message });
  }
};
// Get ticket order by ID
const getTicketOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const ticketOrder = await Ticket.findByPk(id,
      {
        include: [
          { model: User},
          { model: Bus},
          { model: Route ,as: 'route'},
          { model: Station,as: 'station'}]});
    if (!ticketOrder) {
      return res.status(404).json({ error: 'Ticket order not found' });
    }
    res.status(200).json(ticketOrder);
  } catch (error) {
    console.error('Error fetching ticket order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
// Update ticket order by ID
const updateTicketOrderById = async (req, res) => {
  try {
    const { id } = req.params;
const { seatNumber,fullName,phoneNumber,gender,uniqueNumber,reservationDate,assignationDate,busType,UserId,talga,BusId,routeId,Station,cost,servicePayment} = req.body;
    // Check if the ticket order exists
    const ticket = await Ticket.findByPk(id);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket order not found' });
    }
    // Update the ticket order
    await ticket.update({
      seatNumber,
      reservationDate,
      assignationDate,
      phoneNumber,
      uniqueNumber,
      fullName,
      gender,
      busType,
      UserId,
      talga,
      BusId,
      routeId,
      Station,
      cost,
      servicePayment
    });
   res.status(200).json({ message: 'Ticket order updated successfully' });
  } catch (error) {
    console.error('Error updating ticket order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
// Delete ticket order by ID
const deleteTicketOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const ticket = await Ticket.findByPk(id);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket order not found' });
    }
    await ticket.destroy();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting ticket order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
// Get ticket order report by route
const getTicketOrdersByRoute = async (req, res) => {
  try {
    const { startDate} = req.query;
    const { StationId } = req.params;

        let start = `${startDate} 00:00:00`;
            let end = `${startDate} 23:59:59`;
    const ticketOrders = await Ticket.findAll({
         where: {
          StationId:StationId,
          createdAt: {
           [Op.between]: [start, end]
          }},
      include: [
        { model: User },
        { model: Bus },
        { model: Route, as: 'route' },
        { model: Station, as: 'station' }
      ]});
      let routeArray = [];
      if(ticketOrders.length>0){
       for (let i = 0; i < ticketOrders.length; i++) {
        const currentRouteId = ticketOrders[i].routeId;
        if (!routeArray.includes(currentRouteId)) {
        routeArray.push(currentRouteId);
        }
      }}
      let assignBususArray = [];
      let malePassengerArray = [];
      let routeinfo=[]
      if(routeArray?.length>0){
      for(let i=0;i<routeArray.length;i++)
            {
      const ticketOrdersByRoute = await Ticket.findAll({
         where: {routeId:routeArray[i],
                createdAt: {[Op.between]: [start, end]}},
         include: [
         { model:User},
         { model: Bus },
         { model: Route ,as: 'route'},
         { model: Station,as: 'station'}]});
      const assignDate=ticketOrdersByRoute[0]?.assignationDate;
      assignBususArray.push(ticketOrdersByRoute);
      const malePassenger = await Ticket.findAll({
      where:{ routeId:routeArray[i],
              createdAt: {[Op.between]: [start, end]},              
              gender:"ወ"},
          include: [
          { model:User},
          { model: Bus },
          { model: Route ,as: 'route'},
          { model: Station,as: 'station'}]});  
          malePassengerArray.push(malePassenger)    
      const busRouting = await Route.findByPk(routeArray[i], {
          include: [{ model: Station, as: 'sourceStation' },
                    { model: Station, as: 'destinationStation' },],
          });
      const uniqueCounts = assignBususArray.map(innerArray => {
      const uniqueBuses = new Set(innerArray.map(item => item.assignId));
         return uniqueBuses.size; // Count of unique assignBus
        });      
      const NoOfBusArray = assignBususArray.map(innerArray => {
      const NoOfBuses = new Set(innerArray.map(item => item.talga));
         return NoOfBuses.size; // Count of unique assignBus
        }); 
 //No. of vehicle level 
              const NoOfSmallLevelBusesArray = assignBususArray.map(innerArray => {
                // Filter for tickets with BusType 'small level'
                const smallLevelBuses = innerArray.filter(item => item.busType === 'አነስተኛ');
                // Create a Set to get unique BusId values
                  const NoOfBuses = new Set(smallLevelBuses.map(item => item.talga));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfBuses.size;
                });
                 const NoOfMiniLevelBusesArray = assignBususArray.map(innerArray => {
                  // Filter for tickets with BusType 'small level'
                  const smallLevelBuses = innerArray.filter(item => item.busType === 'መለስተኛ');
                  // Create a Set to get unique BusId values
                  const NoOfBuses = new Set(smallLevelBuses.map(item => item.talga));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfBuses.size;
                });
                const NoOfLargeLevelBusesArray = assignBususArray.map(innerArray => {
                  // Filter for tickets with BusType 'small level'
                  const smallLevelBuses = innerArray.filter(item => item.busType === 'አገር አቋራጭ');
                  // Create a Set to get unique BusId values
                  const NoOfBuses = new Set(smallLevelBuses.map(item => item.talga));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfBuses.size;
                });
 // Voyage by vehicle level 
                const NoOfSmallLevelVoyageArray = assignBususArray.map(innerArray => {
                // Filter for tickets with BusType 'small level'
                const smallLevelBuses = innerArray.filter(item => item.busType === 'አነስተኛ');
                // Create a Set to get unique BusId values
                  const NoOfVoyage = new Set(smallLevelBuses.map(item => item.assignId));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfVoyage.size;
                });
                
                 const NoOfMiniLevelVoyageArray = assignBususArray.map(innerArray => {
                  // Filter for tickets with BusType 'small level'
                  const smallLevelBuses = innerArray.filter(item => item.busType === 'መለስተኛ');
                  // Create a Set to get unique BusId values
                  const NoOfVoyage = new Set(smallLevelBuses.map(item => item.assignId));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfVoyage.size;
                });
                const NoOfLargeLevelVoyageArray = assignBususArray.map(innerArray => {
                  // Filter for tickets with BusType 'small level'
                  const smallLevelBuses = innerArray.filter(item => item.busType === 'አገር አቋራጭ');
                  // Create a Set to get unique BusId values
                  const NoOfVoyage = new Set(smallLevelBuses.map(item => item.assignId));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfVoyage.size;
                });
//  // Passenger by vehicle level 
                 const NoOfSmallLevelPassengerArray = assignBususArray.map(innerArray => {
                const smallLevelPassenger = innerArray.filter(item => item.busType === 'አነስተኛ');
                  return smallLevelPassenger.length;
                });
                 const NoOfMiniLevelPassengerArray = assignBususArray.map(innerArray => {
                  const smallLevelPassenger = innerArray.filter(item => item.busType === 'መለስተኛ');
                  return smallLevelPassenger.length;
                });
                const NoOfLargeLevelPassengerArray = assignBususArray.map(innerArray => {
                  const smallLevelPassenger = innerArray.filter(item => item.busType === 'አገር አቋራጭ');
                  return smallLevelPassenger.length;
                });
// //No of male passenger 
                const NoOfSLevelMalePassengerArray = malePassengerArray.map(innerArray => {
                const smallLevelMalePassenger = innerArray.filter(item => item.busType === 'አነስተኛ');
                  return smallLevelMalePassenger.length;
                });  
                 const NoOfMLevelMalePassengerArray = malePassengerArray.map(innerArray => {
                  const miniLevelMalePassenger = innerArray.filter(item => item.busType === 'መለስተኛ');
                  return miniLevelMalePassenger.length;
                });
                const NoOfLrLevelMalePassengerArray = malePassengerArray.map(innerArray => {
                  const largeLevelMalePassenger = innerArray.filter(item => item.busType === 'አገር አቋራጭ');
                  return largeLevelMalePassenger.length;
                });
                  routeinfo.push({voyage:uniqueCounts[i],NoBus:NoOfBusArray[i],sourceStation:busRouting.sourceStation.stationName,
                  destinationStation:busRouting.destinationStation.stationName,asphaltDistance:busRouting.asphaltDistance,
                  graveDistance:busRouting.graveDistance,location:busRouting?.sourceStation.location,
                  male:malePassenger.length,totalPassenger:ticketOrdersByRoute.length,smallLevelBus:NoOfSmallLevelBusesArray[i],
                  miniLevelBus:NoOfMiniLevelBusesArray[i],largeLevelBus:NoOfLargeLevelBusesArray[i],assignDate:assignDate,
                  smallLevelVoyage:NoOfSmallLevelVoyageArray[i],miniLevelVoyage:NoOfMiniLevelVoyageArray[i],largeLevelVoyage:NoOfLargeLevelVoyageArray[i],
                  smallLevelPassenger:NoOfSmallLevelPassengerArray[i],miniLevelPassenger:NoOfMiniLevelPassengerArray[i],largeLevelPassenger:NoOfLargeLevelPassengerArray[i],
                  miniLevelMalePassenger:NoOfMLevelMalePassengerArray[i],smallLevelMalePassenger:NoOfSLevelMalePassengerArray[i],largeLevelMalePassenger:NoOfLrLevelMalePassengerArray[i]
                  })}}
                  let totalValue=[];
                  if(routeinfo?.length>0){
                  let totalNoBus=0;
                  let totalSmallLevelNoBus=0;   
                  let totalMiniLevelNoBus=0;   
                  let totalLargeLevelNoBus=0; 
                  let totalVoyage=0;
                  let totalSmallLevelVoyage=0;   
                  let totalMiniLevelVoyage=0;   
                  let totalLargeLevelVoyage=0; 
                  let totalPassenger=0;
                  let totalSmallLevelPassenger=0;   
                  let totalMiniLevelPassenger=0;   
                  let totalLargeLevelPassenger=0; 
                  let totalMale=0;
                  let totalSmallLevelMale=0;   
                  let totalMiniLevelMale=0;   
                  let totalLargeLevelMale=0;   
                  let totalFemale=0;   
                  let totalSmallLevelFemale=0;   
                  let totalMiniLevelFemale=0;   
                  let totalLargeLevelFemale=0;   
                  let totalGraveDistance=0;
                  let totalSmallLevelGDistance=0;   
                  let totalMiniLevelGDistance=0;   
                  let totalLargeLevelGDistance=0;   
                  let totalAspanlDistance=0;
                  let totalSmallLevelAspDistance=0;   
                  let totalMiniLevelAspDistance=0;   
                  let totalLargeLevelAspDistance=0;  
      

                  for(let i=0 ;i<routeinfo?.length;i++){
                    // if(reports?.ticketReport[i]?.stationId==station){
                    totalNoBus+=routeinfo[i]?.NoBus;
                    totalSmallLevelNoBus+=routeinfo[i]?.smallLevelBus;
                    totalMiniLevelNoBus+=routeinfo[i]?.miniLevelBus;
                    totalLargeLevelNoBus+=routeinfo[i]?.largeLevelBus;
                    totalVoyage+=routeinfo[i]?.voyage;
                    totalSmallLevelVoyage+=routeinfo[i]?.smallLevelVoyage;
                    totalMiniLevelVoyage+=routeinfo[i]?.miniLevelVoyage;
                    totalLargeLevelVoyage+=routeinfo[i]?.largeLevelVoyage;
                    totalPassenger+=routeinfo[i]?.totalPassenger;
                    totalSmallLevelPassenger+=routeinfo[i]?.smallLevelPassenger;
                    totalMiniLevelPassenger+=routeinfo[i]?.miniLevelPassenger;
                    totalLargeLevelPassenger+=routeinfo[i]?.largeLevelPassenger;
                    totalMale+=routeinfo[i]?.male;
                    totalSmallLevelMale+=routeinfo[i]?.smallLevelMalePassenger;
                    totalMiniLevelMale+=routeinfo[i]?.miniLevelMalePassenger;
                    totalLargeLevelMale+=routeinfo[i]?.largeLevelMalePassenger;
                    totalGraveDistance+=(parseFloat(routeinfo[i]?.graveDistance))*parseInt(routeinfo[i]?.voyage);
                    totalSmallLevelGDistance+=(parseFloat(routeinfo[i]?.graveDistance))*parseInt(routeinfo[i]?.smallLevelVoyage);
                    totalMiniLevelGDistance+=(parseFloat(routeinfo[i]?.graveDistance))*parseInt(routeinfo[i]?.miniLevelVoyage);
                    totalLargeLevelGDistance+=(parseFloat(routeinfo[i]?.graveDistance))*parseInt(routeinfo[i]?.largeLevelVoyage);
                    totalAspanlDistance+=(parseFloat(routeinfo[i]?.asphaltDistance))*parseInt(routeinfo[i]?.voyage);
                    totalSmallLevelAspDistance+=(parseFloat(routeinfo[i]?.asphaltDistance))*parseInt(routeinfo[i]?.smallLevelVoyage);
                    totalMiniLevelAspDistance+=(parseFloat(routeinfo[i]?.asphaltDistance))*parseInt(routeinfo[i]?.miniLevelVoyage);
                    totalLargeLevelAspDistance+=(parseFloat(routeinfo[i]?.asphaltDistance))*parseInt(routeinfo[i]?.largeLevelVoyage);
                  }
                   totalFemale=totalPassenger-totalMale;   
                   totalSmallLevelFemale=totalSmallLevelPassenger-totalSmallLevelMale;   
                   totalMiniLevelFemale=totalMiniLevelPassenger-totalMiniLevelMale;   
                   totalLargeLevelFemale=totalLargeLevelPassenger-totalLargeLevelMale;

                totalValue.push({
                  totalNoBus:totalNoBus,
                  totalVoyage:totalVoyage,
                  totalPassenger:totalPassenger,
                  totalMale:totalMale,
                  totalFemale:totalFemale,
                  totalAspanlDistance:totalAspanlDistance,
                  totalGraveDistance:totalGraveDistance,
                  totalSmallLevelNoBus:totalSmallLevelNoBus,
                  totalMiniLevelNoBus:totalMiniLevelNoBus,
                  totalLargeLevelNoBus:totalLargeLevelNoBus,
                  totalSmallLevelPassenger:totalSmallLevelPassenger,
                  totalMiniLevelPassenger:totalMiniLevelPassenger,
                  totalLargeLevelPassenger:totalLargeLevelPassenger,
                  totalSmallLevelVoyage:totalSmallLevelVoyage,
                  totalMiniLevelVoyage:totalMiniLevelVoyage,
                  totalLargeLevelVoyage:totalLargeLevelVoyage,                  
                  totalSmallLevelMale:totalSmallLevelMale,
                  totalMiniLevelMale:totalMiniLevelMale,
                  totalLargeLevelMale:totalLargeLevelMale,
                  totalFemale:totalFemale,
                  totalSmallLevelFemale:totalSmallLevelFemale,
                  totalMiniLevelFemale:totalMiniLevelFemale,
                  totalLargeLevelFemale:totalLargeLevelFemale,
                  totalSmallLevelGDistance:totalSmallLevelGDistance,
                  totalMiniLevelGDistance:totalMiniLevelGDistance,
                  totalLargeLevelGDistance:totalLargeLevelGDistance,        
                  totalLargeLevelAspDistance:totalLargeLevelAspDistance,
                  totalMiniLevelAspDistance:totalMiniLevelAspDistance,
                  totalSmallLevelAspDistance:totalSmallLevelAspDistance
                  })
                } 
                return res.json({
                      routeinfo,
                      totalValue,
                      });
              //  return res.status(200).json(routeinfo);
             } catch (error) {
               console.error('Error fetching ticket orders for route:', error);
               res.status(500).json({ error: 'Internal Server Error' });
            }};
            
        // Get ticket order report by route
    const getGeneralTicketOrdersByRoute = async (req, res) => {
      try {
        const { startDate} = req.query;
            let start = `${startDate} 00:00:00`;
            let end = `${startDate} 23:59:59`;
        const ticketOrders = await Ticket.findAll({
            where: {
              createdAt: {
              [Op.between]: [start, end]
              }},
          include: [
            { model: User },
            { model: Bus },
            { model: Route, as: 'route' },
            { model: Station, as: 'station' }
          ]});
          let stationArray = [];
          if(ticketOrders.length>0)
           {
            for (let i = 0; i < ticketOrders.length; i++) {
             const currentStationId = ticketOrders[i].StationId;
             if (!stationArray.includes(currentStationId)) {
              stationArray.push(currentStationId);
              }
            }}
          let assignBususArray = [];
          let malePassengerArray = [];
          let stationIfo=[]
          if(stationArray?.length>0){
          for(let i=0;i<stationArray.length;i++)
                {
          const ticketOrdersByStation = await Ticket.findAll({
            where: {StationId:stationArray[i],
                    createdAt: {[Op.between]: [start, end]}},
            include: [
            { model:User},
            { model: Bus },
            { model: Route ,as: 'route'},
            { model: Station,as: 'station'}]}); 
          assignBususArray.push(ticketOrdersByStation);
          const malePassenger = await Ticket.findAll({
          where:{ StationId:stationArray[i],
                  createdAt: {[Op.between]: [start, end]},              
                  gender:"ወ"},
              include: [
              { model:User },
              { model: Bus },
              { model: Route ,as: 'route'},
              { model: Station,as: 'station'}]}); 
            const assignDate=malePassenger[0]?.assignationDate;
              malePassengerArray.push(malePassenger)    

              const busRouting = await Route.findAll({
                where: { sourceStationId: stationArray[i] },
                include: [{ model: Station, as: 'sourceStation' }]
              });    
          // Initialize totals for this station
            let totalAsphaltDistance = 0;
            let totalGraveDistance = 0;
            let totalSmallLevelAspDistance = 0;
            let totalSmallLevelGrDistance = 0;
            let totalMiniLevelAspDistance = 0;
            let totalMiniLevelGrDistance = 0;
            let totalLargeLevelAspDistance = 0;
            let totalLargeLevelGrDistance = 0;
            busRouting.forEach(route => {
              const NoOfVoyageArray = assignBususArray.map(innerArray => {
              const NoOfRoutes = innerArray.filter(item => item.routeId === route.dataValues.id);
              const NoOfVoyage = new Set(NoOfRoutes.map(item => item.assignId));
              return NoOfVoyage.size;
            }); 
             totalAsphaltDistance += (parseFloat(route.dataValues.asphaltDistance)*parseFloat(NoOfVoyageArray[i])||0);
              totalGraveDistance += (parseFloat(route.dataValues.graveDistance)*parseFloat(NoOfVoyageArray[i])|| 0)
            });

            busRouting.forEach(route => {
              const NoOfVoyageArray = assignBususArray.map(innerArray => {
                const NoOfRoutes = innerArray.filter(item => {
                  return item.routeId === route.dataValues.id && item.busType === 'አነስተኛ'; // Use 'return' here
                });
                const NoOfVoyage = new Set(NoOfRoutes.map(item => item.assignId));
                return NoOfVoyage.size; // Return the size of unique assignIds
              });
              totalSmallLevelAspDistance += (parseFloat(route.dataValues.asphaltDistance)*parseFloat(NoOfVoyageArray[i])||0);
              totalSmallLevelGrDistance += (parseFloat(route.dataValues.graveDistance)*parseFloat(NoOfVoyageArray[i])|| 0)
            });
            busRouting.forEach(route => {
              const NoOfVoyageArray = assignBususArray.map(innerArray => {
                const NoOfRoutes = innerArray.filter(item => {
                  return item.routeId === route.dataValues.id && item.busType === 'መለስተኛ'; // Use 'return' here
                });
                const NoOfVoyage = new Set(NoOfRoutes.map(item => item.assignId));
                return NoOfVoyage.size; // Return the size of unique assignIds
              });
              totalMiniLevelAspDistance += (parseFloat(route.dataValues.asphaltDistance)*parseFloat(NoOfVoyageArray[i])||0);
              totalMiniLevelGrDistance += (parseFloat(route.dataValues.graveDistance)*parseFloat(NoOfVoyageArray[i])|| 0)
            });
            busRouting.forEach(route => {
              const NoOfVoyageArray = assignBususArray.map(innerArray => {
                const NoOfRoutes = innerArray.filter(item => {
                  return item.routeId === route.dataValues.id && item.busType === 'አገር አቋራጭ'; // Use 'return' here
                });
                const NoOfVoyage = new Set(NoOfRoutes.map(item => item.assignId));
                return NoOfVoyage.size; // Return the size of unique assignIds
              });
              totalLargeLevelAspDistance += (parseFloat(route.dataValues.asphaltDistance)*parseFloat(NoOfVoyageArray[i])||0);
              totalLargeLevelGrDistance += (parseFloat(route.dataValues.graveDistance)*parseFloat(NoOfVoyageArray[i])|| 0)
            });

            const uniqueRouteCount = assignBususArray.map(innerArray => {
              const uniqueRoutes = new Set(innerArray.map(item => item.routeId));
              return uniqueRoutes.size; // Count of unique routes
            });        
            const uniqueCounts = assignBususArray.map(innerArray => {
            const uniqueBuses = new Set(innerArray.map(item => item.assignId));
              return uniqueBuses.size; // Count of unique assignBus
              });      
            const NoOfBusArray = assignBususArray.map(innerArray => {
            const NoOfBuses = new Set(innerArray.map(item => item.talga));
              return NoOfBuses.size; // Count of unique assignBus
              }); 
      //No. of vehicle level 
              const NoOfSmallLevelBusesArray = assignBususArray.map(innerArray => {
                // Filter for tickets with BusType 'small level'
                const smallLevelBuses = innerArray.filter(item => item.busType === 'አነስተኛ');
                // Create a Set to get unique BusId values
                  const NoOfBuses = new Set(smallLevelBuses.map(item => item.talga));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfBuses.size;
                });
                 const NoOfMiniLevelBusesArray = assignBususArray.map(innerArray => {
                  // Filter for tickets with BusType 'small level'
                  const smallLevelBuses = innerArray.filter(item => item.busType === 'መለስተኛ');
                  // Create a Set to get unique BusId values
                  const NoOfBuses = new Set(smallLevelBuses.map(item => item.talga));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfBuses.size;
                });
                const NoOfLargeLevelBusesArray = assignBususArray.map(innerArray => {
                  // Filter for tickets with BusType 'small level'
                  const smallLevelBuses = innerArray.filter(item => item.busType === 'አገር አቋራጭ');
                  // Create a Set to get unique BusId values
                  const NoOfBuses = new Set(smallLevelBuses.map(item => item.talga));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfBuses.size;
                });
 // Voyage by vehicle level 
                const NoOfSmallLevelVoyageArray = assignBususArray.map(innerArray => {
                // Filter for tickets with BusType 'small level'
                const smallLevelBuses = innerArray.filter(item => item.busType === 'አነስተኛ');
                // Create a Set to get unique BusId values
                  const NoOfVoyage = new Set(smallLevelBuses.map(item => item.assignId));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfVoyage.size;
                });
                
                 const NoOfMiniLevelVoyageArray = assignBususArray.map(innerArray => {
                  // Filter for tickets with BusType 'small level'
                  const smallLevelBuses = innerArray.filter(item => item.busType === 'መለስተኛ');
                  // Create a Set to get unique BusId values
                  const NoOfVoyage = new Set(smallLevelBuses.map(item => item.assignId));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfVoyage.size;
                });
                const NoOfLargeLevelVoyageArray = assignBususArray.map(innerArray => {
                  // Filter for tickets with BusType 'small level'
                  const smallLevelBuses = innerArray.filter(item => item.busType === 'አገር አቋራጭ');
                  // Create a Set to get unique BusId values
                  const NoOfVoyage = new Set(smallLevelBuses.map(item => item.assignId));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfVoyage.size;
                });
//  // Passenger by vehicle level 
                 const NoOfSmallLevelPassengerArray = assignBususArray.map(innerArray => {
                const smallLevelPassenger = innerArray.filter(item => item.busType === 'አነስተኛ');
                  return smallLevelPassenger.length;
                });
                 const NoOfMiniLevelPassengerArray = assignBususArray.map(innerArray => {
                  const smallLevelPassenger = innerArray.filter(item => item.busType === 'መለስተኛ');
                  return smallLevelPassenger.length;
                });
                const NoOfLargeLevelPassengerArray = assignBususArray.map(innerArray => {
                  const smallLevelPassenger = innerArray.filter(item => item.busType === 'አገር አቋራጭ');
                  return smallLevelPassenger.length;
                });
// //No of male passenger 
                const NoOfSLevelMalePassengerArray = malePassengerArray.map(innerArray => {
                const smallLevelMalePassenger = innerArray.filter(item => item.busType === 'አነስተኛ');
                  return smallLevelMalePassenger.length;
                });  
                 const NoOfMLevelMalePassengerArray = malePassengerArray.map(innerArray => {
                  const miniLevelMalePassenger = innerArray.filter(item => item.busType === 'መለስተኛ');
                  return miniLevelMalePassenger.length;
                });
                const NoOfLrLevelMalePassengerArray = malePassengerArray.map(innerArray => {
                  const largeLevelMalePassenger = innerArray.filter(item => item.busType === 'አገር አቋራጭ');
                  return largeLevelMalePassenger.length;
                });
 
                  stationIfo.push({voyage:uniqueCounts[i],
                  NoBus:NoOfBusArray[i],
                  station:busRouting[0]?.sourceStation.stationName,
                  location:busRouting[0]?.sourceStation.location,
                  NoOfTerminals:uniqueRouteCount[i],
                  totalAsphaltDistance:totalAsphaltDistance,
                  totalGraveDistance:totalGraveDistance,
                  totalSmallLevelAspDistance:totalSmallLevelAspDistance,
                  totalSmallLevelGrDistance:totalSmallLevelGrDistance,
                  totalMiniLevelAspDistance:totalMiniLevelAspDistance,
                  totalMiniLevelGrDistance:totalMiniLevelGrDistance,
                  totalLargeLevelAspDistance:totalLargeLevelAspDistance,
                  totalLargeLevelGrDistance:totalLargeLevelGrDistance,
                  male:malePassenger.length,
                  totalPassenger:ticketOrdersByStation.length,
                  smallLevelBus:NoOfSmallLevelBusesArray[i],
                  miniLevelBus:NoOfMiniLevelBusesArray[i],
                  largeLevelBus:NoOfLargeLevelBusesArray[i],
                  assignDate:assignDate,
                  smallLevelVoyage:NoOfSmallLevelVoyageArray[i],
                  miniLevelVoyage:NoOfMiniLevelVoyageArray[i],
                  largeLevelVoyage:NoOfLargeLevelVoyageArray[i],
                  smallLevelPassenger:NoOfSmallLevelPassengerArray[i],
                  miniLevelPassenger:NoOfMiniLevelPassengerArray[i],
                  largeLevelPassenger:NoOfLargeLevelPassengerArray[i],
                  miniLevelMalePassenger:NoOfMLevelMalePassengerArray[i],
                  smallLevelMalePassenger:NoOfSLevelMalePassengerArray[i],
                  largeLevelMalePassenger:NoOfLrLevelMalePassengerArray[i]
                  })}}
                  let totalValue=[];
                  if(stationIfo?.length>0){
                  let totalNoBus=0;
                  let totalSmallLevelNoBus=0;   
                  let totalMiniLevelNoBus=0;   
                  let totalLargeLevelNoBus=0; 
                  let totalVoyage=0;
                  let totalNoOfTerminals=0;
                  let totalSmallLevelVoyage=0;   
                  let totalMiniLevelVoyage=0;   
                  let totalLargeLevelVoyage=0; 
                  let totalPassenger=0;
                  let totalSmallLevelPassenger=0;   
                  let totalMiniLevelPassenger=0;   
                  let totalLargeLevelPassenger=0; 
                  let totalMale=0;
                  let totalSmallLevelMale=0;   
                  let totalMiniLevelMale=0;   
                  let totalLargeLevelMale=0;   
                  let totalFemale=0;   
                  let totalSmallLevelFemale=0;   
                  let totalMiniLevelFemale=0;   
                  let totalLargeLevelFemale=0;   
                  let totalGraveDistance=0;
                  let totalSmallLevelGDistance=0;   
                  let totalMiniLevelGDistance=0;   
                  let totalLargeLevelGDistance=0;   
                  let totalAspanlDistance=0;
                  let totalSmallLevelAspDistance=0;   
                  let totalMiniLevelAspDistance=0;   
                  let totalLargeLevelAspDistance=0;  
      
                  for(let i=0 ;i<stationIfo?.length;i++){
                    // if(reports?.ticketReport[i]?.stationId==station){
                    totalNoBus+=stationIfo[i]?.NoBus;
                    totalSmallLevelNoBus+=stationIfo[i]?.smallLevelBus;
                    totalMiniLevelNoBus+=stationIfo[i]?.miniLevelBus;
                    totalLargeLevelNoBus+=stationIfo[i]?.largeLevelBus;
                    totalVoyage+=stationIfo[i]?.voyage;
                    totalNoOfTerminals+=stationIfo[i].NoOfTerminals;
                    totalSmallLevelVoyage+=stationIfo[i]?.smallLevelVoyage;
                    totalMiniLevelVoyage+=stationIfo[i]?.miniLevelVoyage;
                    totalLargeLevelVoyage+=stationIfo[i]?.largeLevelVoyage;
                    totalPassenger+=stationIfo[i]?.totalPassenger;
                    totalSmallLevelPassenger+=stationIfo[i]?.smallLevelPassenger;
                    totalMiniLevelPassenger+=stationIfo[i]?.miniLevelPassenger;
                    totalLargeLevelPassenger+=stationIfo[i]?.largeLevelPassenger;
                    totalMale+=stationIfo[i]?.male;
                    totalSmallLevelMale+=stationIfo[i]?.smallLevelMalePassenger;
                    totalMiniLevelMale+=stationIfo[i]?.miniLevelMalePassenger;
                    totalLargeLevelMale+=stationIfo[i]?.largeLevelMalePassenger;
                    
                    totalGraveDistance+=parseInt(stationIfo[i]?.totalGraveDistance);
                    totalSmallLevelGDistance+=parseInt(stationIfo[i]?.totalSmallLevelGrDistance);
                    totalMiniLevelGDistance+=parseInt(stationIfo[i]?.totalMiniLevelGrDistance);
                    totalLargeLevelGDistance+=parseInt(stationIfo[i]?.totalLargeLevelGrDistance);
                    totalAspanlDistance+=(parseFloat(stationIfo[i]?.totalAsphaltDistance));
                    totalSmallLevelAspDistance+=(parseFloat(stationIfo[i]?.totalSmallLevelAspDistance));
                    totalMiniLevelAspDistance+=(parseFloat(stationIfo[i]?.totalMiniLevelAspDistance));
                    totalLargeLevelAspDistance+=(parseFloat(stationIfo[i]?.totalLargeLevelAspDistance));
                      }
                   totalFemale=totalPassenger-totalMale;   
                   totalSmallLevelFemale=totalSmallLevelPassenger-totalSmallLevelMale;   
                   totalMiniLevelFemale=totalMiniLevelPassenger-totalMiniLevelMale;   
                   totalLargeLevelFemale=totalLargeLevelPassenger-totalLargeLevelMale;

                totalValue.push({
                  totalNoBus:totalNoBus,
                  totalVoyage:totalVoyage,
                  totalPassenger:totalPassenger,
                  totalMale:totalMale,
                  totalNoOfTerminals:totalNoOfTerminals,
                  totalFemale:totalFemale,
                  totalAspanlDistance:totalAspanlDistance,
                  totalGraveDistance:totalGraveDistance,
                  totalSmallLevelNoBus:totalSmallLevelNoBus,
                  totalMiniLevelNoBus:totalMiniLevelNoBus,
                  totalLargeLevelNoBus:totalLargeLevelNoBus,
                  totalSmallLevelPassenger:totalSmallLevelPassenger,
                  totalMiniLevelPassenger:totalMiniLevelPassenger,
                  totalLargeLevelPassenger:totalLargeLevelPassenger,
                  totalSmallLevelVoyage:totalSmallLevelVoyage,
                  totalMiniLevelVoyage:totalMiniLevelVoyage,
                  totalLargeLevelVoyage:totalLargeLevelVoyage,                  
                  totalSmallLevelMale:totalSmallLevelMale,
                  totalMiniLevelMale:totalMiniLevelMale,
                  totalLargeLevelMale:totalLargeLevelMale,
                  totalFemale:totalFemale,
                  totalSmallLevelFemale:totalSmallLevelFemale,
                  totalMiniLevelFemale:totalMiniLevelFemale,
                  totalLargeLevelFemale:totalLargeLevelFemale,
                  totalSmallLevelGDistance:totalSmallLevelGDistance,
                  totalMiniLevelGDistance:totalMiniLevelGDistance,
                  totalLargeLevelGDistance:totalLargeLevelGDistance,                  
                  totalLargeLevelAspDistance:totalLargeLevelAspDistance,
                  totalMiniLevelAspDistance:totalMiniLevelAspDistance,
                  totalSmallLevelAspDistance:totalSmallLevelAspDistance
                  })
                } 
                return res.json({
                      stationIfo,
                      totalValue,
                      });
              //  return res.status(200).json(routeinfo);
             } catch (error) {
               console.error('Error fetching ticket orders for route:', error);
               res.status(500).json({ error: 'Internal Server Error' });
            }};                    
     const getDailyRangeReport = async (req, res) => {
       try {
           const { startDate, endDate } = req.query;
       if (!startDate || !endDate) {
            return res.status(400).json({ error: 'startDate and endDate are required' });
         }
           let start = `${startDate} 00:00:00`;
           let end = `${endDate} 23:59:59`;
     const ticketOrders = await Ticket.findAll({
        where: {
          createdAt: {
           [Op.between]: [start, end]
          }},
        include: [
         { model: User },
         { model: Bus },
         { model: Route ,as: 'route'},
         { model: Station,as: 'station'}]});
    res.status(200).json(ticketOrders);
  } catch (error) {
    console.error('Error fetching ticket orders for bus:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }};  
     // Get ticket orders for each passenger
  const getTicketOrdersByTicketer = async (req, res) => {
          try {
            const { UserId } = req.params;
            const {startDate,endDate}  = req.query;
            let start = `${startDate} 00:00:00`;
            let end = `${endDate} 23:59:59`;
            const ticketOrders = await Ticket.findAll({
              where: {UserId:UserId,          
                      createdAt: {[Op.between]: [start, end]}},
                      include: [
                        { model:User},
                        { model: Bus },
                        { model: Route ,as: 'route'},
                        { model: Station,as: 'station'}]});
            res.status(200).json(ticketOrders);
            } catch (error) {
            console.error('Error fetching ticket orders for passenger:', error);
            res.status(500).json({ error: 'Internal Server Error' });
          }
        };
  // const getUniqueBuseListFromTicket = async (req, res, next) => {
  //   const { StationId } = req.params; 
  //   const {startDate}  = req.query;
  //   const dateInput = typeof startDate === 'string' ? new Date(startDate) : startDate;
  //    if (isNaN(dateInput)) {
  //      throw new Error("Invalid date");
  //     }
  //   const year = dateInput.getFullYear();
  //   const month = String(dateInput.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
  //   const day = String(dateInput.getDate()).padStart(2, '0');
  //   try {
  //   // Determine the start and end dates of the selected month
  //   const startDate = moment(`${year}-${month}-${day}`).startOf('month').toDate();
  //   const endDate = moment(startDate).endOf('month').toDate();
  // const currentMonthTicket = await Ticket.findAll({
  //     where: {
  //         StationId: StationId,
  //         createdAt: {
  //             [Op.between]: [startDate, endDate]
  //         }
  //     },
  //     include: [
  //         { model: User },
  //         { model: Bus },
  //         { model: Route, as: 'route' },
  //         { model: Station, as: 'station' }
  //     ]
  // });

  // // Extract unique buses from the currentMonthTicket results
  // const uniqueBuses = [...new Map(currentMonthTicket.map(ticket => [ticket.Bus.id, ticket.Bus])).values()];
  // // Map to get desired fields if needed, for example:
  // const busArray = uniqueBuses.map(bus => ({
  //     id: bus.id,
  //     name: bus.name, // Change this to the actual field you need
  //     // Add any other fields you want to include
  // }));

  // // Sending the unique buses array to the front end
  // res.json(busArray);
  //   }
  //   catch (error) {
  //     next(error);
  //   }
  //   }
   const getTicketOrdersByBus = async (req, res) => {
    const {startDate}  = req.query;
    const dateInput = typeof startDate === 'string' ? new Date(startDate) : startDate;
     if (isNaN(dateInput)) {
       throw new Error("Invalid date");
      }
    const year = dateInput.getFullYear();
    const month = String(dateInput.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
    const day = String(dateInput.getDate()).padStart(2, '0');
  try {  
    // Determine the start and end dates of the selected month
    const startDate = moment(`${year}-${month}-${day}`).startOf('month').toDate();
    const endDate = moment(startDate).endOf('month').toDate();

    // Fetch tickets for the specified month
    const tickets = await Ticket.findAll({
      where: {
        assignationDate: {
          [Op.between]: [startDate, endDate],
        },
      },
      include: [
                { model: Route ,as: 'route',include: [
                { model: Station, as: 'sourceStation' },
                { model: Station, as: 'destinationStation'}
             ]},]
        });

    // Group tickets by busTalga, stationId, and assignationDate
    const ticketsGrouped = {};
    tickets.forEach(ticket => {
      const date = moment(ticket.assignationDate).format('YYYY-MM-DD');
      const key = `${ticket.talga}-${ticket.StationId}-${ticket.routeId}`;
      // Initialize the structure if it doesn't exist
      if (!ticketsGrouped[key]) {
        ticketsGrouped[key] = {};
      }
      if (!ticketsGrouped[key][date]) {
        ticketsGrouped[key][date] = [];
      }
      // Push ticket to the corresponding nested array
      ticketsGrouped[key][date].push(ticket);
    });

    // Convert the object to an array of arrays
    const result = Object.values(ticketsGrouped).map(group => {
      return Object.values(group);
    });
    // Send response to frontend
    return res.json(result);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    return res.status(500).json({ error: 'An error occurred while fetching tickets.' });
  }
};
const getTicketBystationAndBusTalga = async (req, res) => {
    const { startDate, talga } = req.query;
    const { StationId } = req.params;
  if (!StationId || !talga ||!startDate) {
    return res.status(400).json({ error: 'StationId,startDate and talga is required' });
  }
    // Validate and parse startDate
    const dateInput = typeof startDate === 'string' ? new Date(startDate) : startDate;
    if (isNaN(dateInput)) {
        return res.status(400).json({ error: "Invalid date" });
    }

    const year = dateInput.getFullYear();
    const month = String(dateInput.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
    const day = String(dateInput.getDate()).padStart(2, '0');
    try {
        // Determine the start and end dates of the selected month
        const monthStartDate = moment(`${year}-${month}-${day}`).startOf('month').toDate();
        const monthEndDate = moment(monthStartDate).endOf('month').toDate();
        // Fetch tickets for the specified month, busTalga, and stationId
        const tickets = await Ticket.findAll({
            where: {
                assignationDate: {
                    [Op.between]: [monthStartDate, monthEndDate],
                },
                talga: talga,          // Adding busTalga filter
                StationId: StationId,     // Adding stationId filter
            },
            include: [
                 {
                    model: Route,
                    as: 'route',
                    include: [
                        { model: Station, as: 'sourceStation' },
                        { model: Station, as: 'destinationStation' }
                    ]
                }
            ]
        });

        const ticketsGrouped = {};
        tickets.forEach(ticket => {
            const date = moment(ticket.assignationDate).format('YYYY-MM-DD');
            const key = `${ticket.talga}-${ticket.StationId}-${ticket.routeId}`;
            // Initialize the structure if it doesn't exist
            if (!ticketsGrouped[key]) {
                ticketsGrouped[key] = {};
            }
            if (!ticketsGrouped[key][date]) {
                ticketsGrouped[key][date] = [];
            }
            // Push ticket to the corresponding nested array
            ticketsGrouped[key][date].push(ticket);
        });

        // Convert the object to an array of arrays
        const result = Object.values(ticketsGrouped).map(group => {
            return Object.values(group);
        });

        // Send response to frontend
        return res.json(result);
    } catch (error) {
        console.error('Error fetching tickets:', error);
        return res.status(500).json({ error: 'An error occurred while fetching tickets.' });
    }
};
   // Service Payment Report by Date Range  
  //  const getTotalSPaymentByDateRange = async (req, res) => {
  //    try {
  //     const {startDate,endDate}  = req.query;
  //     let start = `${startDate} 00:00:00`;
  //     let end = `${endDate} 23:59:59`;
  //     const ticketOrders = await Ticket.findAll({
  //       where: {createdAt: {[Op.between]: [start, end]}},
  //                include: [
  //                  { model:User},
  //                  { model: Bus },
  //                  { model: Route ,as: 'route'},
  //                  { model: Station,as: 'station'}]});
  //     let totalData=[];             
  //     if(ticketOrders?.length>0){
  //         let totalSpayment=0;
  //         for(let i=0 ;i<ticketOrders?.length;i++){
  //           totalSpayment+=parseInt(ticketOrders[i]?.servicePayment);
  //         }
  //       totalData.push({totalSpayment:totalSpayment})
  //       }
  //      res.status(200).json(totalData);
  //     } catch (error) {
  //      console.error('Error fetching payment for ticketer:', error);
  //      res.status(500).json({ error: 'Internal Server Error' });
  //    }
  //  };
    // Service Payment Report by Ticketer
  const getTotalSPaymentByTicketer = async (req, res) => {
     try {
      const { UserId } = req.params;
      const {startDate,endDate}  = req.query;
      let start = `${startDate} 00:00:00`;
      let end = `${endDate} 23:59:59`;
      const ticketer = await User.findByPk(UserId)
      const ticketOrders = await Ticket.findAll({
        where: {UserId:UserId,          
                 createdAt: {[Op.between]: [start, end]}},
                 include: [
                   { model:User},
                   { model: Bus },
                   { model: Route ,as: 'route'},
                   { model: Station,as: 'station'}]});
      let totalData=[];             
      if(ticketOrders?.length>0){
          const ticketerName=ticketer?.dataValues?.firstName+" "+ticketer?.dataValues?.lastName;         
          let totalSpayment=0;
          for(let i=0 ;i<ticketOrders?.length;i++){
            totalSpayment+=parseInt(ticketOrders[i]?.servicePayment);
          }
        totalData.push({ticketerName:ticketerName,totalSpayment:totalSpayment})
        }
       res.status(200).json(totalData);
      } catch (error) {
       console.error('Error fetching payment for ticketer:', error);
       res.status(500).json({ error: 'Internal Server Error' });
     }
   };
// Service Payment Report by Date Range
  const getTotalSPaymentByStation = async (req, res) => {
     try {
      const { StationId } = req.params;
      const {startDate,endDate}  = req.query;
      let start = `${startDate} 00:00:00`;
      let end = `${endDate} 23:59:59`;
        const tickets = await Ticket.findAll({
            where: {
                createdAt: {
                    [Op.between]: [start, end],
                 },
                StationId: StationId,     // Adding stationId filter
            },
            include: [
                 {
                    model: Route,
                    as: 'route',
                    include: [
                        { model: Station, as: 'sourceStation' },
                        { model: Station, as: 'destinationStation' }
                    ]
                }
            ]
        });

        const ticketsGrouped = {};
        tickets.forEach(ticket => {
            const date = moment(ticket.assignationDate).format('YYYY-MM-DD');
            const key = `${ticket.servicePayment}-${ticket.routeId}`;
            // Initialize the structure if it doesn't exist
            if (!ticketsGrouped[key]) {
                ticketsGrouped[key] = {};
            }
            if (!ticketsGrouped[key][date]) {
                ticketsGrouped[key][date] = [];
            }
            // Push ticket to the corresponding nested array
            ticketsGrouped[key][date].push(ticket);
        });

        // Convert the object to an array of arrays
        const result = Object.values(ticketsGrouped).map(group => {
            return Object.values(group);
        });
        // Send response to frontend
        return res.json(result);

      } catch (error) {
     console.error('Error fetching payment for ticketer:', error);
       res.status(500).json({ error: 'Internal Server Error' });
     }};
    // check seat reservation
    const checkSeatReservation = async (req, res) => {
      try {
        const { seatNumber, reservationDate, BusId } = req.body;
        // Find if there's any existing ticket for the provided seatNumber, reservationDate, and BusId
        const existingTicket = await Ticket.find({
         where: {
          BusId: BusId,
          seatNumber: seatNumber,
          reservationDate:reservationDate
        }
      });

      if (existingTicket) {
        return res.status(200).json({ message: 'Seat is already reserved for the provided date' });
      } else {
        return res.status(404).json({ message: 'Seat is available for the provided date' });
      }
    } catch (error) {
      console.error('Error checking seat reservation:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  };
// Get free seat numbers for each bus
const getFreeSeatNumbersByBus = async (req, res) => {
  try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const {BusId,assignationDate,assignId}  = req.query;
      if (!BusId || !assignationDate || !assignId) {
        return res.status(400).json({ error: 'BusId and assignationDate are required parameters' });
      }
    const freeSeatNumbersByBus = [];
      const bus = await Bus.findByPk(BusId);
        const bookedTickets = await Ticket.findAll({
          where: { assignId,
            assignationDate
                  },
         attributes: ['seatNumber'],
          raw: true,
        });

        const bookedSeatNumbers = bookedTickets.map(ticket => ticket.seatNumber);
        const freeSeatNumbers = [];
        for (let i = 1; i <= bus.capacity; i++) {
          if (!bookedSeatNumbers.includes(String(i))) {
            freeSeatNumbers.push(i);
          }}
        freeSeatNumbersByBus.push({
          busId: bus.id,
          busDetails: bus,
          freeSeatNumbers
        });
    res.status(200).json(freeSeatNumbersByBus);
  } catch (error) {
    console.error('Error fetching free seat numbers by bus:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
// Get reserved seat numbers for each bus
const getReservedSeatNumbersByBus = async (req, res) => {
  try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const {BusId,assignationDate,assignId}  = req.query;
      if (!BusId || !assignationDate || !assignId) {
        return res.status(400).json({ error: 'BusId and assignationDate are required parameters' });
      }
     const reservedSeatNumbersByBus = [];
     const bus = await Bus.findByPk(BusId);
     const bookedTickets = await Ticket.findAll({
      where: { assignId,
        assignationDate
            },
      attributes: ['seatNumber'],
        raw: true,
       });
        // Extract booked seat numbers
        const reservedSeatNumbers = bookedTickets.map(ticket => ticket.seatNumber); 
        // Push the result for this bus including bus information
        reservedSeatNumbersByBus.push({
          busId: bus.id,
          busDetails: bus,
          reservedSeatNumbers
        });
     // }
   // }
    res.status(200).json(reservedSeatNumbersByBus);
  } catch (error) {
    console.error('Error fetching free seat numbers by bus:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
   module.exports = {
     createTicketOrder,
     getAllTicketOrders,
     getTicketOrderById,
     updateTicketOrderById,
     deleteTicketOrderById,
     getTicketOrdersByBus,
     getTicketOrdersByRoute,
     getTicketOrdersByTicketer,
     checkSeatReservation,
     getReservedSeatNumbersByBus,
     getFreeSeatNumbersByBus,
     registerMoreTicket,
    //  getTotalSPaymentByDateRange,
    getGeneralTicketOrdersByRoute,
     getTotalSPaymentByTicketer,
     getTotalSPaymentByStation,
     getTicketBystationAndBusTalga,
     getDailyRangeReport
   };
