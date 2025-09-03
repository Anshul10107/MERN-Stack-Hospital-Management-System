import { Appointment } from "../models/appointmentSchema.js";
import { User } from "../models/userSchema.js";

export const getDashboardStats = async (req, res) => {
  try {
    // count total appointments
    const totalAppointments = await Appointment.countDocuments();

    // count only doctors (users with role === "Doctor")
    const totalDoctors = await User.countDocuments({ role: "Doctor" });

    res.status(200).json({
      success: true,
      totalAppointments,
      totalDoctors,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
