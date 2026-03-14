import React from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

function DiagramViewer({ image }) {

  if (!image) {
    return (
      <div className="viewer-placeholder">
        Upload a diagram to view it here
      </div>
    );
  }

  return (
    <div className="diagram-viewer">

      <TransformWrapper>
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <div className="zoom-controls">
              <button onClick={() => zoomIn()}>Zoom In</button>
              <button onClick={() => zoomOut()}>Zoom Out</button>
              <button onClick={() => resetTransform()}>Reset</button>
            </div>

            <TransformComponent>
              <img
                src={image}
                alt="diagram"
                className="diagram-image"
              />
            </TransformComponent>
          </>
        )}
      </TransformWrapper>

    </div>
  );
}

export default DiagramViewer;