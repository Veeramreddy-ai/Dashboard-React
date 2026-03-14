import React, { useState, useEffect } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { fetchComponents } from "../services/api";

function Dashboard() {

  const [diagramImage, setDiagramImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [componentList, setComponentList] = useState([]);
  const [selectedComponent, setSelectedComponent] = useState(null);

  useEffect(() => {
    const data = fetchComponents();
    setComponentList(data);
  }, []);

  const handleImageChange = (imageUrl, name) => {
    setDiagramImage(imageUrl);
    setFileName(name);
  };

  return (
    <div className="dashboard-container">

      <h2>Simple Diagram Dashboard</h2>

      <UploadBox
        onImageChange={handleImageChange}
        fileName={fileName}
      />

      <div className="dashboard-layout">

        <div className="diagram-section">
          <DiagramViewer image={diagramImage} />
        </div>

        <div className="components-section">
          <ComponentList
            items={componentList}
            selectedId={selectedComponent}
            onSelect={setSelectedComponent}
          />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;