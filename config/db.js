const { Client, Result } = require("pg");

const express = require("express");


const connection = new Client({

  host: "localhost",
  user: "postgres",
  port: 5432,
  password: "john1@DB",
  database: "todoapp",
});



connection.connect().then(() => console.log("connected!"));

module.exports = connection;

