import { useContext } from "react";
import { ReportsContext } from "../context/ReportsContext";
import StatCard from "../components/StatCard";
import RecentReports from "../components/RecentReports";


function Dashboard() {

  const { reports, loading, error } = useContext(ReportsContext);
  const totalReports = reports.length;
  const pendingReports =  reports.filter((report) => report.status === "pending").length;
  const inProgressReports =  reports.filter((report) => report.status === "in_progress").length;
  const resolvedReports =  reports.filter((report) => report.status === "resolved").length;
 

  
if (loading) {
    return <p>Chargement des statistiques...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }
  return (
    <>
    <h1>Tableau de bord</h1>
    <StatCard
    title = "Total des signalements"
    value = {totalReports} 
    description = "Tous les signalements enregistrés"
     />

    <StatCard
    title = "En attente"
    value = {pendingReports} 
    description = " Signalements à traiter"
     />

     <StatCard
    title = "En traitement"
    value = {inProgressReports} 
    description = "Signalements en cours"
    /> 
     <StatCard
    title = "Résolus"
    value = {resolvedReports} 
    description = "Signalements traités"
    /> 

      <h2>Derniers signalements</h2>
      <RecentReports />
    
    </>


  );
}

export default Dashboard;