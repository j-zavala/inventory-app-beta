const express = require("express");

const { pool } = require("../lib/db");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const [summaryResult, recentComputersResult, activeAssignmentsResult] =
      await Promise.all([
        pool.query(`
          SELECT
            (SELECT COUNT(*)::INT FROM mydb.computers) AS total_computers,
            (SELECT COUNT(*)::INT FROM mydb.users) AS total_users,
            (SELECT COUNT(*)::INT FROM mydb.locations) AS total_locations,
            (SELECT COUNT(*)::INT FROM mydb.software) AS total_software,
            (SELECT COUNT(*)::INT FROM mydb.computers_software) AS total_installations,
            (SELECT COUNT(*)::INT FROM mydb.assignments WHERE returned_date IS NULL) AS active_assignments,
            (SELECT COUNT(*)::INT FROM mydb.deaccessions) AS deaccession_count
        `),
        pool.query(`
          SELECT
            computer_id,
            asset_tag,
            device_type,
            manufacturer,
            model,
            status,
            location_label,
            active_assignee
          FROM mydb.v_computer_overview
          ORDER BY computer_id DESC
          LIMIT 6
        `),
        pool.query(`
          SELECT
            assignment_id,
            user_name,
            asset_tag,
            assignment_type,
            department,
            location_label,
            TO_CHAR(assigned_date, 'YYYY-MM-DD') AS assigned_date
          FROM mydb.v_active_assignments
          ORDER BY assigned_date DESC, assignment_id DESC
          LIMIT 6
        `),
      ]);

    res.render("dashboard", {
      activeAssignments: activeAssignmentsResult.rows,
      navKey: "dashboard",
      pageTitle: "Dashboard",
      quickLinks: [
        {
          description: "Manage people who receive or support devices.",
          href: "/users",
          label: "Users",
        },
        {
          description: "Maintain the campus room/location catalog.",
          href: "/locations",
          label: "Locations",
        },
        {
          description: "Track the full asset inventory.",
          href: "/computers",
          label: "Computers",
        },
        {
          description: "Create and return device assignments.",
          href: "/assignments",
          label: "Assignments",
        },
        {
          description: "Manage the software catalog.",
          href: "/software",
          label: "Software",
        },
        {
          description: "Track installed software by computer.",
          href: "/software-installations",
          label: "Installs",
        },
        {
          description: "Record end-of-life asset removal.",
          href: "/deaccessions",
          label: "Deaccessions",
        },
        {
          description: "Review aggregate reports from database views.",
          href: "/reports",
          label: "Reports",
        },
      ],
      recentComputers: recentComputersResult.rows,
      summary: summaryResult.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
