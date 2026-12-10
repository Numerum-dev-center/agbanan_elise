import { useState, useContext } from "react";
import { ReportsContext } from "../context/ReportsContext";

function Reports() {

  const [newReport, setNewReport] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
  });
  const [editingReportId, setEditingReportId] = useState(null);

  const {
    reports,
    loading,
    error,
    addReport,
    updateReport,
    deleteReport, } = useContext(ReportsContext);


  function handleDelete(id) {
    deleteReport(id);
  }

  async function handleUpdate(e) {
    e.preventDefault();

    const success = await updateReport(editingReportId, newReport);

    if (success) {

      setEditingReportId(null);
      setNewReport({
        title: "",
        description: "",
        category: "",
        location: "",
      });
    }
  }

  function handleEdit(report) {
    setEditingReportId(report.id);

    setNewReport({
      title: report.title,
      description: report.description,
      category: report.category,
      location: report.location,
    });
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setNewReport({
      ...newReport,
      [name]: value,
    });
  }



  async function handleSubmit(e) {
    e.preventDefault();

    const success = await addReport(newReport);


    if (success) {
      setNewReport({
        title: "",
        description: "",
        category: "",
        location: "",
      });

    }
  }


  if (loading) {
    return <p>Chargement des signalements...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <>

      <form onSubmit={editingReportId ? handleUpdate : handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Titre du signalement"
          value={newReport.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description du signalement "
          value={newReport.description}
          onChange={handleChange}
        />

        <select
          name="category"
          value={newReport.category}
          onChange={handleChange}
        >
          <option value="">Choisir une catégorie</option>
          <option value="Déchets et insalubrité">Déchets et insalubrité</option>
          <option value="Eau et assainissement">Eau et assainissement</option>
          <option value="Routes et voirie">Routes et voirie</option>
          <option value="Éclairage public">Éclairage public</option>
          <option value="Autres problèmes">Autres problèmes</option>
        </select>

        <input
          type="text"
          name="location"
          placeholder="Lieu du problème"
          value={newReport.location}
          onChange={handleChange}
        />

        <button type="submit">{editingReportId ? "Enregistrer les modifications" : "Déclarer un signalement"}</button>
      </form>

      <div>
        <h1>Liste des signalements</h1>

        {reports.map((report) => (
          <div key={report.id}>
            <h3>{report.title}</h3>
            <p>{report.description}</p>
            <p>{report.status}</p>
            <form action="">
              <select
                value={report.status}
                onChange={(e) =>
                  updateReport(report.id, {
                    status: e.target.value,
                  })
                }
              >
                <option value="pending">En attente</option>
                <option value="in_progress">En cours de traitement</option>
                <option value="resolved">Résolu</option>
              </select>

            </form>
            <button onClick={() => handleEdit(report)}>
              Modifier
            </button>
            <button onClick={() => handleDelete(report.id)}>
              Supprimer
            </button>
          </div>
        ))}
      </div>
    </>

  );
}

export default Reports;