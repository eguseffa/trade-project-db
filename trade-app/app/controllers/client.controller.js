const { QueryTypes } = require("sequelize");
const db = require("../models");
const Client = db.clients;

exports.create = (req, res) => {
  if (req.body.IdClient === undefined) {
    res.status(400).send({ message: "IdClient is required!" });
    return;
  }

  Client.create({ ...req.body, IdClient: Number(req.body.IdClient) })
    .then((data) => res.status(201).send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error creating Client." }));
};

exports.findAll = (req, res) => {
  Client.findAll()
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error retrieving Clients." }));
};

exports.findOne = (req, res) => {
  const id = Number(req.params.id);

  Client.findByPk(id)
    .then((data) => {
      if (!data) return res.status(404).send({ message: `Client with id=${id} not found.` });
      res.send(data);
    })
    .catch(() => res.status(500).send({ message: `Error retrieving Client with id=${id}.` }));
};

exports.update = (req, res) => {
  const id = Number(req.params.id);

  Client.update(req.body, { where: { IdClient: id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Client was updated successfully." });
      else res.status(404).send({ message: `Cannot update Client with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: `Error updating Client with id=${id}: ${err.message}` }));
};

exports.delete = (req, res) => {
  const id = Number(req.params.id);

  Client.destroy({ where: { IdClient: id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Client was deleted successfully." });
      else res.status(404).send({ message: `Client with id=${id} not found.` });
    })
    .catch((err) => res.status(500).send({ message: `Could not delete Client with id=${id}: ${err.message}` }));
};

exports.deleteAll = (req, res) => {
  Client.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} Clients were deleted successfully.` }))
    .catch((err) => res.status(500).send({ message: err.message || "Error removing all Clients." }));
};

exports.findByMinDiscount = (req, res) => {
  const pct = Number(req.params.pct);
  if (Number.isNaN(pct)) {
    return res.status(400).send({ message: "Invalid pct parameter." });
  }

  db.sequelize
    .query(
      `SELECT *
       FROM client
       WHERE discount_pct >= :pct
       ORDER BY id_client`,
      {
        model: Client,
        mapToModel: true,
        replacements: { pct },
        type: QueryTypes.SELECT,
      }
    )
    .then((rows) => res.send(rows))
    .catch((err) =>
      res.status(500).send({ message: err.message || "Error getting Clients by discount." })
    );
};