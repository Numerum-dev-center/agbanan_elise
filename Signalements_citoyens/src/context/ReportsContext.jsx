
import { createContext, useState, useEffect } from "react";
import api from "../services/api";

export const ReportsContext = createContext();

export function ReportsProvider({ children }) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Récupérer les signalements
  useEffect(() => {
    async function fetchReports() {
      try {
        const response = await api.get("/reports");
        setReports(response.data);
      } catch (error) {
        console.error(error);
        setError("Impossible de charger les signalements.");
      } finally {
        setLoading(false);
      }
    }

    fetchReports();
  }, []);

  // Ajouter un signalement
  async function addReport(newReport) {
    try {
      setError(null);

      const response = await api.post("/reports", {
        ...newReport,
        status: "pending",
        createdAt: new Date().toISOString().slice(0, 10),
      });

      setReports((previousReports) => [
        ...previousReports,
        response.data,
      ]);

      return true;
    } catch (error) {
      console.error(error);
      setError("Impossible d'enregistrer le signalement.");
      return false;
    }
  }

  // Modifier un signalement
  async function updateReport(id, updatedData) {
    try {
      setError(null);

      const response = await api.patch(
        `/reports/${id}`,
        updatedData
      );

      setReports((previousReports) =>
        previousReports.map((report) =>
          report.id === id ? response.data : report
        )
      );

      return true;
    } catch (error) {
      console.error(error);
      setError("Impossible de modifier le signalement.");
      return false;
    }
  }

  // Supprimer un signalement
  async function deleteReport(id) {
    try {
      setError(null);

      await api.delete(`/reports/${id}`);

      setReports((previousReports) =>
        previousReports.filter((report) => report.id !== id)
      );

      return true;
    } catch (error) {
      console.error(error);
      setError("Impossible de supprimer le signalement.");
      return false;
    }
  }

  return (
    <ReportsContext.Provider
      value={{
        reports,
        loading,
        error,
        addReport,
        updateReport,
        deleteReport,
      }}
    >
      {children}
    </ReportsContext.Provider>
  );
}
