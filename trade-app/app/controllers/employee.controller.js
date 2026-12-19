const db = require("../models");
const Employee = db.employees;

exports.create = (req, res) => {
  if (req.body.IdEmployee === undefined) {
    res.status(400).send({ message: "IdEmployee is required!" });
    return;
  }

  Employee.create({ ...req.body, IdEmployee: Number(req.body.IdEmployee) })
    .then((data) => res.status(201).send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error creating Employee." }));
};

exports.findAll = (req, res) => {
  Employee.findAll()
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error retrieving Employees." }));
};

exports.findOne = (req, res) => {
  const id = Number(req.params.id);

  Employee.findByPk(id)
    .then((data) => {
      if (!data) return res.status(404).send({ message: `Employee with id=${id} not found.` });
      res.send(data);
    })
    .catch(() => res.status(500).send({ message: `Error retrieving Employee with id=${id}.` }));
};

exports.update = (req, res) => {
  const id = Number(req.params.id);

  Employee.update(req.body, { where: { IdEmployee: id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Employee was updated successfully." });
      else res.status(404).send({ message: `Cannot update Employee with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: `Error updating Employee with id=${id}: ${err.message}` }));
};

exports.delete = (req, res) => {
  const id = Number(req.params.id);

  Employee.destroy({ where: { IdEmployee: id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Employee was deleted successfully." });
      else res.status(404).send({ message: `Employee with id=${id} not found.` });
    })
    .catch((err) => res.status(500).send({ message: `Could not delete Employee with id=${id}: ${err.message}` }));
};

exports.deleteAll = (req, res) => {
  Employee.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} Employees were deleted successfully.` }))
    .catch((err) => res.status(500).send({ message: err.message || "Error removing all Employees." }));
};