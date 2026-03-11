// dashboardController.js
const { Op } = require('sequelize');
const Accident = require('../models/accidentModel');
const Association = require('../models/assocationModel');
const Attendance = require('../models/attendanceModel');
const Bus = require('../models/busModel');
const BusOwner = require('../models/gymOwnerModel');
const Communication = require('../models/communicationModel');
const Driver = require('../models/driverModel');
const EmergencyContact = require('../models/emergencyModel');
const User = require('../models/usersModel');
const Feedback = require('../models/feedbackModel');
const LostAndFoundMaterial = require('../models/lostModel');
const Maintenance = require('../models/maintainanceModel');
const Passenger = require('../models/trainerModel');
const Punishment = require('../models/punishmentModel');
const ServicePayment = require('../models/servicePaymentModel');
const Gym = require('../models/gymModel');
const Route = require('../models/terminalModel');
const Ticket = require('../models/ticketsModel');


// exports.getDashboardStats = async (req, res, next) => {
//   try {
//     const stats = {
//       accidents: await Accident.count(),
//       associations: await Association.count(),
//       attendances: await Attendance.count(),
//       busAssignations: await BusAssignation.count(),
//       buses: await Bus.count(),
//       busOwners: await BusOwner.count(),
//       busRoutings: await BusRouting.count(),
//       communications: await Communication.count(),
//       drivers: await Driver.count(),
//       emergencyContacts: await EmergencyContact.count(),
//       employees: await User.count(),
//       feedbacks: await Feedback.count(),
//       lostAndFoundMaterials: await LostAndFoundMaterial.count(),
//       maintenances: await Maintenance.count(),
//       passengers: await Passenger.count(),
//       punishments: await Punishment.count(),
//       servicePayments: await ServicePayment.count(),
//       Gyms: await Gym.count(),
//       terminals: await Route.count(),
//       tickets: await Ticket.count(),
//       users: await User.count(),
//       // Add counts for other models here
//     };

//     res.json(stats);
//   } catch (error) {
//     next(error);
//   }
// };
// Function to format the date
function formatDate(date) {
    // Convert to a Date object if it's a string
  const dateInput = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(dateInput)) {
    throw new Error("Invalid date");
  }
    const year = dateInput.getFullYear();
    const month = String(dateInput.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
    const day = String(dateInput.getDate()).padStart(2, '0');
    const hours = String(dateInput.getHours()).padStart(2, '0');
    const minutes = String(dateInput.getMinutes()).padStart(2, '0');
    const seconds = String(dateInput.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
 }
 const getStartAndEndOfCurrentMonth = () => {
 const date = new Date();  
  // Start of current month
  const startOfCurrentMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  startOfCurrentMonth.setHours(0, 0, 0, 0); // Set time to start of the day
  // End of current month
  const endOfCurrentMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0); // Last day of the current month
  endOfCurrentMonth.setHours(23, 59, 59, 999); // Set time to end of the day
  const formattedStartOfCurrentMonth = formatDate(startOfCurrentMonth);
  const formattedEndOfCurrentMonth = formatDate(endOfCurrentMonth);
  return { formattedStartOfCurrentMonth, formattedEndOfCurrentMonth };
};
const getStartAndEndOfLastMonth = () => {
  const date = new Date();
  // Set the date to the first day of the current month
  date.setDate(1);
  // Go to the previous month
  date.setMonth(date.getMonth() - 1);
  // Start of last month
  const startOfLastMonth = new Date(date);
  startOfLastMonth.setHours(0, 0, 0, 0);
  // End of last month
  const endOfLastMonth = new Date(date);
  endOfLastMonth.setMonth(endOfLastMonth.getMonth() + 1); // Move to the first day of the current month
  endOfLastMonth.setDate(0); // Go to the last day of the last month
  endOfLastMonth.setHours(23, 59, 59, 999);
  const formattedStartOfLastMonth = formatDate(startOfLastMonth);
  const formattedEndOfLastMonth = formatDate(endOfLastMonth);  
  return { formattedStartOfLastMonth, formattedEndOfLastMonth };
};

