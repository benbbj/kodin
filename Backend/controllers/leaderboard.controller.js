import pool from "../db/connectDB.js"; 
import { createLog } from "../utils/createLog.js"; // Assuming this is where createLog function is imported

export const getStats = async (req, res) => {
    try {
        const dailyQuery = `
        SELECT 
            u.user_id,
            u.nick,
            COALESCE(SUM(hl.honor_amount), 0) AS daily_points
        FROM userr u
        LEFT JOIN honor_log hl ON u.user_id = hl.user_id
            AND hl.timestamp >= NOW() - INTERVAL '1 DAY'
        GROUP BY u.user_id, u.nick
        ORDER BY daily_points DESC;
    `;
    
    const weeklyQuery = `
        SELECT 
            u.user_id,
            u.nick,
            COALESCE(SUM(hl.honor_amount), 0) AS weekly_points
        FROM userr u
        LEFT JOIN honor_log hl ON u.user_id = hl.user_id
            AND hl.timestamp >= NOW() - INTERVAL '7 DAYS'
        GROUP BY u.user_id, u.nick
        ORDER BY weekly_points DESC;
    `;
        // Query for total completed problems per user (only count distinct first submissions)
        const completedProblemsQuery = `
            WITH first_submission AS (
                SELECT s.user_id, s.task_id, MIN(s.submission_date) AS first_submission_date
                FROM solution s
                GROUP BY s.user_id, s.task_id
            )
            SELECT 
                u.user_id,
                u.nick,
                COUNT(DISTINCT fs.task_id) AS completed_problems
            FROM first_submission fs
            JOIN userr u ON fs.user_id = u.user_id
            GROUP BY fs.user_id, u.nick, u.user_id
            ORDER BY completed_problems DESC;
        `;

        // Query for overall score (honor from userr table)
        const overallScoreQuery = `
        SELECT 
            user_id,
            nick,
            honor AS overall_score
        FROM userr
        ORDER BY honor DESC;
        `;

        // Execute all queries
        const { rows: dailyStats } = await pool.query(dailyQuery);
        const { rows: weeklyStats } = await pool.query(weeklyQuery);
        const { rows: completedProblems } = await pool.query(completedProblemsQuery);
        const { rows: overallStats } = await pool.query(overallScoreQuery);

        // Log the successful fetch
        await createLog(null, null, null, null, "Leaderboard stats fetched successfully", true);

        // Respond with data
        res.json({ dailyStats, weeklyStats, completedProblems, overallStats });

    } catch (err) {
        // Log the error
        await createLog(null, null, null, null, `Error fetching leaderboard stats: ${err.message}`, false);
        res.status(500).json({ error: "Failed to fetch leaderboard data" });
    }
};

export const getClassroomHonor = async (req, res) => {
    try {
        const { classroomID } = req.body;

        // Query to fetch the leaderboard based on classroom honor
        const classroomHonorQuery = `
            SELECT 
                u.user_id,
                u.nick,
                i.classroom_honor
            FROM isPartOf i
            JOIN userR u ON i.user_id = u.user_id
            WHERE i.classroom_id = $1
            ORDER BY i.classroom_honor DESC;
        `;

        // Execute the classroom honor query
        const { rows: classroomHonor } = await pool.query(classroomHonorQuery, [classroomID]);

        // Log the successful fetch
        await createLog(null, classroomID, null, null, `Classroom honor data fetched for classroom ID: ${classroomID}`, true);

        // If no data found, return a message
        if (classroomHonor.length === 0) {
            return res.json({ status: "no_data", message: "No users found for this classroom." });
        }

        // Return the classroom honor data sorted by honor
        res.json({ status: "success", classroomHonor });
    } catch (err) {
        // Log the error
        await createLog(null, null, null, null, `Error fetching classroom honor data: ${err.message}`, false);
        res.status(500).json({ error: "Failed to fetch classroom honor data" });
    }
};

