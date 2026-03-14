import React from "react";

function ComponentList({ items, selectedId, onSelect }) {

  return (
    <div className="component-panel">

      <h3>Detected Components</h3>

      {items.map((component) => (
        <div
          key={component.id}
          className={
            selectedId === component.id
              ? "component-item active"
              : "component-item"
          }
          onClick={() => onSelect(component.id)}
        >
          {component.name}
        </div>
      ))}

    </div>
  );
}

export default ComponentList;