exports.getDashboardStasticsByGym = async (req, res, next) => {
  try {
    const { GymId } = req.params;
     const allTickets = await Ticket.findAll({ where: { GymId:GymId},include: [
           { model: User },
           { model: Bus },
           { model: Route ,as: 'route'},
           { model: Gym,as: 'gym'}]});
     const uniqueAssignedCounts = new Set(allTickets.map(ticket => ticket.gymId));
     const uniqueAssignBusCount = uniqueAssignedCounts.size;
     const uniqueBusCounts = new Set(allTickets.map(ticket => ticket.talga));
     const uniqueBusCount = uniqueBusCounts.size;
      // const uniqueAssignedCounts = allTickets.map(innerArray => {
      // const NoOfAssignedBuses = new Set(innerArray.map(item => item.talga));
      //    return NoOfAssignedBuses.size; // Count of unique assignBus
      //   }); 
      // const NoOfBusArray = allTickets.map(innerArray => {
      // const NoOfBuses = new Set(innerArray.map(item => item.talga));
      //    return NoOfBuses.size; // Count of unique assignBus
      //   }); 
    const stats = {
      accidents: await Accident.count({where: { GymId:GymId}}),
      associations: await Association.count({ where: { GymId:GymId}}),
      attendances: await Attendance.count({ where: { GymId:GymId}}),
      busAssignations:uniqueAssignBusCount,
      buses:uniqueBusCount,
      busOwners: await BusOwner.count({ where: { GymId:GymId}}),
      busRoutings:uniqueAssignBusCount,
      communications: await Communication.count({ where: { GymId:GymId}}),
      drivers: await Driver.count({ where: { GymId:GymId}}),
      emergencyContacts: await EmergencyContact.count({ where: { GymId:GymId}}),
      employees: await User.count({ where: { GymId:GymId}}),
      feedbacks: await Feedback.count({ where: { GymId:GymId}}),
      lostAndFoundMaterials: await LostAndFoundMaterial.count({ where: { GymId:GymId}}),
      maintenances: await Maintenance.count({ where: { GymId:GymId}}),
      passengers: await Passenger.count({ where: { GymId:GymId}}),
      punishments: await Punishment.count({ where: { GymId:GymId}}),
      servicePayments: await ServicePayment.count({ where: {GymId:GymId}}),
      Gyms: await Gym.count({ where: { GymId:GymId}}),
      terminals: await Route.count({ where: { sourceGymId:GymId}}),
      tickets: await Ticket.count({ where: { GymId:GymId}}),
      users: await User.count({ where: { GymId:GymId}}),
      // Add counts for other models here
    };
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

  exports.getUniqueBuseListFromTicket = async (req, res, next) => {
    try {
  const { GymId } = req.params;
  if (!GymId) {
    return res.status(400).json({ error: 'GymId is required' });
  }
  const { formattedStartOfCurrentMonth, formattedEndOfCurrentMonth } = getStartAndEndOfCurrentMonth();
  const currentMonthTicket = await Ticket.findAll({
      where: {
          GymId: GymId,
          createdAt: {
              [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth]
          }
      },
      include: [
          // { model: User },
          { model: Bus },
          // { model: Route, as: 'route' },
          // { model: Gym, as: 'Gym' }
      ]
  });

  // Extract unique buses from the currentMonthTicket results
  const uniqueBuses = [...new Map(currentMonthTicket.map(ticket => [ticket?.id,ticket?.talga])).values()];
     
  // Map to get desired fields if needed, for example:
// Use Set to get unique values
const uniqueBusesSet = new Set(uniqueBuses);

// Convert Set back to Array if needed
const uniqueBusesArray = Array.from(uniqueBusesSet);


  // Sending the unique buses array to the front end
  res.json(uniqueBusesArray);
    }
    catch (error) {
      next(error);
    }
    }
    
exports.getCurrentMonthStasticsByGym = async (req, res, next) => {
  try {
    const { GymId } = req.params;
    const { formattedStartOfCurrentMonth, formattedEndOfCurrentMonth } = getStartAndEndOfCurrentMonth();
     const currentMonthTicket = await Ticket.findAll({
          where: { GymId:GymId,createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth]}},
            include: [
            { model:User},
            { model: Bus },
            { model: Route ,as: 'route'},
            { model: Gym,as: 'Gym'}]}); 
     const uniqueAssignedCounts = new Set(currentMonthTicket.map(ticket => ticket.assignId));
     const uniqueAssignBusCount = uniqueAssignedCounts.size;
     const uniqueBusCounts = new Set(currentMonthTicket.map(ticket => ticket.BusId));
     const uniqueBusCount = uniqueBusCounts.size;
     const uniqueRouteCounts = new Set(currentMonthTicket.map(ticket => ticket.routeId));
     const uniqueRouteCount = uniqueRouteCounts.size;
    
     const currentMonthStats = {
      accidents: await Accident.count({ where: {GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      associations: await Association.count({ where: {GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      attendances: await Attendance.count({ where: { GymId:GymId,createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      busAssignations:uniqueAssignBusCount,
      //  await BusAssignation.count({ where: { createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      buses: uniqueBusCount,
      // await Bus.count({ where: { createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      busOwners: await BusOwner.count({ where: {GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      // busRoutings:uniqueAssignBusCount,
      communications: await Communication.count({ where: {GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      drivers: await Driver.count({ where: {GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      emergencyContacts: await EmergencyContact.count({ where: {GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      employees: await User.count({ where: {GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      feedbacks: await Feedback.count({ where: {GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      lostAndFoundMaterials: await LostAndFoundMaterial.count({ where: { createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      maintenances: await Maintenance.count({ where: {GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      passengers: await Passenger.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      punishments: await Punishment.count({ where: { createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      servicePayments: await ServicePayment.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      Gyms: await Gym.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      terminals:uniqueRouteCount,
      // await Route.count({ where: { createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      tickets:currentMonthTicket.length,
      // await Ticket.count({ where: { createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
      users: await User.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth] } } }),
    };
    res.json(currentMonthStats);
  } catch (error) {
    next(error);
  }
};
  exports.getCurrentMonthReportByRoute = async (req, res, next) => {
  try {
   const { GymId } = req.params;
    const { formattedStartOfCurrentMonth, formattedEndOfCurrentMonth } = getStartAndEndOfCurrentMonth();
    const ticketOrders = await Ticket.findAll({
         where: {GymId:GymId,
          createdAt: {
           [Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth]
          }},
      include: [
        { model: User },
        { model: Bus },
        { model: Route, as: 'route' },
        { model: Gym, as: 'Gym' }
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
      let routeinfo=[]
      if(routeArray?.length>0){
      for(let i=0;i<routeArray.length;i++)
            {
  const ticketOrdersByRoute = await Ticket.findAll({
            where: {routeId:routeArray[i],
                    createdAt: {[Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth]}},
            include: [
            { model:User},
            { model: Bus },
            { model: Route ,as: 'route'},
            { model: Gym,as: 'Gym'}]}); 
        assignBususArray.push(ticketOrdersByRoute);
        const malePassenger = await Ticket.findAll({
         where:{ routeId:routeArray[i],
                 GymId:GymId,
                 createdAt: {[Op.between]: [formattedStartOfCurrentMonth, formattedEndOfCurrentMonth]},              
                 gender:"ወ"},
              include: [
              { model:User},
              { model: Bus },
              { model: Route ,as: 'route'},
              { model: Gym,as: 'Gym'}]});     
              const busRouting = await Route.findByPk(routeArray[i], {
                include: [{ model: Gym, as: 'sourceGym' },
                          { model: Gym, as: 'destinationGym' },],
                        });
              const uniqueCounts = assignBususArray.map(innerArray => {
              const uniqueBuses = new Set(innerArray.map(item => item.assignId));
                return uniqueBuses.size; // Count of unique assignBus
                });    
              const NoOfBusArray = assignBususArray.map(innerArray => {
              const NoOfBuses = new Set(innerArray.map(item => item.BusId));
                return NoOfBuses.size; // Count of unique assignBus
                }); 
              const NoOfSmallLevelBusesArray = assignBususArray.map(innerArray => {
                // Filter for tickets with BusType 'small level'
                const smallLevelBuses = innerArray.filter(item => item.busType === 'አነስተኛ');
                // Create a Set to get unique BusId values
                  const NoOfBuses = new Set(smallLevelBuses.map(item => item.BusId));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfBuses.size;
                });
                 const NoOfMiniLevelBusesArray = assignBususArray.map(innerArray => {
                  // Filter for tickets with BusType 'small level'
                  const smallLevelBuses = innerArray.filter(item => item.busType === 'መለስተኛ');
                  // Create a Set to get unique BusId values
                  const NoOfBuses = new Set(smallLevelBuses.map(item => item.BusId));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfBuses.size;
                });
                const NoOfLargeLevelBusesArray = assignBususArray.map(innerArray => {
                  // Filter for tickets with BusType 'small level'
                  const smallLevelBuses = innerArray.filter(item => item.busType === 'አገር አቋራጭ');
                  // Create a Set to get unique BusId values
                  const NoOfBuses = new Set(smallLevelBuses.map(item => item.BusId));
                  // Return the count of unique BusIds for 'small level'
                  return NoOfBuses.size;
                });
                  // const NoOfsmallLevelBusArray = assignBususArray.map(innerArray => {
                  //     const smallLevelBuses = innerArray.filter(item => item.busType === 'አነስተኛ');
                  //     return smallLevelBuses.length; // Count of 'አነስተኛ' bus type
                  // });
                  routeinfo.push({voyage:uniqueCounts[i],NoBus:NoOfBusArray[i],sourceGym:busRouting.sourceGym.GymName,
                  destinationGym:busRouting.destinationGym.GymName,asphaltDistance:busRouting.asphaltDistance,
                  graveDistance:busRouting.graveDistance,routeId:busRouting.id,GymId:busRouting.sourceGym.GymId,
                  male:malePassenger.length,totalPassenger:ticketOrdersByRoute.length,smallLevelBus:NoOfSmallLevelBusesArray[i],
                  miniLevelBus:NoOfMiniLevelBusesArray[i],largeLevelBus:NoOfLargeLevelBusesArray[i]})
                 }} 
              res.json(routeinfo);
             } catch (error) {
              next(error);
            }};
exports.getLastMonthStasticsByGym = async (req, res, next) => {
  try {
    const { GymId } = req.params;
    const { formattedStartOfLastMonth, formattedEndOfLastMonth } = getStartAndEndOfLastMonth();
         const lastMonthTicket = await Ticket.findAll({
          where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth]}},
            include: [
            { model:User},
            { model: Bus },
            { model: Route ,as: 'route'},
            { model: Gym,as: 'Gym'}]}); 
     const uniqueAssignedCounts = new Set(lastMonthTicket.map(ticket => ticket.assignId));
     const uniqueAssignBusCount = uniqueAssignedCounts.size;
     const uniqueBusCounts = new Set(lastMonthTicket.map(ticket => ticket.BusId));
     const uniqueBusCount = uniqueBusCounts.size;
     const uniqueRouteCounts = new Set(lastMonthTicket.map(ticket => ticket.routeId));
     const uniqueRouteCount = uniqueRouteCounts.size;

    const lastMonthStats = {
      accidents: await Accident.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      associations: await Association.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      attendances: await Attendance.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      busAssignations:uniqueAssignBusCount,
      // await BusAssignation.count({ where: { createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      buses:uniqueBusCount,
      // busRoutings:uniqueAssignBusCount,
      // await BusRouting.count({ where: { createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      // await Bus.count({ where: { createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      busOwners: await BusOwner.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      communications: await Communication.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      drivers: await Driver.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      emergencyContacts: await EmergencyContact.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      employees: await User.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      feedbacks: await Feedback.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      lostAndFoundMaterials: await LostAndFoundMaterial.count({ where: { createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      maintenances: await Maintenance.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      passengers: await Passenger.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      punishments: await Punishment.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      servicePayments: await ServicePayment.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      Gyms: await Gym.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      terminals:uniqueRouteCount,
      // await Route.count({ where: { createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      tickets:lastMonthTicket.length, 
      // await Ticket.count({ where: { createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
      users: await User.count({ where: { GymId:GymId, createdAt: { [Op.between]: [formattedStartOfLastMonth, formattedEndOfLastMonth] } } }),
    };
    res.json(lastMonthStats);
  } catch (error) {
    next(error);
  }
};

const getStartAndEndOfEachMonth = (year, month) => {
    const startOfMonth = new Date(year, month, 1);
    startOfMonth.setHours(0, 0, 0, 0); // Start of the day

    const endOfMonth = new Date(year, month + 1, 0); // Last day of the month
    endOfMonth.setHours(23, 59, 59, 999); // End of the day    
    return { startOfMonth, endOfMonth };
};

exports.getYearlyStatisticsByGym = async (req, res, next) => {
    try {
        const { GymId } = req.params;
        const currentYear = new Date().getFullYear(); // Get the current year
        const monthlyStats = [];
        // const monthList=[]           
        for (let month = 0; month < 12; month++) { // Loop through each month
            const { startOfMonth, endOfMonth } = getStartAndEndOfEachMonth(currentYear, month);
            const currentMonthTickets = await Ticket.findAll({
                where: {
                    GymId: GymId,
                    createdAt: { [Op.between]: [startOfMonth, endOfMonth] }
                },
                include: [
                    { model: User },
                    { model: Bus },
                    { model: Route, as: 'route' },
                    { model: Gym, as: 'Gym' }
                ]
            });
            const uniqueAssignedCounts = new Set(currentMonthTickets.map(ticket => ticket.assignId));
            const uniqueAssignBusCount = uniqueAssignedCounts.size;
            const uniqueBusCounts = new Set(currentMonthTickets.map(ticket => ticket.BusId));
            const uniqueBusCount = uniqueBusCounts.size;
            const uniqueRouteCounts = new Set(currentMonthTickets.map(ticket => ticket.routeId));
            const uniqueRouteCount = uniqueRouteCounts.size;
            // monthList.push(month + 1)
            // Gather statistics for the current month
            const currentMonthStats = {
                month: month + 1, // Store the month (1-12)
                tickets: currentMonthTickets.length,
                busAssignations: uniqueAssignBusCount,
                buses: uniqueBusCount,
                terminals: uniqueRouteCount,
                accidents: await Accident.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                associations: await Association.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                attendances: await Attendance.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                busOwners: await BusOwner.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                communications: await Communication.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                drivers: await Driver.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                emergencyContacts: await EmergencyContact.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                employees: await User.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                feedbacks: await Feedback.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                lostAndFoundMaterials: await LostAndFoundMaterial.count({ where: { createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                maintenances: await Maintenance.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                passengers: await Passenger.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                punishments: await Punishment.count({ where: { createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
                servicePayments: await ServicePayment.count({ where: { GymId: GymId, createdAt: { [Op.between]: [startOfMonth, endOfMonth] } } }),
             };
           monthlyStats.push(currentMonthStats);
          }
      // console.log("monthlyStats===",monthlyStats)
        const completedData=[{monthlyStats:monthlyStats}]
        res.json(completedData); // Return the statistics for each month
     } catch (error) {
        next(error);
     }
  };
  
  // Get ticket order reports for each of the 7 days starting from a given date
exports.getWeeklyTicketOrdersByRoute = async (req, res) => {
  try {
    const { startDate } = req.query;
    const { GymId } = req.params;
    // Parse the startDate
    const start = new Date(startDate);
    let reports = [];

    // Loop through the next 7 days
    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(start);
      currentDate.setDate(start.getDate() + i);
      const startDate = `${currentDate.toISOString().split('T')[0]} 00:00:00`;
      const endDate = `${currentDate.toISOString().split('T')[0]} 23:59:59`;
      const formattedStart = formatDate(startDate);
      const formattedEnd = formatDate(endDate);
      
      const ticketOrders = await Ticket.findAll({
        where: {
          GymId: GymId,
          createdAt: {
            [Op.between]: [formattedStart, formattedEnd],
          },
        },
        include: [
          { model: User },
          { model: Bus },
          { model: Route, as: 'route' },
          { model: Gym, as: 'Gym' },
        ],
      });

      let routeArray = [];
      let assignBususArray = []; // To store orders for unique bus identification
      if (ticketOrders.length > 0) {
        for (let j = 0; j < ticketOrders.length; j++) {
          const currentRouteId = ticketOrders[j].routeId;
          if (!routeArray.includes(currentRouteId)) {
            routeArray.push(currentRouteId);
          }
          assignBususArray.push(ticketOrders[j]); // Collect orders for further analysis
        }
      }

      // Create a single route object for daily report
      let dailyReport = {
        date: formattedStart.split(' ')[0], // Just the date part
        totalRoutes: routeArray.length,
        totalPassengers: 0,
        totalMalePassengers: 0,
        totalFemalePassengers: 0,
        uniqueAssignedBuses: 0,
        uniqueBuses: 0,
        smallLevelBus: 0,
        miniLevelBus: 0,
        largeLevelBus: 0,
      };

      const malePassenger = await Ticket.findAll({
        where: {
          GymId: GymId,
          createdAt: {[Op.between]: [formattedStart, formattedEnd] },
          gender: "ወ", // Assuming this means male in your context
        },
        include: [{ model: User }],
      });

      // Calculate female passengers
      const femalePassengerCount = ticketOrders.length - malePassenger.length;

      // Unique bus assignments
      const uniqueBuses = new Set(assignBususArray.map(item => item.assignId));
      dailyReport.uniqueAssignedBuses = uniqueBuses.size;

      // Count of unique Bus IDs
      const uniqueBusIds = new Set(assignBususArray.map(item => item.BusId));
      dailyReport.uniqueBuses = uniqueBusIds.size;

      // Calculate totals
      dailyReport.totalPassengers = ticketOrders.length;
      dailyReport.totalMalePassengers = malePassenger.length;
      dailyReport.totalFemalePassengers = femalePassengerCount;

      // Add bus types
      const smallLevelBuses = assignBususArray.filter(item => item.busType === 'አነስተኛ');
      dailyReport.smallLevelBus = new Set(smallLevelBuses.map(item => item.BusId)).size;

      const miniLevelBuses = assignBususArray.filter(item => item.busType === 'መለስተኛ');
      dailyReport.miniLevelBus = new Set(miniLevelBuses.map(item => item.BusId)).size;

      const largeLevelBuses = assignBususArray.filter(item => item.busType === 'አገር አቋራጭ');
      dailyReport.largeLevelBus = new Set(largeLevelBuses.map(item => item.BusId)).size;

      reports.push(dailyReport);
    }

    return res.status(200).json(reports);
  } catch (error) {
    console.error('Error fetching ticket orders for route:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};