import pool from "../db/connectDB.js";
import { createLog } from "../utils/createLog.js"; // Adjust path if needed
import { decodeToken } from "../utils/decodeToken.js";

export const submitBugReport = async (req, res) => {
  const { userID } = await decodeToken(req);
  const { reportText } = req.body;

  // Validate required fields
  if (!reportText || !userID) {
    const logMessage = "Missing required fields for bug report: " + JSON.stringify(req.body);
    createLog(null, null, null, null, logMessage, false);
    return res.status(400).json({ status: "false", message: "Missing required fields" });
  }

  try {
    // Insert the bug report
    const insertQuery = `
      INSERT INTO bugReport (bug_report_message, user_id)
      VALUES ($1, $2)
      RETURNING bug_report_id
    `;
    const result = await pool.query(insertQuery, [reportText, userID]);
    const bug_report_id = result.rows[0].bug_report_id;

    // Check if user has bug_hunter_flag
    const userQuery = `SELECT bug_hunter_flag FROM userR WHERE user_id = $1`;
    const userResult = await pool.query(userQuery, [userID]);

    if (userResult.rowCount > 0 && userResult.rows[0].bug_hunter_flag) {
      // Update honor: add 20 points
      const updateHonorQuery = `UPDATE userR SET honor = honor + 20 WHERE user_id = $1`;
      await pool.query(updateHonorQuery, [userID]);

      // Log honor change
      const logHonorQuery = `INSERT INTO honor_log (user_id, honor_amount) VALUES ($1, $2)`;
      await pool.query(logHonorQuery, [userID, 20]);
    }

    const logMessage = `Bug report submitted successfully: ${bug_report_id}`;
    createLog(userID, null, null, null, logMessage, true);

    res.status(201).json({
      status: "success",
      message: "Bug report submitted successfully",
      bug_report_id,
    });
  } catch (error) {
    const logMessage = "Error submitting bug report: " + error.message;
    createLog(userID, null, null, null, logMessage, false);
    res.status(500).json({
      status: "false",
      message: "Error submitting bug report",
      error: error.message,
    });
  }
};
