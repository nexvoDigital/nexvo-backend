const db = require("../config/db");

function createInquiry(req, res) {
  const {
    inquiry_type,
    package_name,
    full_name,
    business_name,
    phone,
    email,
    message
  } = req.body;

  if (!inquiry_type || !full_name || !phone) {
    return res.status(400).json({
      success: false,
      message: "inquiry_type, full_name, and phone are required."
    });
  }

  const validInquiryTypes = ["contact", "package"];

  if (!validInquiryTypes.includes(inquiry_type)) {
    return res.status(400).json({
      success: false,
      message: "Invalid inquiry_type. Use 'contact' or 'package'."
    });
  }

  const sql = `
    INSERT INTO inquiries (
      inquiry_type,
      package_name,
      full_name,
      business_name,
      phone,
      email,
      message
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    inquiry_type,
    package_name || null,
    full_name,
    business_name || null,
    phone,
    email || null,
    message || null
  ];

  db.run(sql, values, function (err) {
    if (err) {
      console.error("Error saving inquiry:", err.message);
      return res.status(500).json({
        success: false,
        message: "Failed to save inquiry."
      });
    }

    return res.status(201).json({
      success: true,
      message: "Inquiry saved successfully.",
      inquiry_id: this.lastID
    });
  });
}

function getAllInquiries(req, res) {
  const sql = `
    SELECT *
    FROM inquiries
    ORDER BY created_at DESC
  `;

  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error("Error fetching inquiries:", err.message);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch inquiries."
      });
    }

    return res.json({
      success: true,
      inquiries: rows
    });
  });
}

module.exports = {
  createInquiry,
  getAllInquiries
};