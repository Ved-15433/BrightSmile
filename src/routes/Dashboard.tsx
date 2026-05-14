import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar as CalendarIcon,
  Plus,
  Search,
  Edit2,
  Trash2,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import type { Appointment, AppointmentStatus } from "../types/appointment";
import { format, parseISO } from "date-fns";
import { AddAppointmentModal } from "../components/dashboard/AddAppointmentModal.tsx";
import { EditAppointmentModal } from "../components/dashboard/EditAppointmentModal.tsx";
import { StatusBadge } from "../components/dashboard/StatusBadge.tsx";

export const DashboardPage = () => {
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    return (
      localStorage.getItem("selectedDate") ||
      new Date().toISOString().split("T")[0]
    );
  });
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loadingAppointments, setLoadingAppointments] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] =
    useState<Appointment | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [dashboardStats, setDashboardStats] = useState({
    total: 0,
    treated: 0,
    pending: 0,
    cancelled: 0,
  });
  useEffect(() => {
    localStorage.setItem("selectedDate", selectedDate);
  }, [selectedDate]);

  // Load appointments from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("appointments");
    if (saved) {
      const parsed: any[] = JSON.parse(saved);
      // Ensure all have a status for consistency with the dashboard
      const migrated = parsed.map((app) => ({
        ...app,
        status: (app.status || "pending").toUpperCase(),
        // Map fullName to name if needed (though we use fullName)
      }));
      setAppointments(migrated);
      localStorage.setItem("appointments", JSON.stringify(migrated));
    }
  }, []);
  useEffect(() => {
    const loadDashboardStats = async () => {
      try {
        const response = await fetch(
          "https://sinaiii.app.n8n.cloud/webhook/dashboard-date",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              event: "dashboard_loaded",
              timestamp: new Date().toISOString(),
            }),
          },
        );

        const data = await response.json();

        setDashboardStats({
          total: data.total || 0,
          treated: data.treated || 0,
          pending: data.pending || 0,
          cancelled: data.cancelled || 0,
        });
      } catch (error) {
        console.error("Dashboard stats webhook failed:", error);
      }
    };

    loadDashboardStats();
  }, []);

  useEffect(() => {
    const fetchAppointmentsByDate = async () => {
      try {
        setLoadingAppointments(true);

        const response = await fetch(
          "https://sinaiii.app.n8n.cloud/webhook/patient-request",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              date: selectedDate,
            }),
          },
        );

        const data = await response.json();

        console.log("Appointments:", data);

        const formattedAppointments = (Array.isArray(data) ? data : []).map(
          (app) => ({
            ...app,
            status: app.status?.toUpperCase(),
          }),
        );

        setAppointments(formattedAppointments);
      } catch (error) {
        console.error("Appointments fetch failed:", error);
        setAppointments([]);
      } finally {
        setLoadingAppointments(false);
      }
    };

    fetchAppointmentsByDate();
  }, [selectedDate]);

  const saveAppointments = (updated: Appointment[]) => {
    setAppointments(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
  };

  const filteredAppointments = useMemo(() => {
  return appointments.filter((app) => {
    const name = app.fullName ?? "";
    const email = app.email ?? "";
    const phone = app.phoneNumber ?? "";

    const search = searchQuery.toLowerCase();

    return (
      name.toLowerCase().includes(search) ||
      email.toLowerCase().includes(search) ||
      phone.includes(search)
    );
  });
}, [appointments, searchQuery]);

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      const updated = appointments.filter((a) => a.id !== id);
      saveAppointments(updated);
      toast.success("Appointment deleted");
    }
  };

  const handleUpdateStatus = (id: string, status: AppointmentStatus) => {
    const updated = appointments.map((a) =>
      a.id === id ? { ...a, status } : a,
    );
    saveAppointments(updated);
    toast.success(`Status updated to ${status}`);
  };

  // handleUpdateStatus is currently available for future use if we add a quick status toggle in the list
  console.log("Status update handler ready:", !!handleUpdateStatus);

  const stats = useMemo(() => {
    const todayAppointments = filteredAppointments;
    return {
      total: todayAppointments.length,
      treated : todayAppointments.filter((a) => a.status === "TREATED")
        .length,
      pending: todayAppointments.filter((a) => a.status === "PENDING").length,
      cancelled: todayAppointments.filter((a) => a.status === "CANCELLED")
        .length,
    };
  }, [filteredAppointments]);

  return (
    <div className="min-h-screen bg-slate-50/50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Clinic Dashboard
            </h1>
            <p className="text-slate-600">
              Manage your clinical appointments and patient visits.
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="btn-primary flex items-center gap-2 px-8"
          >
            <Plus size={20} />
            Add Appointment
          </button>
        </div>

        {/* Filters & Stats Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Date Picker Card */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <label className="block text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <CalendarIcon size={16} className="text-primary-600" />
              Select Schedule Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
            />
            <div className="mt-4 flex justify-between items-center text-sm font-medium">
              <button
                onClick={() => {
                  const d = new Date(selectedDate);
                  d.setDate(d.getDate() - 1);
                  setSelectedDate(d.toISOString().split("T")[0]);
                }}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                title="Previous Day"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-primary-700">
                {format(parseISO(selectedDate), "EEE, MMM dd, yyyy")}
              </span>
              <button
                onClick={() => {
                  const d = new Date(selectedDate);
                  d.setDate(d.getDate() + 1);
                  setSelectedDate(d.toISOString().split("T")[0]);
                }}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                title="Next Day"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "Total Visits",
                value: dashboardStats.total,
                icon: ClipboardList,
                color: "bg-primary-50 text-primary-600",
              },
              {
                label: "Treated",
                value: dashboardStats.treated,
                icon: CheckCircle2,
                color: "bg-green-50 text-green-600",
              },
              {
                label: "Pending",
                value: dashboardStats.pending,
                icon: Clock,
                color: "bg-amber-50 text-amber-600",
              },
              {
                label: "Cancelled",
                value: dashboardStats.cancelled,
                icon: XCircle,
                color: "bg-red-50 text-red-600",
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between"
              >
                <div
                  className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-4`}
                >
                  <stat.icon size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {stat.value}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search & Main List */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search patient, email or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
              />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500">
                Found {filteredAppointments.length} appointments
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            {loadingAppointments ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2
                  className="animate-spin text-primary-600 mb-4"
                  size={40}
                />
                <p className="text-slate-500 font-medium">
                  Loading appointments...
                </p>
              </div>
            ) : !selectedDate ? (
              <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
                <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center text-amber-500 mb-6">
                  <AlertCircle size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Please select a date
                </h3>
                <p className="text-slate-500 max-w-xs">
                  You must select a date to view and manage appointments for
                  that day.
                </p>
              </div>
            ) : filteredAppointments.length > 0 ? (
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">
                      Patient Details
                    </th>
                    <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">
                      Time Slot
                    </th>
                    <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">
                      Reason
                    </th>
                    <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAppointments.map((app) => (
                    <motion.tr
                      layout
                      key={String(app.id)}
                      className="hover:bg-slate-50/50 transition-colors group"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                            {app.fullName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">
                              {app.fullName}
                            </p>
                            <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                              <span className="flex items-center gap-1">
                                <Phone size={12} /> {app.phoneNumber}
                              </span>
                              <span className="flex items-center gap-1">
                                <Mail size={12} /> {app.email}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 text-slate-700 font-medium">
                          <Clock size={16} className="text-slate-400" />
                          {app.timeSlot}
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-slate-600 line-clamp-1 max-w-[200px]">
                          {app.reason || (
                            <span className="text-slate-400 italic">
                              No reason provided
                            </span>
                          )}
                        </p>
                      </td>
                      <td className="px-6 py-5">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setEditingAppointment(app)}
                            className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all"
                            title="Edit Appointment"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(app.id)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6">
                  <CalendarIcon size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  No appointments scheduled
                </h3>
                <p className="text-slate-500 max-w-xs">
                  {searchQuery
                    ? `No results matching "${searchQuery}" for this date.`
                    : `There are no appointments scheduled for ${format(parseISO(selectedDate), "MMMM do")}.`}
                </p>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="mt-4 text-primary-600 font-semibold hover:underline"
                  >
                    Clear search
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {isAddModalOpen && (
          <AddAppointmentModal
            selectedDate={selectedDate}
            onClose={() => setIsAddModalOpen(false)}
            onSuccess={(newApp: Appointment) => {
              saveAppointments([...appointments, newApp]);
              setIsAddModalOpen(false);
            }}
          />
        )}
        {editingAppointment && (
          <EditAppointmentModal
            appointment={editingAppointment}
            onClose={() => setEditingAppointment(null)}
            onSuccess={(updatedApp: Appointment) => {
              saveAppointments(
                appointments.map((a) =>
                  a.id === updatedApp.id ? updatedApp : a,
                ),
              );
              setEditingAppointment(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Internal stat icons wrapper
const ClipboardList = (props: any) => <CalendarIcon {...props} />;
