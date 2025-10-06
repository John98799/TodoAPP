
const { Client } = require('pg');
const express = require('express');

const app = express();
app.use(express.json());

// PostgreSQL connection
const con = new Client({
    host: "localhost",
    user: "postgres",
    port: 5432,
    password: "john1@DB",
    database: "todoapp"
});

con.connect()
    .then(() => console.log("Connected to PostgreSQL"))
    .catch(err => console.error("DB Connection Error:", err));

// CREATE DATA
app.post('/postData', async (req, res) => {
   
    const { title, description, due_date, priority, status } = req.body;

    if (!title) {
        return res.status(400).json({ error: "Title is mandatory" });
    }

    const insert_query = 'INSERT INTO todoapp (id, title, description, due_date, priority, status) VALUES ($1, $2, $3, $4, $5, $6)';
    try {
        await con.query(insert_query, [id, title, description, due_date, priority, status]);
        res.status(201).send("Data posted successfully");
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to insert data" });
    }
});

// UPDATE DATA BY ID
app.put('/updateData/:id', async (req, res) => {
    const { id } = req.params;
    const { title, description, due_date, priority, status } = req.body;

    const fetch_item = "SELECT * FROM todoapp WHERE id=$1";
    try {
        const existing_data = await con.query(fetch_item, [id]);

        if (existing_data.rows.length === 0) {
            return res.status(404).send("Item not found!");
        }

        const old_data = existing_data.rows[0];
        const updated_data = {
            id: id,
            title: title ?? old_data.title,
            description: description ?? old_data.description,
            due_date: due_date ?? old_data.due_date,
            priority: priority ?? old_data.priority,
            status: status ?? old_data.status
        };

        const update_query = "UPDATE todoapp SET title=$2, description=$3, due_date=$4, priority=$5, status =$6 WHERE id=$1";
        await con.query(update_query, [updated_data.id, updated_data.title, updated_data.description, updated_data.due_date, updated_data.priority, updated_data.status]);

        res.send("Updated successfully!");
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to update data" });
    }
});


// update the completed checkbox
app.put("/updateCompleted/:id", (req, res) => {
  const id = req.params.id;
  const completed = req.params.completed;

  const update_query = "UPDATE tasks SET completed = $1 WHERE id=$2";
  connection.query(update_query, [completed, id], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send("Item has been completed");
      console.log(result);
    }
  });
});



// GETDATA BY ID
app.get('/getData/:id', async (req, res) => {
    const { id } = req.params;
    const fetch_item = "SELECT * FROM todoapp WHERE id=$1";

    try {
        const fetch_data = await con.query(fetch_item, [id]);
        if (fetch_data.rows.length === 0) {
            return res.status(404).send("Item not found!");
        }
        res.json(fetch_data.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch data" });
    }
});



// GET ALL DATA
app.get('/getData', async (req, res) => {
    const fetch_item = "SELECT * FROM todoapp";

    try {
        const fetch_data = await con.query(fetch_item);
        if (fetch_data.rows.length === 0) {
            return res.status(404).send("No items found!");
        }
        res.json(fetch_data.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch data" });
    }
});



// FETCH BY COMPLETION STATUS
app.get('/fetchbycompleted/:completeStatus', async (req, res) => {
    const { completeStatus } = req.params;

    
    let status;
    if (completeStatus === "completed") {
        status = true;
    } else if (completeStatus === "incomplete") {
        statusValue = false;
    } else {
        return res.status(400).send("Invalid status! Use 'completed' or 'incomplete'.");
    }

    const fetch_query = "SELECT * FROM tasks WHERE completed = $1";
    try {
        const result = await con.query(fetch_query, [statusValue]);

        if (result.rows.length === 0) {
            return res.status(404).send("No tasks found for this status.");
        }

        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch tasks" });
    }
});


// DELETE DATA BY ID
app.delete('/deleteData/:id', async (req, res) => {
    const { id } = req.params;
    const delete_query = "DELETE FROM todoapp WHERE id=$1";

    try {
        const deleteData = await con.query(delete_query, [id]);
        if (deleteData.rowCount === 0) {
            return res.status(404).send("Item not found");
        }
        res.send("Deleted successfully");
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to delete data" });
    }
});


app.listen(3000, () => {
  console.log("Server is running");
});

// Export both app and db connection for testing
module.exports = { app, con };
