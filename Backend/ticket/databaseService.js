const bcrypt = require("bcryptjs");
const { Op } = require('sequelize');

const Employee = require("../dbModel/employeeSequelizeModel");
const Ticket = require("../dbModel/ticketSequelizeModel");

const getTickets = async (argument, isAdminRoute) => {
  const { employeeId } = argument;
  const page = argument.page;
  const limit = argument.limit;
  const search = argument.search;
  const offset = (page - 1) * limit;

  let options = {
    where: {
      isExist: true
    },
    offset,
    limit
  };

  if (search) {
    options.where.ticketTitle = {
      [Op.like]: `%${search}%`
    };
  }

  if (!isAdminRoute) {
    options.where.employeeId = employeeId;
  }

  const { count, rows } = await Ticket.findAndCountAll(options);

  return { tickets: rows, total: count };
};


const getSingleTicket = async (argument) => {
  const { employeeId, ticketId, adminCheck } = argument;

  let options = {
    where: { isExist: true },
  };

  if (adminCheck) {
    options.where.ticketId= ticketId;
  } else {
    options.where.employeeId = employeeId;
    options.where.ticketId= ticketId;
  }

  const ticket = await Ticket.findOne(options);

  if (!ticket) {
    return null;
  }

  return ticket;
};

const updateTicketImage = async (ticketId, newFilePath) => 
{
  await Ticket.update(
    { imageName: newFilePath },
    { where: { ticketId: ticketId } }
  );
};

const addTicket = async (data) => {
  const ticket = await Ticket.create({
    ticketTitle: data.title,
    ticketDescription: data.description,
    status: "Open",
    priority: data.priority,
    employeeId: data.employeeId,
    isExist: true,
  });
    
  return ticket;
};

const deleteTicketForEmployee = async (ticketId) => {
  const [updatedCount] = await Ticket.update(
    { isExist: false },
    {
      returning: true,
      where: {
        ticketId: ticketId,
        isExist: true,
        status: {
          [Op.or]: ['Open', 'Closed']
        }
      }
    }
  );
  
  return updatedCount;
};

const deleteTicketForAdmin = async (ticketId) => {
  const [updatedCount] = await Ticket.update(
    { isExist: false },
    { where: { ticketId: ticketId, isExist: true } }
  );
  
  return updatedCount;
};

const upadateTicketForAdmin = async (argument) => {
  const [rowsUpdated, [updatedTicket]] = await Ticket.update(
    {
      status: argument.status,
      priority: argument.priority,
    },
    {
      where: { ticketId: argument.ticketId },
      returning: true, 
    }
  );

  return updatedTicket;
};

const upadateTicketForEmployee = async (argument) => {
  const [rowsUpdated, [updatedTicket]] = await Ticket.update(
    {
      ticketTitle: argument.title,
      ticketDescription: argument.description,
      priority: argument.priority,
    },
    {
      where: { ticketId: argument.ticketId },
      returning: true, 
    }
  );

  return updatedTicket;
};

const addEmployee = async (argument) => {
  const saltRounds = 10; 
  const hashedPassword = await bcrypt.hash(argument.password, saltRounds);

  const employee = await Employee.create({
    email: argument.email,
    name: argument.name,
    password: hashedPassword, 
    adminRole: argument.isAdmin,
  });

  const result = {
    id: employee.id,
    email: employee.email,
    name: employee.name,
    adminRole: employee.adminRole,
  };

  return result;
};

const loginCredentials = async (argument) => {
  const employee = await Employee.findOne({
    where: { email: argument.email }
  });
   
  const isAdmin = employee.adminRole;
  const passwordMatches = await bcrypt.compare(argument.password, employee.password);

  if (passwordMatches) {
    return {employeeId : employee.employeeId , isAdmin : isAdmin};
  }
  else {
    return {employeeId : -1 , isAdmin : isAdmin};
  }
};

module.exports = {
  getTickets,
  addTicket,
  upadateTicketForAdmin,
  upadateTicketForEmployee,
  addEmployee,
  loginCredentials,
  updateTicketImage,
  getSingleTicket,
  deleteTicketForEmployee,
  deleteTicketForAdmin
};
